---
title: Comandos, modos de seguridad y aprobaciones
description: Uso de /aicordia, modos readonly, safe y admin, aprobaciones interactivas y lista de rutas bloqueadas.
plugin: aicordia
section: Referencia
order: 3
updatedAt: 2026-12-01
---

El comando principal es `/aicordia`, con aliases `/ai` y `/mcp`, protegido por el permiso `aicordia.admin` (`default: op`).

## Comandos disponibles

```text
/aicordia <status|link|activate|mode|undo|reload|rotate|approve|deny>
```

- `status`: muestra estado de conexión con el Relay, licencia activa y modo actual.
- `link`: genera o muestra las credenciales MCP para conectar tu agente.
- `activate <clave>`: registra y valida la clave de licencia en Cloudflare D1.
- `mode <readonly|safe|admin>`: cambia el nivel operativo permitido para el agente.
- `undo`: restaura el archivo modificado o eliminado más reciente desde `plugins/Aicordia/backups/`.
- `reload`: recarga `config.yml` y políticas de aprobación sin reiniciar el servidor.
- `rotate`: rota el secreto de sesión del servidor.
- `approve` / `deny`: responde manualmente a una solicitud pendiente cuando no se usa el botón del chat.

## Modos de seguridad

| Modo | Alcance de lectura | Alcance de escritura y consola |
| --- | --- | --- |
| `readonly` | Logs, estado del servidor y archivos permitidos. | Bloquea toda edición, borrado y ejecución de comandos. |
| `safe` | Lectura dentro del servidor respetando `blocked-paths`. | Edita solo dentro de `plugins/` validando YAML y bloquea `op`, `stop`, `restart`, `ban`, `whitelist`. |
| `admin` | Acceso completo salvo archivos críticos protegidos. | Permite ediciones fuera de `plugins/` sujetas a aprobación interactiva en el chat. |

## Sistema de aprobaciones y protecciones

- **Aprobación en el juego:** por defecto, con un timeout de `45` segundos, los operadores ven botones clicables antes de borrar archivos, ejecutar comandos fuera de `auto-approve-commands`, editar fuera de `plugins/` o descargar un `.jar` mediante `plugin-installer`.
- **Rutas siempre bloqueadas (`blocked-paths`):** `plugins/Aicordia/config.yml`, `plugins/Aicordia/backups/**`, `plugins/nLogin/**`, `*.db`, `*.mv.db`, `*.sqlite`, `*.key`, `*.pem` y `.env`.
- **Validación YAML y auditoría:** `validate-yaml-on-write` impide guardar archivos corruptos, y `audit.discord-webhook-url` envía notificaciones detalladas por cada cambio o rollback realizado.
