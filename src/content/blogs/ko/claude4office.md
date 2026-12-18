---
title: "서드파티 API 게이트웨이와 함께 Claude for Microsoft 365 사용하기"
description: "CLIProxyAPI를 로컬 프록시로 활용하여 Office WebView 샌드박스의 CORS 및 HTTPS 제약을 우회하고, Claude for Microsoft 365 플러그인을 서드파티 LLM 게이트웨이에 연결하는 방법을 안내합니다."
pubDate: 2026-05-11
category: "튜토리얼"
tags: ["Claude", "Microsoft 365", "LLM 게이트웨이", "CLIProxyAPI", "Office 추가 기능"]
image: /assets/blogs/claude4office/claude.png
---

# 서드파티 API 게이트웨이와 함께 Claude for Microsoft 365 사용하기

Claude for Microsoft 365 플러그인은 엄격한 브라우저 보안 정책이 적용된 Office WebView 샌드박스 내부에서 실행됩니다. 사용 중인 LLM 게이트웨이가 올바른 CORS 헤더를 반환하지 않으면 플러그인이 직접 연결할 수 없습니다. 이 글에서는 **CLIProxyAPI**를 로컬 프록시로 사용해 이 문제를 해결하고 두 환경을 연결하는 방법을 설명합니다.

## 직접 연결이 실패하는 이유

Office 추가 기능은 `https://pivot.claude.ai`의 샌드박스 iframe 내부에서 동작하며, 다음 세 가지 브라우저 수준 제약이 적용됩니다.

- **CORS**: 모든 요청의 응답에 `Access-Control-Allow-Origin` 헤더가 포함되어야 합니다.
- **혼합 콘텐츠(Mixed content)**: HTTPS 페이지에서는 HTTP 엔드포인트로 요청을 보낼 수 없습니다.
- **localhost 제한**: WebView가 `127.0.0.1`로의 연결을 차단할 수 있습니다.

게이트웨이가 CORS를 올바르게 처리하지 못하면 Office 플러그인은 연결을 거부합니다. CLIProxyAPI는 플러그인과 게이트웨이 사이에 위치하여 필요한 헤더를 추가하고 로컬에서 TLS 종료(termination)를 처리합니다.

## 아키텍처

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

## 1단계: Claude for Microsoft 365 플러그인 설치

1. https://claude.com/claude-for-microsoft-365 에 접속합니다.

![Claude for Microsoft 365](/assets/blogs/claude4office/office365.png)

2. Office 추가 기능을 다운로드하여 설치합니다.
3. Word, Excel 또는 PowerPoint를 열고 리본 메뉴에 플러그인이 나타나는지 확인합니다.

![Microsoft 365 열기](/assets/blogs/claude4office/ppt.png)




## 2단계: CLIProxyAPI 설치

### macOS

```bash
brew install cliproxyapi
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/router-for-me/cliproxyapi-installer/refs/heads/master/cliproxyapi-installer | bash
```

### Windows

GitHub Releases 페이지에서 다운로드합니다.

```
https://github.com/router-for-me/CLIProxyAPI/releases
```

## 3단계: TLS 인증서 생성

Office 플러그인은 HTTPS를 요구합니다. 사용 중인 머신의 IP 주소로 자체 서명(self-signed) 인증서를 생성합니다.

```bash
# Get your local IP
ipconfig getifaddr en0

# Generate certificate (replace 13.29.90.133 with your actual IP)
openssl req -x509 -newkey rsa:2048 \
  -keyout ~/.cli-proxy-api/key.pem \
  -out ~/.cli-proxy-api/cert.pem \
  -days 365 -nodes \
  -subj "/CN=13.29.90.133" \
  -addext "subjectAltName=IP:13.29.90.133,IP:127.0.0.1,DNS:localhost"
```

macOS에서 인증서를 신뢰하도록 등록합니다.

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain \
  ~/.cli-proxy-api/cert.pem
```

## 4단계: 설정 파일 작성

`~/.cli-proxy-api/config.yaml` 파일을 생성합니다.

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

| 필드 | 설명 |
| --- | --- |
| `host` | 빈 문자열은 모든 네트워크 인터페이스에 바인딩합니다. Office WebView가 localhost를 차단할 수 있기 때문입니다. |
| `port` | 서비스 포트이며 원하는 값으로 변경할 수 있습니다. |
| `tls.enable` | 반드시 `true`로 설정해야 합니다. Office 플러그인은 HTTPS를 요구합니다. |
| `api-keys` | Office 플러그인이 인증에 사용하는 키입니다. |
| `claude-api-key.api-key` | 사용 중인 LLM 게이트웨이의 API 키입니다. |
| `claude-api-key.base-url` | `/v1`을 제외한 게이트웨이 URL입니다(SDK가 자동으로 덧붙입니다). |
| `claude-api-key.models[].name` | 게이트웨이가 지원하는 실제 모델 이름입니다. |
| `claude-api-key.models[].alias` | Office 플러그인이 요청하는 모델 이름입니다(`name`으로 매핑됩니다). |

## 5단계: 서비스 시작

```bash
brew services start cliproxyapi
```

서비스가 정상 실행 중인지 확인합니다.

```bash
# Check service status
brew services list | grep cliproxyapi

