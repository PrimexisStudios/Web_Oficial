---
title: Instalación y vinculación del Relay
description: Despliegue del Cloud Relay en Cloudflare Workers + D1, emisión de licencias y enlace con tu servidor Minecraft Paper.
plugin: aicordia
section: Primeros pasos
order: 2
updatedAt: 2026-12-01
---

Aicordia se instala en tres pasos: desplegar el **Cloud Relay** en Cloudflare Workers, emitir una clave de licencia en Cloudflare D1 y vincular el plugin dentro de tu servidor Paper 1.21+ con Java 21.

## 1. Despliegue del Cloud Relay en Cloudflare

Desde la carpeta `relay/` del proyecto:

```bash
cd relay
npm install
npx wrangler d1 create aicordia-licenses
# Copia el database_id generado en relay/wrangler.toml
npx wrangler d1 migrations apply aicordia-licenses --remote
npx wrangler secret put ADMIN_API_KEY
npm run deploy
```

## 2. Emisión de licencias con CLI

Con el servicio desplegado puedes crear, listar o revocar licencias comerciales directamente desde `scripts/license-cli.mjs`:

```bash
node scripts/license-cli.mjs create "ClienteEjemplo" single 1
node scripts/license-cli.mjs list
node scripts/license-cli.mjs inspect <license_key>
node scripts/license-cli.mjs revoke <license_key>
node scripts/license-cli.mjs reset <license_key>
```

## 3. Instalación y enlace en Minecraft

1. Compila el plugin o utiliza el artefacto `Aicordia-1.0.0.jar` ubicado en `plugin/build/libs/`:

```bash
cd plugin
gradle build
```

2. Sube el archivo `.jar` a `/plugins/` y reinicia el servidor.
3. Configura `relay-url` y `public-mcp-base-url` en `plugins/Aicordia/config.yml` si usas tu propio Worker, y ejecuta dentro del juego o consola:

```text
/aicordia activate <tu-clave-de-licencia>
/aicordia link
```

El comando `/aicordia link` devuelve el endpoint MCP Streamable HTTP y el token de autenticación listos para registrar en tu agente de IA.
