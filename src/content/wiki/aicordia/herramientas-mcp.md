---
title: "Catálogo de 13 herramientas MCP"
description: "Listado completo de las 13 herramientas MCP expuestas por Aicordia para diagnóstico, gestión de archivos, rollback y consola."
plugin: "aicordia"
section: "Usuarios y Admins"
order: 4
updatedAt: "2026-12-06"
---

El protocolo `protocol.ts` del Cloud Relay y `ToolRegistry` dentro del plugin exponen exactamente **13 herramientas MCP** listas para cualquier agente moderno:

## Herramientas de diagnóstico y observación

| Herramienta | Qué consulta |
| :--- | :--- |
| `mc_server_status` | TPS, MSPT, heap RAM usada, versión de Minecraft, jugadores conectados, mundos y modo de seguridad activo. |
| `mc_list_plugins` | Lista completa de plugins instalados con versión exacta y estado (`enabled` / `disabled`). |
| `mc_list_players` | Jugadores online con UUID, mundo, coordenadas `x/y/z`, gamemode, ping y bloque al que miran. |
| `mc_read_log` | Lectura de líneas recientes en `logs/latest.log` con filtro opcional. |

## Herramientas de archivos y rollback (`BackupManager`)

| Herramienta | Qué realiza |
| :--- | :--- |
| `mc_list_files` | Lista directorios dentro de la raíz del servidor respetando `PathGuard`. |
| `mc_read_file` | Lee archivos YAML, propiedades o logs permitidos. |
| `mc_write_file` | Escribe o crea archivos tras respaldo automático y validación YAML (`validate-yaml-on-write`). |
| `mc_patch_file` | Aplica parches específicos sobre un archivo existente conservando copia previa. |
| `mc_delete_file` | Elimina un archivo con respaldo previo y solicitud de aprobación in game si está activa. |
| `mc_undo_last_edit` | Revierte la última modificación realizada consultando `backups/history.json`. |
| `mc_list_backups` | Consulta el historial de snapshots disponibles en el servidor. |

## Consola e instalación controlada

| Herramienta | Qué realiza |
| :--- | :--- |
| `mc_run_command` | Ejecuta comandos de consola respetando `blocked-commands` en modo `safe` (`op`, `deop`, `stop`, `restart`, `ban`, `whitelist`, etc.) y pidiendo `[✓ Aprobar]` cuando corresponde. |
| `mc_install_plugin` | Descarga un `.jar` vía HTTPS (`max-size-mb: 100`) y exige aprobación manual explícita en el juego antes de guardarlo en `plugins/`. |
