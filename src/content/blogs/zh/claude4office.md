---
title: "为 Claude for Microsoft 365 接入第三方 API 网关"
description: "介绍如何通过 CLIProxyAPI 作为本地代理，将 Claude for Microsoft 365 插件接入第三方 LLM 网关，绕过 Office WebView 沙箱中的 CORS 与 HTTPS 限制。"
pubDate: 2026-05-11
category: "教程"
tags: ["Claude", "Microsoft 365", "LLM 网关", "CLIProxyAPI", "Office 插件"]
image: /assets/blogs/claude4office/claude.png
---

# 为 Claude for Microsoft 365 接入第三方 API 网关

Claude for Microsoft 365 插件运行在 Office WebView 沙箱中，受到严格的浏览器安全策略限制。如果你的 LLM 网关没有返回正确的 CORS 响应头，插件将无法直接连接。本文介绍如何使用 **CLIProxyAPI** 作为本地代理来打通这一链路。

## 为什么无法直接连接

Office 插件运行在 `https://pivot.claude.ai` 下的沙箱 iframe 中，必须满足三项浏览器级安全限制：

- **CORS（跨域资源共享）**：所有请求都必须包含正确的 `Access-Control-Allow-Origin` 响应头。
- **混合内容限制（Mixed content）**：HTTPS 页面不能向 HTTP 端点发送请求。
- **localhost 限制**：Office WebView 可能会拦截指向 `127.0.0.1` 的连接。

如果你的网关没有正确处理 CORS，Office 插件就会拒绝连接。CLIProxyAPI 位于插件与网关之间，负责在本地补齐所需的响应头并完成 TLS 终止。

## 架构概览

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

## 第一步：安装 Claude for Microsoft 365 插件

1. 访问 https://claude.com/claude-for-microsoft-365

![Claude for Microsoft 365](/assets/blogs/claude4office/office365.png)

2. 下载并安装 Office 插件
3. 打开 Word、Excel 或 PowerPoint，确认插件已出现在功能区（Ribbon）中

![打开 Microsoft 365](/assets/blogs/claude4office/ppt.png)

## 第二步：安装 CLIProxyAPI

### macOS

```bash
brew install cliproxyapi
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/router-for-me/cliproxyapi-installer/refs/heads/master/cliproxyapi-installer | bash
```

### Windows

从 GitHub Releases 页面下载：

```
https://github.com/router-for-me/CLIProxyAPI/releases
```

## 第三步：生成 TLS 证书

Office 插件强制要求使用 HTTPS。请使用本机 IP 地址生成一份自签名证书：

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

在 macOS 上信任该证书：

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain \
  ~/.cli-proxy-api/cert.pem
```

## 第四步：创建配置文件

创建 `~/.cli-proxy-api/config.yaml`：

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

| 字段 | 说明 |
| --- | --- |
| `host` | 留空字符串表示监听所有网卡；Office WebView 可能会拦截 localhost |
| `port` | 服务端口，可自定义 |
| `tls.enable` | 必须设为 `true`；Office 插件要求 HTTPS |
| `api-keys` | Office 插件用于鉴权的密钥 |
| `claude-api-key.api-key` | 你的第三方 LLM 网关 API Key |
| `claude-api-key.base-url` | 网关地址，不要包含 `/v1`（SDK 会自动追加） |
| `claude-api-key.models[].name` | 网关实际支持的模型名称 |
| `claude-api-key.models[].alias` | Office 插件请求的模型名称（会映射到 `name`） |

## 第五步：启动服务

```bash
brew services start cliproxyapi
```

验证服务是否正常运行：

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

## 第六步：在 Word / Excel / PowerPoint 中配置插件

1. 打开 Word、Excel 或 PowerPoint，启动 Claude 插件
2. 在登录界面选择 **Gateway**
3. 填写连接信息：

| 字段 | 填写内容 |
| --- | --- |
| **Gateway URL** | `https://<your-IP>:8317`（例如 `https://13.29.90.133:8317`） |
| **API Token** | 你在 `config.yaml` 中设置的 `api-keys` 值 |

4. 点击 **Test Connection**
5. 连接成功后即可开始使用插件

![配置完成后的 Microsoft 365 插件界面](/assets/blogs/claude4office/getclaude.png)

## 常见问题

### 为什么不能直接连接网关？

Office 插件运行在 `https://pivot.claude.ai` 下的沙箱 iframe 中。如果网关没有在所有响应（包括错误响应）中返回正确的 `Access-Control-Allow-Origin` 头，WebView 就会拦截该请求。

### 为什么不能使用 localhost？

Office WebView 可能会阻止对 `127.0.0.1` 的连接，因此需要将代理绑定到本机的真实局域网 IP 地址。

### 为什么必须使用 HTTPS？

Office 插件本身加载自 HTTPS 页面。浏览器安全策略禁止 HTTPS 页面向 HTTP 端点发起请求（混合内容限制）。

### 如何查看 CLIProxyAPI 日志？

```bash
brew services list | grep cliproxyapi
brew services info cliproxyapi
```

### 如何更新配置？

```bash
vim ~/.cli-proxy-api/config.yaml
brew services restart cliproxyapi
```

## 经验总结

1. **Office WebView 策略非常严格**：与常规浏览器不同，Office 插件的 WebView 会更严格地执行网络安全策略。
2. **CORS 是关键瓶颈**：网关必须在每一次响应（包含报错响应）中返回 `Access-Control-Allow-Origin`。
3. **`base-url` 不要带 `/v1`**：配置网关 URL 时请去掉 `/v1`，SDK 会自动拼接。
4. **绑定真实 IP**：`localhost` 可能被拦截，请使用机器的实际 IP 地址。
5. **HTTPS 是硬性要求**：Office 插件强制要求使用带有有效 TLS 证书的 HTTPS 连接。

## 相关链接

- **CLIProxyAPI GitHub**：[github.com/router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)
- **CLIProxyAPI 文档**：[help.router-for.me](https://help.router-for.me/cn/introduction/quick-start.html)
- **Claude for Microsoft 365**：[claude.com/claude-for-microsoft-365](https://claude.com/claude-for-microsoft-365)
- **使用 Claude for Word**：[support.claude.com](https://support.claude.com/en/articles/14465370-use-claude-for-word)
- **在第三方平台上使用 Claude for Microsoft 365**：[support.claude.com](https://support.claude.com/en/articles/13945233-use-claude-for-microsoft-365-with-third-party-platforms)
