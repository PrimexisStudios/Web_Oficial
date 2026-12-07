---
title: "Relay Architecture, D1 & Development"
description: "Monorepo developer reference: Java 21 plugin, Cloudflare Workers + Durable Objects Relay, D1 schema, and build scripts."
plugin: "aicordia"
section: "Developers"
order: 5
updatedAt: "2026-12-06"
---

The **Aicordia** repository is structured as a two part monorepo containing the Java plugin (`plugin/`) and the Cloudflare Cloud Relay (`relay/`).

## Monorepo Layout

```text
Aicordia/
├── plugin/                      # Java 21 + Gradle Plugin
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

## Cloud Relay Endpoints (`relay/src/index.ts`)

| Route | Method | Description |
| :--- | :--- | :--- |
| `/health` | `GET` | JSON healthcheck (`status`, `service`, `version`). |
| `/ws/:serverId` | `WebSocket` | Persistent plugin tunnel (`Authorization: Bearer` + `X-Aicordia-License`, unless `ALLOW_DEV_OPEN_REGISTRATION === "true"`). |
| `/s/:serverId/mcp` | `POST / GET / DELETE` | Streamable HTTP MCP endpoint (`2025-03-26`) backed by `ServerSessionDO` (`TOOL_TIMEOUT_MS = 95_000`). |
| `/s/:serverId/status` | `GET` | Live WebSocket connection state inside `ServerSessionDO`. |
| `/admin/licenses*` | `GET / POST / PATCH` | License management endpoints protected by `ADMIN_API_KEY`. |

## Cloudflare D1 Schema (`relay/migrations/0001_licenses.sql`)

| Table | Key Columns |
| :--- | :--- |
| `licenses` | `license_key` (PK), `plan` (`single` / `network`), `owner_label`, `max_servers`, `max_resets_per_month`, `resets_this_month`, `status`, `expires_at`. |
| `server_bindings` | `server_id` (PK), `license_key` (FK `ON DELETE CASCADE`), `auth_token`, `last_ip`, `server_name`, `mc_version`. |
| `audit_events` | `id` (AUTOINCREMENT), `license_key`, `server_id`, `event_type`, `detail`, `ip`, `created_at`. |

## Build & Deploy

```bash
# 1. Build Java Plugin
cd plugin
gradle clean jar
# Output: plugin/build/libs/Aicordia-1.0.0.jar

# 2. Typecheck, Test & Deploy Cloudflare Relay
cd ../relay
npm install
npm run typecheck
npm test
npm run dev      # wrangler dev (ws://localhost:8787)
npm run deploy   # wrangler deploy to Cloudflare Workers
```
