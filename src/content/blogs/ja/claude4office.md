---
title: "Claude for Microsoft 365 をサードパーティ製 API ゲートウェイと接続する方法"
description: "CLIProxyAPI をローカルプロキシとして利用し、Office WebView サンドボックスの CORS や HTTPS 制限を回避して、Claude for Microsoft 365 プラグインをサードパーティ製 LLM ゲートウェイに接続する手順を解説します。"
pubDate: 2026-05-11
category: "チュートリアル"
tags: ["Claude", "Microsoft 365", "LLM ゲートウェイ", "CLIProxyAPI", "Office アドイン"]
image: /assets/blogs/claude4office/claude.png
---

# Claude for Microsoft 365 をサードパーティ製 API ゲートウェイと接続する方法

Claude for Microsoft 365 プラグインは、厳格なブラウザセキュリティポリシーが適用された Office WebView サンドボックス内で動作します。利用している LLM ゲートウェイが適切な CORS ヘッダーを返さない場合、プラグインは直接接続できません。本記事では、**CLIProxyAPI** をローカルプロキシとして挟み、この制約を橋渡しする方法を解説します。

## 直接接続が失敗する理由

Office アドインは `https://pivot.claude.ai` 上のサンドボックス化された iframe 内で動作するため、ブラウザレベルの 3 つの制限が適用されます。

- **CORS**：すべてのレスポンスに `Access-Control-Allow-Origin` ヘッダーが含まれている必要があります。
- **混在コンテンツ（Mixed content）**：HTTPS ページから HTTP エンドポイントへリクエストを送信することはできません。
- **localhost 制限**：WebView が `127.0.0.1` への接続をブロックする場合があります。

ゲートウェイ側で CORS が適切に処理されていないと、Office プラグインは接続を拒否します。CLIProxyAPI をプラグインとゲートウェイの間に配置することで、必要なヘッダーを付与しつつローカルで TLS 終端を行うことができます。

## アーキテクチャ

```
┌─────────────────┐     HTTPS       ┌─────────────────┐     HTTPS        ┌──────────────────┐
│  Office Plugin  │ ──────────────> │   CLIProxyAPI   │ ──────────────>  │    LLM Gateway   │
│ (Word/Excel/    │     IP:8317     │ (Local Proxy)   │    API Relay     │ (Remote Service) │
│  PowerPoint)    │                 │                 │                  │                  │
└─────────────────┘                 └─────────────────┘                  └──────────────────┘
                                    - Adds CORS headers
                                    - TLS termination
                                    - Model name mapping
```

## ステップ 1：Claude for Microsoft 365 プラグインをインストールする

1. https://claude.com/claude-for-microsoft-365 にアクセスします。

![Claude for Microsoft 365](/assets/blogs/claude4office/office365.png)

2. Office アドインをダウンロードしてインストールします。
3. Word、Excel、または PowerPoint を開き、リボンにプラグインが表示されていることを確認します。

![Microsoft 365 を開く](/assets/blogs/claude4office/ppt.png)

## ステップ 2：CLIProxyAPI をインストールする

### macOS

```bash
brew install cliproxyapi
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/router-for-me/cliproxyapi-installer/refs/heads/master/cliproxyapi-installer | bash
```

### Windows

GitHub Releases ページからダウンロードします。

```
https://github.com/router-for-me/CLIProxyAPI/releases
```

## ステップ 3：TLS 証明書を生成する

Office プラグインでは HTTPS が必須です。お使いのマシンの IP アドレスを指定して自己署名証明書を生成します。

```bash
# ローカル IP を取得
ipconfig getifaddr en0

# 証明書を生成（13.29.90.133 を実際の IP に置き換えてください）
openssl req -x509 -newkey rsa:2048 \
  -keyout ~/.cli-proxy-api/key.pem \
  -out ~/.cli-proxy-api/cert.pem \
  -days 365 -nodes \
  -subj "/CN=13.29.90.133" \
  -addext "subjectAltName=IP:13.29.90.133,IP:127.0.0.1,DNS:localhost"
```

macOS で証明書を信頼済みとして登録します。

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain \
  ~/.cli-proxy-api/cert.pem
```

## ステップ 4：設定ファイルを作成する

`~/.cli-proxy-api/config.yaml` を作成します。

```yaml
# Bind to all interfaces (Office WebView may block localhost)
host: ""
# Service port
port: 8317
# TLS configuration (Office plugins require HTTPS)
tls:
  enable: true
  cert: "/Users/<your-username>/.cli-proxy-api/cert.pem"
  key: "/Users/<your-username>/.cli-proxy-api/key.pem"
# Authentication directory
auth-dir: "~/.cli-proxy-api"
# API Keys - the Office plugin uses this key to authenticate
api-keys:
  - "your-office-addin-key"
# Debug logging
debug: true
# Claude API configuration (your LLM gateway)
claude-api-key:
  - api-key: "your-gateway-api-key"
    base-url: "https://your-gateway-domain/anthropic"  # Do NOT include /v1
    headers:
      x-api-key: "your-gateway-api-key"
    models:
      - name: "your-gateway-model-name"       # Actual model name on the gateway
        alias: "claude-sonnet-4-6"             # Model name the Office plugin requests
    cloak:
      mode: "auto"
