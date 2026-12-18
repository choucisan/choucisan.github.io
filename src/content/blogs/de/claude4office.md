---
title: "Claude for Microsoft 365 mit einem Drittanbieter-API-Gateway nutzen"
description: "Wie man das Plugin Claude for Microsoft 365 über CLIProxyAPI als lokalen Proxy mit einem Drittanbieter-LLM-Gateway verbindet und dabei CORS- und HTTPS-Beschränkungen der Office-WebView-Sandbox umgeht."
pubDate: 2026-05-11
category: "Tutorial"
tags: ["Claude", "Microsoft 365", "LLM-Gateway", "CLIProxyAPI", "Office-Add-in"]
image: /assets/blogs/claude4office/claude.png
---

# Claude for Microsoft 365 mit einem Drittanbieter-API-Gateway nutzen

Das Plugin „Claude for Microsoft 365“ läuft in einer Office-WebView-Sandbox mit strengen Browser-Sicherheitsrichtlinien. Wenn Ihr LLM-Gateway nicht die passenden CORS-Header zurückliefert, kann sich das Plugin nicht direkt verbinden. Dieser Beitrag zeigt, wie Sie **CLIProxyAPI** als lokalen Proxy einsetzen, um diese Lücke zu schließen.

## Warum die direkte Verbindung fehlschlägt

Office-Add-ins laufen in einem abgeschotteten iframe unter `https://pivot.claude.ai`. Dabei greifen drei Einschränkungen auf Browser-Ebene:

- **CORS**: Alle Antworten müssen den Response-Header `Access-Control-Allow-Origin` enthalten.
- **Mixed Content**: Eine HTTPS-Seite darf keine Anfragen an einen HTTP-Endpunkt senden.
- **localhost-Beschränkung**: Die WebView kann Verbindungen zu `127.0.0.1` blockieren.

Wenn Ihr Gateway CORS nicht korrekt handhabt, verweigert das Office-Plugin die Verbindung. CLIProxyAPI schaltet sich zwischen Plugin und Gateway, ergänzt die erforderlichen Header und übernimmt die lokale TLS-Terminierung.

## Architektur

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

## Schritt 1: Das Plugin „Claude for Microsoft 365“ installieren

1. Besuchen Sie https://claude.com/claude-for-microsoft-365

![Claude for Microsoft 365](/assets/blogs/claude4office/office365.png)

2. Laden Sie das Office-Add-in herunter und installieren Sie es
3. Öffnen Sie Word, Excel oder PowerPoint und prüfen Sie, ob das Plugin im Menüband erscheint

![Microsoft 365 öffnen](/assets/blogs/claude4office/ppt.png)




## Schritt 2: CLIProxyAPI installieren

### macOS

```bash
brew install cliproxyapi
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/router-for-me/cliproxyapi-installer/refs/heads/master/cliproxyapi-installer | bash
```

### Windows

Laden Sie das Paket von der GitHub-Releases-Seite herunter:

```
https://github.com/router-for-me/CLIProxyAPI/releases
```

## Schritt 3: Ein TLS-Zertifikat erstellen

Office-Plugins setzen HTTPS voraus. Erstellen Sie ein selbstsigniertes Zertifikat mit der IP-Adresse Ihres Rechners:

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

Vertrauen Sie dem Zertifikat unter macOS:

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain \
  ~/.cli-proxy-api/cert.pem
