---
title: "Introduction to Aicordia"
description: "Connect AI agents (Claude, Cursor, Antigravity) to your Minecraft server over MCP with zero open ports or exposed RCON."
plugin: "aicordia"
section: "Users & Admins"
order: 1
updatedAt: "2026-12-06"
---

![Aicordia Zero Port architecture and security layers](/images/wiki/aicordia-layers-en.svg)

**Aicordia** enables AI assistants and IDEs supporting **MCP (Model Context Protocol)** to inspect server logs, edit YAML configs with syntax validation, and run approved commands on your Minecraft server **without opening firewall ports** or exposing SFTP or RCON credentials.

## How Zero-Port Bridging Works

1. The **Aicordia** plugin opens an **outbound encrypted WebSocket (`wss://`)** from your Minecraft server to your Cloudflare Workers Cloud Relay.
2. Any MCP client (`Antigravity`, `Claude Desktop`, `Cursor`, etc.) sends Streamable HTTP requests to `/s/<serverId>/mcp`.
3. Every tool call is enforced locally by **5 protection layers**: `PathGuard`, pre write YAML validation, automatic snapshot backups (`BackupManager`), live in game approvals, and Discord webhook auditing.