# Test the HTTPS endpoint (replace with your IP)
curl -k https://13.29.90.133:8317/v1/models \
  -H "Authorization: Bearer your-office-addin-key"

# Test the messages endpoint
curl -k -X POST https://13.29.90.133:8317/v1/messages \
  -H "x-api-key: your-office-addin-key" \
  -H "Content-Type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{"model":"claude-sonnet-4-6","max_tokens":10,"messages":[{"role":"user","content":"hi"}]}'
```

## 6단계: Word/Excel/PowerPoint에서 플러그인 설정

1. Word, Excel 또는 PowerPoint를 열고 Claude 플러그인을 실행합니다.
2. 로그인 화면에서 **Gateway**를 선택합니다.
3. 연결 정보를 입력합니다.

| 필드 | 값 |
| --- | --- |
| **Gateway URL** | `https://<your-IP>:8317` (예: `https://13.29.90.133:8317`) |
| **API Token** | `config.yaml`에 설정한 `api-keys` 값 |

4. **Test Connection**을 클릭합니다.
5. 연결이 완료되면 플러그인을 바로 사용할 수 있습니다.

![Microsoft 365에서 Claude 연결 완료](/assets/blogs/claude4office/getclaude.png)


## 자주 묻는 질문

### 왜 게이트웨이에 직접 연결할 수 없나요?

Office 플러그인은 `https://pivot.claude.ai`의 샌드박스 iframe 내부에서 실행됩니다. 게이트웨이가 오류 응답을 포함한 모든 응답에 올바른 `Access-Control-Allow-Origin` 헤더를 반환하지 않으면 WebView가 요청을 차단합니다.

### 왜 localhost를 사용할 수 없나요?

Office WebView는 `127.0.0.1`로의 연결을 차단할 수 있습니다. 따라서 프록시를 머신의 실제 IP 주소에 바인딩해야 합니다.

### 왜 HTTPS가 필수인가요?

Office 플러그인은 HTTPS 페이지에서 로드됩니다. 브라우저 보안 정책상 HTTPS 페이지가 HTTP 엔드포인트로 요청을 보내는 것은 금지되어 있습니다(혼합 콘텐츠 제한).

### CLIProxyAPI 로그는 어떻게 확인하나요?

```bash
brew services list | grep cliproxyapi
brew services info cliproxyapi
```

### 설정은 어떻게 업데이트하나요?

```bash
vim ~/.cli-proxy-api/config.yaml
brew services restart cliproxyapi
```

## 핵심 정리

1. **Office WebView는 엄격합니다**: 일반 브라우저와 달리 Office 추가 기능 WebView는 네트워크 보안 정책을 훨씬 강하게 적용합니다.
2. **CORS가 핵심 원인입니다**: 게이트웨이는 오류 응답을 포함해 모든 응답에서 `Access-Control-Allow-Origin` 헤더를 반환해야 합니다.
3. **base-url에는 /v1을 제외합니다**: 게이트웨이 URL을 설정할 때 `/v1`을 넣지 마세요. SDK가 자동으로 붙입니다.
4. **실제 IP에 바인딩합니다**: localhost는 차단될 수 있으므로 머신의 실제 IP 주소를 사용해야 합니다.
5. **HTTPS는 필수입니다**: Office 플러그인은 유효한 TLS 인증서를 사용한 HTTPS 연결이 반드시 필요합니다.

## 링크

- **CLIProxyAPI GitHub**: [github.com/router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)
- **CLIProxyAPI 문서**: [help.router-for.me](https://help.router-for.me/cn/introduction/quick-start.html)
- **Claude for Microsoft 365**: [claude.com/claude-for-microsoft-365](https://claude.com/claude-for-microsoft-365)
- **Word에서 Claude 사용하기**: [support.claude.com](https://support.claude.com/en/articles/14465370-use-claude-for-word)
- **서드파티 플랫폼과 함께 Claude for Microsoft 365 사용하기**: [support.claude.com](https://support.claude.com/en/articles/13945233-use-claude-for-microsoft-365-with-third-party-platforms)