```

## Schritt 4: Die Konfigurationsdatei anlegen

Erstellen Sie `~/.cli-proxy-api/config.yaml`:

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

| Feld | Beschreibung |
| --- | --- |
| `host` | Ein leerer String bindet an alle Schnittstellen; die Office-WebView blockiert möglicherweise localhost |
| `port` | Dienst-Port, frei anpassbar |
| `tls.enable` | Muss `true` sein; Office-Plugins erfordern HTTPS |
| `api-keys` | Authentifizierungsschlüssel, den das Office-Plugin verwendet |
| `claude-api-key.api-key` | Ihr API-Schlüssel für das LLM-Gateway |
| `claude-api-key.base-url` | Gateway-URL ohne `/v1` (das SDK hängt diesen Pfad automatisch an) |
| `claude-api-key.models[].name` | Der tatsächliche, vom Gateway unterstützte Modellname |
| `claude-api-key.models[].alias` | Der Modellname, den das Office-Plugin anfordert (wird auf `name` abgebildet) |

## Schritt 5: Den Dienst starten

```bash
brew services start cliproxyapi
```

Überprüfen Sie, ob der Dienst läuft:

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

## Schritt 6: Das Plugin in Word/Excel/PowerPoint konfigurieren

1. Öffnen Sie Word, Excel oder PowerPoint und starten Sie das Claude-Plugin
2. Wählen Sie auf dem Anmeldebildschirm **Gateway**
3. Tragen Sie die Verbindungsdaten ein:

| Feld | Wert |
| --- | --- |
| **Gateway URL** | `https://<your-IP>:8317` (z. B. `https://13.29.90.133:8317`) |
| **API Token** | Der Wert von `api-keys` aus Ihrer `config.yaml` |

4. Klicken Sie auf **Test Connection**
5. Sobald die Verbindung steht, ist das Plugin einsatzbereit

![Microsoft 365 öffnen](/assets/blogs/claude4office/getclaude.png)


## Häufig gestellte Fragen

### Warum kann ich mich nicht direkt mit dem Gateway verbinden?

Das Office-Plugin läuft in einem abgeschotteten iframe unter `https://pivot.claude.ai`. Liefert das Gateway nicht bei jeder Antwort (einschließlich Fehlerantworten) den korrekten `Access-Control-Allow-Origin`-Header zurück, blockiert die WebView die Anfrage.

### Warum kann ich nicht localhost verwenden?

Die Office-WebView kann Verbindungen zu `127.0.0.1` blockieren. Daher müssen Sie den Proxy an die tatsächliche IP-Adresse des Rechners binden.

### Warum ist HTTPS erforderlich?

Das Office-Plugin wird über eine HTTPS-Seite geladen. Die Sicherheitsrichtlinie des Browsers verbietet es einer HTTPS-Seite, Anfragen an einen HTTP-Endpunkt zu senden (Mixed-Content-Beschränkung).

### Wie kann ich die Logs von CLIProxyAPI einsehen?

```bash
brew services list | grep cliproxyapi
brew services info cliproxyapi
```

### Wie aktualisiere ich die Konfiguration?

```bash
vim ~/.cli-proxy-api/config.yaml
brew services restart cliproxyapi
```

## Erkenntnisse aus der Praxis

1. **Die Office-WebView ist streng**: Anders als ein gewöhnlicher Browser setzt die WebView von Office-Add-ins Netzwerksicherheitsrichtlinien deutlich restriktiver durch.
2. **CORS ist das Kernproblem**: Das Gateway muss bei jeder einzelnen Antwort, auch bei Fehlerantworten, `Access-Control-Allow-Origin` zurückgeben.
3. **`base-url` ohne `/v1`**: Geben Sie beim Konfigurieren der Gateway-URL kein `/v1` an; das SDK fügt es automatisch an.
4. **An eine echte IP binden**: localhost wird unter Umständen blockiert; verwenden Sie die tatsächliche IP-Adresse des Rechners.
5. **HTTPS ist zwingend erforderlich**: Office-Plugins verlangen HTTPS-Verbindungen mit einem gültigen TLS-Zertifikat.

## Links

- **CLIProxyAPI GitHub**: [github.com/router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)
- **CLIProxyAPI-Dokumentation**: [help.router-for.me](https://help.router-for.me/cn/introduction/quick-start.html)
- **Claude for Microsoft 365**: [claude.com/claude-for-microsoft-365](https://claude.com/claude-for-microsoft-365)
- **Claude for Word verwenden**: [support.claude.com](https://support.claude.com/en/articles/14465370-use-claude-for-word)
- **Claude for Microsoft 365 mit Drittanbieter-Plattformen nutzen**: [support.claude.com](https://support.claude.com/en/articles/13945233-use-claude-for-microsoft-365-with-third-party-platforms)
