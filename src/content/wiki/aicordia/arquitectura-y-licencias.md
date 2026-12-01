---
title: Arquitectura MCP y control de licencias D1
description: Flujo entre el agente de IA, Cloudflare Workers, Durable Objects, esquema D1 y API administrativa.
plugin: aicordia
section: Ingeniería
order: 4
updatedAt: 2026-12-01
---

La arquitectura de **Aicordia** separa la sesión persistente del servidor Minecraft en la red edge de Cloudflare y el control de licencias sobre **Cloudflare D1**.

## Flujo de comunicación

1. El agente de IA envía peticiones **Streamable HTTP (`POST /s/:serverId/mcp`)** con cabecera `Authorization: Bearer <token>`.
2. El **Cloudflare Worker** verifica la firma de sesión en tiempo constante (`timingSafeEqual`) y consulta en **Cloudflare D1** que la licencia sea válida y no exceda `max_servers`.
3. El enrutador delega la petición al **Durable Object (`ServerSessionDO`)** correspondiente al `serverId`, el cual reenvía el comando JSON RPC a través del túnel WebSocket abierto por `Aicordia.jar`.
4. El plugin valida `PathGuard`, verifica `security-mode`, solicita confirmación por `ApprovalManager` si aplica, realiza backup con `BackupManager` y devuelve la respuesta al agente junto con el evento hacia `DiscordAuditLogger`.

## Esquema de base de datos en Cloudflare D1

Definido en `relay/migrations/0001_licenses.sql`:

- **`licenses`**: almacena `license_key`, `plan` (`single` o `network`), `owner_label`, `max_servers`, `max_resets_per_month`, `resets_this_month`, `reset_month`, `status` (`active`, `suspended`, `revoked`) y `expires_at`.
- **`server_bindings`**: vincula `server_id` hacia `license_key`, `auth_token`, `last_ip`, `server_name` y `mc_version`.
- **`audit_events`**: registra activaciones, rechazos por límite de servidores y revocaciones administrativas.

## Reglas activas en producción

Con `ALLOW_DEV_OPEN_REGISTRATION = "false"` en `wrangler.toml`:

1. Conexiones WebSocket sin cabecera `X-Aicordia-License` reciben respuesta `401`.
2. Licencias inexistentes, vencidas, suspendidas o revocadas reciben `403`.
3. Intentar vincular un `server_id` adicional superando `max_servers` devuelve `403 License server limit reached`.
4. Al suspender o revocar una licencia vía `POST /admin/licenses/:key/status`, el Relay instruye `/disconnect` al Durable Object para cerrar la sesión WebSocket activa con código `4003` al instante.
