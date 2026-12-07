---
title: "Catalog of 13 MCP Tools"
description: "Complete directory of all 13 MCP tools exposed by Aicordia for diagnostics, file management, rollback, and commands."
plugin: "aicordia"
section: "Users & Admins"
order: 4
updatedAt: "2026-12-06"
---

Both `protocol.ts` in the Cloud Relay and `ToolRegistry` inside the plugin expose **13 MCP tools**:

## Diagnostics & Observation

| Tool | Capability |
| :--- | :--- |
| `mc_server_status` | Live TPS, MSPT, heap RAM usage, Minecraft version, online players, loaded worlds, and active security mode. |
| `mc_list_plugins` | Lists all installed plugins with exact version and enabled/disabled status. |
| `mc_list_players` | Online players with UUID, world, `x/y/z` coordinates, gamemode, ping, and target block. |
| `mc_read_log` | Reads recent lines from `logs/latest.log` with optional filtering. |

## Files & Rollback (`BackupManager`)

| Tool | Capability |
| :--- | :--- |
| `mc_list_files` | Lists directories inside the server root respecting `PathGuard`. |
| `mc_read_file` | Reads allowed config, YAML, and text files. |
| `mc_write_file` | Writes or replaces files after automatic backup and YAML validation (`validate-yaml-on-write`). |
| `mc_patch_file` | Applies targeted patches with an automatic pre change snapshot. |
| `mc_delete_file` | Deletes files after backup and optional operator approval. |
| `mc_undo_last_edit` | Restores the latest modified file using `backups/history.json`. |
| `mc_list_backups` | Inspects available rollback snapshots stored on disk. |

## Console & Controlled Plugin Installation

| Tool | Capability |
| :--- | :--- |
| `mc_run_command` | Executes console commands while blocking `blocked-commands` in `safe` mode (`op`, `stop`, `restart`, `ban`, `whitelist`, etc.). |
| `mc_install_plugin` | Downloads an HTTPS `.jar` (`max-size-mb: 100`) and always requires explicit in game `[✓ Approve]` confirmation. |
