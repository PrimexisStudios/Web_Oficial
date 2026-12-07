---
title: "Introducción a Aicordia"
description: "Conecta agentes de IA (Claude, Cursor, Antigravity) a tu servidor de Minecraft vía MCP sin abrir puertos ni exponer RCON."
plugin: "aicordia"
section: "Usuarios y Admins"
order: 1
updatedAt: "2026-12-06"
---

![Capas de seguridad y conexión Zero Port de Aicordia](/images/wiki/aicordia-layers.svg)

**Aicordia** permite que tu asistente o IDE con soporte **MCP (Model Context Protocol)** inspeccione logs, edite configuraciones YAML con validación previa y ejecute comandos seguros en tu servidor de Minecraft **sin abrir puertos** en el router o panel Pterodactyl y sin entregar acceso SFTP ni credenciales RCON.

## Cómo funciona sin abrir puertos

1. El plugin **Aicordia** instalado en tu servidor abre una conexión **WebSocket saliente segura (`wss://`)** hacia tu Relay en Cloudflare Workers.
2. El cliente MCP (`Antigravity`, `Claude Desktop`, `Cursor`, etc.) envía peticiones Streamable HTTP al endpoint `/s/<serverId>/mcp`.
3. Todas las acciones pasan localmente en tu servidor por **5 capas de defensa**: `PathGuard`, validación sintáctica YAML, respaldo previo (`BackupManager`), aprobaciones interactivas en el chat y auditoría en Discord.
