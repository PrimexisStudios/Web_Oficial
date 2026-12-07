---
title: "Arquitectura Relay, D1 y desarrollo"
description: "Documentación técnica del monorepo Aicordia: plugin Java, Cloudflare Workers + Durable Objects, esquema D1 y scripts de build."
plugin: "aicordia"
section: "Desarrolladores"
order: 5
updatedAt: "2026-12-06"
---

El repositorio de **Aicordia** es un monorepo con dos módulos desacoplados: el plugin Java (`plugin/`) y el Cloud Relay Serverless (`relay/`).

## Estructura del monorepo

```text
Aicordia/
├── plugin/                      # Plugin Java 21 + Gradle
│   └── src/main/java/com/aicordia/plugin/
│       ├── AicordiaPlugin.java
│       ├── audit/DiscordAuditLogger.java
│       ├── command/AicordiaCommand.java
│       ├── config/PluginConfig.java
│       ├── security/{ApprovalManager,BackupManager,PathGuard}.java
│       ├── tools/{ToolRegistry,FileTools,ServerTools,CommandTools,PluginInstallTools}.java
│       └── transport/RelayClient.java
└── relay/                       # Cloudflare Workers + Durable Objects + D1
    ├── migrations/0001_licenses.sql
    ├── scripts/license-cli.mjs
    ├── src/{index,admin,auth,licenses,protocol,session-do}.ts
    └── wrangler.toml
```

## Endpoints del Cloud Relay (`relay/src/index.ts`)

| Ruta | Método | Función |
| :--- | :--- | :--- |
| `/health` | `GET` | Healthcheck JSON (`status`, `service`, `version`). |
| `/ws/:serverId` | `WebSocket` | Conexión persistente desde el plugin (`Authorization: Bearer` + `X-Aicordia-License`, salvo `ALLOW_DEV_OPEN_REGISTRATION === "true"`). |
| `/s/:serverId/mcp` | `POST / GET / DELETE` | Endpoint MCP Streamable HTTP (`2025-03-26`) conectado al Durable Object `ServerSessionDO` (`TOOL_TIMEOUT_MS = 95_000`). |
| `/s/:serverId/status` | `GET` | Estado actual del WebSocket dentro de `ServerSessionDO`. |
| `/admin/licenses*` | `GET / POST / PATCH` | API administrativa protegida mediante `ADMIN_API_KEY`. |

## Esquema D1 (`relay/migrations/0001_licenses.sql`)

| Tabla | Campos clave |
| :--- | :--- |
| `licenses` | `license_key` (PK), `plan` (`single` / `network`), `owner_label`, `max_servers`, `max_resets_per_month`, `resets_this_month`, `status`, `expires_at`. |
| `server_bindings` | `server_id` (PK), `license_key` (FK `ON DELETE CASCADE`), `auth_token`, `last_ip`, `server_name`, `mc_version`. |
| `audit_events` | `id` (AUTOINCREMENT), `license_key`, `server_id`, `event_type`, `detail`, `ip`, `created_at`. |

## Compilación y despliegue

```bash
# 1. Compilar el plugin Java
cd plugin
gradle clean jar
# Genera: plugin/build/libs/Aicordia-1.0.0.jar

# 2. Verificar, testear y desplegar el Cloud Relay
cd ../relay
npm install
npm run typecheck
npm test
npm run dev      # wrangler dev (ws://localhost:8787)
npm run deploy   # wrangler deploy hacia Cloudflare Workers
```
