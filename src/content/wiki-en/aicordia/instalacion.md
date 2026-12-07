---
title: "Installation & MCP Linking"
description: "Four step JAR installation, license activation, and plugins/Aicordia/config.yml reference."
plugin: "aicordia"
section: "Users & Admins"
order: 2
updatedAt: "2026-12-06"
---

Installing **Aicordia** requires **Java 21+** on Minecraft `1.21+` (`Paper`, `Spigot`, `Purpur`, or `Folia`).

## 4-Step Installation

1. Upload `Aicordia-1.0.0.jar` into `/plugins/` and start your server.
2. On first boot, `/plugins/Aicordia/config.yml` generates a unique `server-id` and secret `auth-token`.
3. If your Relay uses license verification, bind your license key in game or console:
   ```text
   /aicordia activate <your-license-key>
   ```
4. Run `/aicordia link` to print your `/s/<serverId>/mcp` endpoint URL and Bearer token ready for your AI agent.

## Configuration Example (`plugins/Aicordia/config.yml`)

```yaml
relay-url: "wss://aicordia-relay.aicordia.workers.dev"
public-mcp-base-url: "https://aicordia-relay.aicordia.workers.dev"
license-key: ""
server-id: ""
auth-token: ""

security-mode: "safe" # readonly | safe | admin
validate-yaml-on-write: true
auto-backup-on-write: true
max-backups: 50

approvals:
  enabled: true
  timeout-seconds: 45
  require-for-delete: true
  require-for-commands: true
  require-for-outside-plugins: true
  auto-approve-commands:
    - "save-all"
    - "tps"
    - "list"
    - "pl"
    - "plugins"

plugin-installer:
  enabled: true
  max-size-mb: 100
  allowed-domains: []
```
