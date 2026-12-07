---
title: "Commands, Security & Approvals"
description: "All /aicordia commands, readonly/safe/admin security modes, PathGuard, automatic rollbacks, chat approvals, and Discord audits."
plugin: "aicordia"
section: "Users & Admins"
order: 3
updatedAt: "2026-12-06"
---

The administrative command is `/aicordia` (aliases `/ai`, `/mcp`), restricted to `aicordia.admin` (`default: op`).

## Subcommands

| Subcommand | Purpose |
| :--- | :--- |
| `/aicordia status` | Displays `server-id`, Relay WebSocket connection status, license state, and security mode. |
| `/aicordia link` | Prints the `/s/<serverId>/mcp` endpoint and Bearer token for MCP clients. |
| `/aicordia activate <key>` | Stores your license key in `config.yml` and reconnects authenticated. |
| `/aicordia mode <readonly\|safe\|admin>` | Switches the active security policy in real time. |
| `/aicordia undo` | Rolls back the most recent AI file edit or deletion via `BackupManager`. |
| `/aicordia reload` | Reloads `config.yml` and approval rules without restarting. |
| `/aicordia rotate` | Rotates the server `auth-token` and requires client re-linking. |
| `/aicordia approve <id>` / `deny <id>` | Approves or denies a pending action from chat or console. |

## Security Modes

| Mode | Reads & Logs | Edit inside `plugins/` | Edit server root | Console Commands |
| :--- | :---: | :---: | :---: | :--- |
| **`readonly`** | Yes | No | No | Read only diagnostics |
| **`safe`** *(recommended)* | Yes | Yes *(YAML validated + backup)* | No | Allowlisted / blocks `blocked-commands` |
| **`admin`** | Yes | Yes | Yes *(requires approval if enabled)* | Requires `[✓ Approve]` when enabled |

## Always-On Safeguards

- **Never accessible (`PathGuard.checkNeverAccessible`):** even in `admin` mode, agents cannot read or write `plugins/Aicordia/config.yml` or `plugins/Aicordia/backups/**`.
- **Blocked path globs (`blocked-paths`):** blocks `plugins/nLogin/**`, `*.db`, `*.mv.db`, `*.sqlite`, `*.key`, `*.pem`, and `.env`.
- **Automatic Backups (`/aicordia undo`):** writes snapshots to `plugins/Aicordia/backups/history.json` (`max-backups: 50`).
- **Clickable Chat Approvals (`[✓ Aprobar]` / `[✗ Rechazar]`):** file deletions, non allowlisted commands, root writes, and JAR installs wait for operator confirmation (`timeout-seconds: 45`).
- **Discord Audit Webhook:** logs `file-write`, `file-delete`, `command-run`, `approval-events`, `undo`, and `plugin-install`.
