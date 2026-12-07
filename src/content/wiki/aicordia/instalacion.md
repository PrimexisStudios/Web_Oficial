---
title: "Instalación y enlace MCP"
description: "Instalación del plugin JAR en 4 pasos, activación de licencia y configuración de plugins/Aicordia/config.yml."
plugin: "aicordia"
section: "Usuarios y Admins"
order: 2
updatedAt: "2026-12-06"
---

Configurar **Aicordia** en tu servidor requiere **Java 21+** en Minecraft `1.21+` (`Paper`, `Spigot`, `Purpur` o `Folia`).

## Instalación en 4 pasos

1. Sube `Aicordia-1.0.0.jar` a la carpeta `/plugins/` de tu servidor e inicia el servidor.
2. En el primer arranque se genera `/plugins/Aicordia/config.yml` con un `server-id` y un `auth-token` únicos.
3. Si tu Relay tiene verificación de licencias activa, vincula tu clave ejecutando en el juego o consola:
   ```text
   /aicordia activate <tu-clave-licencia>
   ```
4. Ejecuta `/aicordia link` para obtener la URL exacta `/s/<serverId>/mcp` y el token Bearer listos para pegar en tu cliente MCP.

## Ejemplo de configuración (`plugins/Aicordia/config.yml`)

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