# Management API (optional)
remote-management:
  allow-remote: false
  secret-key: ""
  disable-control-panel: false
```

| フィールド | 説明 |
| --- | --- |
| `host` | 空文字列ですべてのインターフェースにバインドします（Office WebView は localhost をブロックする場合があります） |
| `port` | サービスポート（任意に変更可能） |
| `tls.enable` | `true` に設定する必要があります（Office プラグインには HTTPS が必須） |
| `api-keys` | Office プラグインが認証に使用するキー |
| `claude-api-key.api-key` | ご利用の LLM ゲートウェイの API キー |
| `claude-api-key.base-url` | `/v1` を含めないゲートウェイ URL（SDK が自動的に付与します） |
| `claude-api-key.models[].name` | ゲートウェイ側でサポートされている実際のモデル名 |
| `claude-api-key.models[].alias` | Office プラグインが送信するモデル名（`name` にマッピングされます） |

## ステップ 5：サービスを起動する

```bash
brew services start cliproxyapi
```

サービスが正常に動作しているか確認します。

```bash
# サービスの状態を確認
brew services list | grep cliproxyapi

# HTTPS エンドポイントをテスト（ご自身の IP に置き換えてください）
curl -k https://13.29.90.133:8317/v1/models \
  -H "Authorization: Bearer your-office-addin-key"

# messages エンドポイントをテスト
curl -k -X POST https://13.29.90.133:8317/v1/messages \
  -H "x-api-key: your-office-addin-key" \
  -H "Content-Type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{"model":"claude-sonnet-4-6","max_tokens":10,"messages":[{"role":"user","content":"hi"}]}'
```

## ステップ 6：Word / Excel / PowerPoint でプラグインを設定する

1. Word、Excel、または PowerPoint を開き、Claude プラグインを起動します。
2. ログイン画面で **Gateway** を選択します。
3. 接続情報を入力します。

| 項目 | 値 |
| --- | --- |
| **Gateway URL** | `https://<ご自身のIP>:8317`（例：`https://13.29.90.133:8317`） |
| **API Token** | `config.yaml` の `api-keys` に設定した値 |

4. **Test Connection** をクリックします。
5. 接続が成功すれば、プラグインを利用できます。

![Microsoft 365 で Claude を利用する](/assets/blogs/claude4office/getclaude.png)

## よくある質問

### なぜゲートウェイに直接接続できないのですか？

Office プラグインは `https://pivot.claude.ai` のサンドボックス化された iframe 内で動作しています。エラーレスポンスを含むすべてのレスポンスで適切な `Access-Control-Allow-Origin` ヘッダーが返されない場合、WebView がリクエストをブロックします。

### なぜ localhost を使えないのですか？

Office WebView が `127.0.0.1` への接続をブロックするケースがあるためです。プロキシをマシンの実際の IP アドレスにバインドする必要があります。

### なぜ HTTPS が必須なのですか？

Office プラグインは HTTPS ページから読み込まれます。ブラウザのセキュリティポリシー（混在コンテンツ制限）により、HTTPS ページから HTTP エンドポイントへのリクエスト送信は禁止されています。

### CLIProxyAPI のログを確認するにはどうすればよいですか？

```bash
brew services list | grep cliproxyapi
brew services info cliproxyapi
```

### 設定を更新するにはどうすればよいですか？

```bash
vim ~/.cli-proxy-api/config.yaml
brew services restart cliproxyapi
```

## 得られた知見

1. **Office WebView の制限は厳しい**：通常のブラウザと比べ、Office アドインの WebView はネットワークセキュリティポリシーをより厳格に適用します。
2. **CORS が最大のポイント**：エラーレスポンスを含め、すべてのレスポンスで `Access-Control-Allow-Origin` を返す必要があります。
3. **`base-url` に `/v1` を含めない**：ゲートウェイ URL を設定する際は `/v1` を省いてください。SDK が自動で付加します。
4. **実際の IP にバインドする**：`localhost` はブロックされる可能性があるため、マシンの実 IP アドレスを使用します。
5. **HTTPS は必須**：Office プラグインでは、有効な TLS 証明書を用いた HTTPS 接続が求められます。

## リンク

- **CLIProxyAPI GitHub**: [github.com/router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)
- **CLIProxyAPI ドキュメント**: [help.router-for.me](https://help.router-for.me/cn/introduction/quick-start.html)
- **Claude for Microsoft 365**: [claude.com/claude-for-microsoft-365](https://claude.com/claude-for-microsoft-365)
- **Claude for Word の利用方法**: [support.claude.com](https://support.claude.com/en/articles/14465370-use-claude-for-word)
- **サードパーティ製プラットフォームで Claude for Microsoft 365 を使用する**: [support.claude.com](https://support.claude.com/en/articles/13945233-use-claude-for-microsoft-365-with-third-party-platforms)
