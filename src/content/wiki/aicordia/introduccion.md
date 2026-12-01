---
title: Introducción a Aicordia
description: Puente seguro entre servidores Minecraft (Paper, Spigot o Folia) y agentes de IA mediante MCP sin abrir puertos ni exponer SFTP.
plugin: aicordia
section: Primeros pasos
order: 1
updatedAt: 2026-12-01
---

**Aicordia** conecta servidores de **Minecraft Java Edition (Paper 1.21+, Spigot o Folia)** con agentes de inteligencia artificial mediante el protocolo **Model Context Protocol (MCP)** usando un túnel saliente seguro `wss://`. No requiere abrir puertos en el firewall ni compartir credenciales SFTP.

## Componentes del producto

1. **`plugin/` (`Aicordia-1.0.0.jar`):** plugin ligero para Java 21 que abre la conexión saliente hacia el Relay, valida sintaxis YAML antes de guardar archivos, genera respaldos automáticos (`/aicordia undo`), solicita confirmaciones interactivas en chat y registra eventos en Discord.
2. **`relay/` (`aicordia-relay`):** puente MCP Streamable HTTP hacia WebSocket ejecutado sobre **Cloudflare Workers**, **Durable Objects (`ServerSessionDO`)** y **Cloudflare D1** para verificación comercial de licencias.

## Capacidades principales

| Capacidad | Detalle técnico |
| --- | --- |
| Conexión sin puertos | Túnel WebSocket saliente desde Minecraft hacia Cloudflare Durable Objects. |
| Herramientas MCP | `12` herramientas expuestas para diagnóstico, lectura, edición y consola. |
| Guardián de archivos | `PathGuard` con rutas protegidas y validación previa con `SnakeYAML`. |
| Respaldo instantáneo | Hasta `50` copias automáticas antes de editar o borrar archivos. |
| Control en vivo | Aprobación clicable en chat para borrados, comandos o descargas de plugins. |
| Auditoría externa | Envío de notificaciones por cada operación hacia Discord Webhook. |

## Casos de uso habituales

- Ajustar configuraciones YAML complejas entre varios plugins desde un cliente compatible con MCP sin editar archivos manualmente por SFTP.
- Revisar logs en caliente, inspeccionar jugadores conectados y diagnosticar errores sin otorgar acceso SSH al panel.
- Instalar actualizaciones de plugins desde URLs HTTPS aprobadas manualmente dentro del juego por un administrador conectado.
