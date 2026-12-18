---
title: "Utiliser Claude for Microsoft 365 avec une passerelle API tierce"
description: "Comment connecter le plugin Claude for Microsoft 365 à une passerelle LLM tierce en utilisant CLIProxyAPI comme proxy local, afin de contourner les restrictions CORS et HTTPS du bac à sable Office WebView."
pubDate: 2026-05-11
category: "Tutoriel"
tags: ["Claude", "Microsoft 365", "Passerelle LLM", "CLIProxyAPI", "Complément Office"]
image: /assets/blogs/claude4office/claude.png
---

# Utiliser Claude for Microsoft 365 avec une passerelle API tierce

Le plugin Claude for Microsoft 365 s'exécute dans un bac à sable Office WebView soumis à des politiques de sécurité navigateur strictes. Si votre passerelle LLM ne renvoie pas les en-têtes CORS appropriés, le plugin ne peut pas s'y connecter directement. Cet article explique comment utiliser **CLIProxyAPI** comme proxy local pour combler cet écart.

## Pourquoi la connexion directe échoue

Les compléments Office fonctionnent à l'intérieur d'un iframe isolé à l'adresse `https://pivot.claude.ai`. Trois restrictions propres au navigateur s'appliquent :

- **CORS** : toutes les requêtes doivent recevoir un en-tête de réponse `Access-Control-Allow-Origin`.
- **Contenu mixte** : une page HTTPS ne peut pas envoyer de requêtes vers un point de terminaison HTTP.
- **Restriction sur localhost** : la WebView peut bloquer les connexions vers `127.0.0.1`.

Si votre passerelle ne gère pas correctement le CORS, le plugin Office refusera de se connecter. CLIProxyAPI se place entre le plugin et la passerelle, ajoute les en-têtes nécessaires et assure la terminaison TLS localement.

## Architecture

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

## Étape 1 : Installer le plugin Claude for Microsoft 365

1. Rendez-vous sur https://claude.com/claude-for-microsoft-365

![Claude for Microsoft 365](/assets/blogs/claude4office/office365.png)

2. Téléchargez et installez le complément Office
3. Ouvrez Word, Excel ou PowerPoint et vérifiez que le plugin apparaît dans le ruban

![Ouvrir Microsoft 365](/assets/blogs/claude4office/ppt.png)




## Étape 2 : Installer CLIProxyAPI

### macOS

```bash
brew install cliproxyapi
```

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/router-for-me/cliproxyapi-installer/refs/heads/master/cliproxyapi-installer | bash
```

### Windows

Téléchargez-le depuis la page GitHub Releases :

```
https://github.com/router-for-me/CLIProxyAPI/releases
```

## Étape 3 : Générer un certificat TLS

Les plugins Office exigent HTTPS. Générez un certificat auto-signé associé à l'adresse IP de votre machine :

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

Approuvez le certificat sous macOS :

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain \
  ~/.cli-proxy-api/cert.pem
```

## Étape 4 : Créer le fichier de configuration

Créez `~/.cli-proxy-api/config.yaml` :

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

| Champ | Description |
| --- | --- |
| `host` | Une chaîne vide écoute sur toutes les interfaces ; Office WebView peut bloquer localhost |
| `port` | Port du service, personnalisable |
| `tls.enable` | Doit être défini sur `true` ; les plugins Office exigent HTTPS |
| `api-keys` | Clé d'authentification utilisée par le plugin Office |
| `claude-api-key.api-key` | Votre clé API de passerelle LLM |
| `claude-api-key.base-url` | URL de la passerelle sans `/v1` (le SDK l'ajoute automatiquement) |
| `claude-api-key.models[].name` | Nom réel du modèle pris en charge par la passerelle |
| `claude-api-key.models[].alias` | Nom du modèle envoyé par le plugin Office (mappé vers `name`) |

## Étape 5 : Démarrer le service

```bash
brew services start cliproxyapi
```

Vérifiez que le service fonctionne :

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

## Étape 6 : Configurer le plugin dans Word/Excel/PowerPoint

1. Ouvrez Word, Excel ou PowerPoint et lancez le plugin Claude
2. Sur l'écran de connexion, sélectionnez **Gateway**
3. Renseignez les informations de connexion :

| Champ | Valeur |
| --- | --- |
| **Gateway URL** | `https://<votre-IP>:8317` (par exemple, `https://13.29.90.133:8317`) |
| **API Token** | La valeur `api-keys` définie dans `config.yaml` |

4. Cliquez sur **Test Connection**
5. Une fois connecté, le plugin est prêt à l'emploi

![Ouvrir Microsoft 365](/assets/blogs/claude4office/getclaude.png)


## Foire aux questions

### Pourquoi ne puis-je pas me connecter directement à la passerelle ?

Le plugin Office s'exécute dans un iframe isolé à l'adresse `https://pivot.claude.ai`. Si la passerelle ne renvoie pas l'en-tête `Access-Control-Allow-Origin` approprié sur toutes les réponses (y compris les réponses d'erreur), la WebView bloque la requête.

### Pourquoi ne puis-je pas utiliser localhost ?

La WebView d'Office peut bloquer les connexions vers `127.0.0.1`. Vous devez lier le proxy à l'adresse IP réelle de la machine.

### Pourquoi HTTPS est-il obligatoire ?

Le plugin Office est chargé depuis une page HTTPS. La politique de sécurité du navigateur interdit à une page HTTPS d'envoyer des requêtes vers un point de terminaison HTTP (restriction de contenu mixte).

### Comment consulter les journaux de CLIProxyAPI ?

```bash
brew services list | grep cliproxyapi
brew services info cliproxyapi
```

### Comment mettre à jour la configuration ?

```bash
vim ~/.cli-proxy-api/config.yaml
brew services restart cliproxyapi
```

## Enseignements retenus

1. **Office WebView est stricte** : contrairement à un navigateur classique, la WebView des compléments Office applique les politiques de sécurité réseau de façon plus rigoureuse.
2. **CORS est le point clé** : la passerelle doit renvoyer `Access-Control-Allow-Origin` sur chaque réponse, y compris en cas d'erreur.
3. **`base-url` exclut `/v1`** : lors de la configuration de l'URL de la passerelle, n'incluez pas `/v1` ; le SDK l'ajoute automatiquement.
4. **Lier sur une IP réelle** : `localhost` pouvant être bloqué, utilisez l'adresse IP réelle de la machine.
5. **HTTPS est indispensable** : les plugins Office exigent des connexions HTTPS munies d'un certificat TLS valide.

## Liens

- **CLIProxyAPI GitHub** : [github.com/router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)
- **Documentation CLIProxyAPI** : [help.router-for.me](https://help.router-for.me/cn/introduction/quick-start.html)
- **Claude for Microsoft 365** : [claude.com/claude-for-microsoft-365](https://claude.com/claude-for-microsoft-365)
- **Utiliser Claude pour Word** : [support.claude.com](https://support.claude.com/en/articles/14465370-use-claude-for-word)
- **Utiliser Claude for Microsoft 365 avec des plateformes tierces** : [support.claude.com](https://support.claude.com/en/articles/13945233-use-claude-for-microsoft-365-with-third-party-platforms)
