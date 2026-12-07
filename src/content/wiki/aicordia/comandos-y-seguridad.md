---
title: "Comandos, seguridad y aprobaciones"
description: "Subcomandos /aicordia, modos readonly/safe/admin, PathGuard, backups automáticos, aprobaciones en chat y auditoría en Discord."
plugin: "aicordia"
section: "Usuarios y Admins"
order: 3
updatedAt: "2026-12-06"
---

El comando administrativo es `/aicordia` (aliases `/ai`, `/mcp`), protegido por el permiso `aicordia.admin` (`default: op`).

## Subcomandos disponibles

| Subcomando | Función |
| :--- | :--- |
| `/aicordia status` | Muestra `server-id`, estado del túnel WebSocket, licencia y modo activo. |
| `/aicordia link` | Imprime tu endpoint `/s/<serverId>/mcp` y Bearer token para el agente IA. |
| `/aicordia activate <clave>` | Guarda tu clave de licencia en `config.yml` y reconecta autenticado. |
| `/aicordia mode <readonly\|safe\|admin>` | Cambia en caliente el nivel de seguridad permitido para el agente. |
| `/aicordia undo` | Revierte la última edición o borrado hecho por la IA desde `BackupManager`. |
| `/aicordia reload` | Recarga `config.yml` y políticas sin reiniciar el servidor. |
| `/aicordia rotate` | Rota el `auth-token` secreto del servidor y fuerza re-vinculación. |
| `/aicordia approve <id>` / `deny <id>` | Aprueba o rechaza manualmente una acción pendiente. |

## Modos de seguridad

| Modo | Lectura y Logs | Editar en `plugins/` | Editar raíz del servidor | Comandos en consola |
| :--- | :---: | :---: | :---: | :--- |
| **`readonly`** | Sí | No | No | Solo diagnóstico |
| **`safe`** *(recomendado)* | Sí | Sí *(YAML validado + backup)* | No | Lista blanca / excluye `blocked-commands` |
| **`admin`** | Sí | Sí | Sí *(pide aprobación si aplica)* | Con confirmación `[✓ Aprobar]` |

## Capas permanentes de protección

- **Archivos bloqueados siempre (`PathGuard.checkNeverAccessible`):** ni siquiera en modo `admin` la IA puede leer ni modificar `plugins/Aicordia/config.yml` o `plugins/Aicordia/backups/**`.
- **Globs protegidos (`blocked-paths`):** protege `plugins/nLogin/**`, `*.db`, `*.mv.db`, `*.sqlite`, `*.key`, `*.pem` y `.env`.
- **Respaldo y rollback (`/aicordia undo`):** antes de editar o borrar archivos, guarda un snapshot en `plugins/Aicordia/backups/history.json` (`max-backups: 50`).
- **Botones interactivos `[✓ Aprobar]` / `[✗ Rechazar]`:** borrados, comandos no auto-aprobados, escrituras fuera de `plugins/` e instalación de `.jar` exigen aprobación en el chat (`timeout-seconds: 45`).
- **Auditoría en Discord:** `audit.discord-webhook-url` notifica cada `file-write`, `file-delete`, `command-run`, `approval-events`, `undo` y `plugin-install`.
