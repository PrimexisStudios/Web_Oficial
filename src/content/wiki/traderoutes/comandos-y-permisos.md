---
title: Comandos, permisos y placeholders
description: Referencia completa de comandos para jugadores y operadores, permisos de plugin.yml y variables de PlaceholderAPI.
plugin: traderoutes
section: Referencia
order: 4
updatedAt: 2026-12-01
---

El comando principal del plugin es `/traderoutes`, con aliases cortos `/tr`, `/rutas` y `/comercio`.

## Comandos para jugadores

| Comando | Permiso | Descripción |
| --- | --- | --- |
| `/tr` | `primexis.traderoutes.use` | Abre el menú principal gráfico. |
| `/tr help` | Ninguno | Muestra el resumen de ayuda en chat. |
| `/tr profile` | Ninguno | Muestra profesión actual, nivel, rango y XP. |
| `/tr routes` | Ninguno | Abre el menú de rutas comerciales activas. |
| `/tr transport` | `primexis.traderoutes.transport` | Gestiona, invoca, recupera y mejora transportes. |
| `/tr profession` | `primexis.traderoutes.profession` | Abre el selector de profesión y progreso. |
| `/tr stats` | Ninguno | Consulta estadísticas personales y top ganancias. |
| `/tr guide` | `primexis.traderoutes.use` | Alterna partículas y brújula de guía hacia destino. |
| `/tr market` | `primexis.traderoutes.use` | Abre la bolsa comercial de cotizaciones. |
| `/tr event` | `primexis.traderoutes.use` | Muestra estado del evento activo y podio. |
| `/tr contracts` | `primexis.traderoutes.contracts` | Abre contratos o gestiona `create` y `cancel`. |
| `/tr company` | `primexis.traderoutes.company` | Abre la GUI de empresas y gestiona socios o tesorería. |

## Comandos administrativos (`/tr admin`)

Requieren el permiso `primexis.traderoutes.admin` (por defecto `op`).

```text
/tr admin reload
/tr admin debug
/tr admin stats
/tr admin city <list|create|setspawn|setblackmarket|delete> ...
/tr admin route <list|create|setrisk|delete> ...
/tr admin npc create <trader|blackmarket> <ciudad>
/tr admin cargo give <jugador> <cargo> <cantidad> [origen] [destino]
/tr admin event <start|stop|status|mode> ...
/tr admin market <tick|set> ...
```

## Permisos definidos

| Permiso | Default | Uso |
| --- | --- | --- |
| `primexis.traderoutes.use` | `true` | Acceso al menú principal y consultas básicas. |
| `primexis.traderoutes.trade` | `true` | Comprar, transportar y entregar mercancías. |
| `primexis.traderoutes.transport` | `true` | Invocar, guardar y mejorar monturas comerciales. |
| `primexis.traderoutes.profession` | `true` | Elegir y consultar profesión. |
| `primexis.traderoutes.contracts` | `true` | Crear y aceptar contratos de escolta. |
| `primexis.traderoutes.company` | `true` | Fundar y administrar empresas comerciales. |
| `primexis.traderoutes.stats` | `true` | Consultar rankings globales. |
| `primexis.traderoutes.bypass.security` | `op` | Omite bloqueos de teletransporte y cambio de mundo con carga. |
| `primexis.traderoutes.admin` | `op` | Control total de ciudades, rutas, NPCs, mercado y eventos. |

## Placeholders de PlaceholderAPI

| Placeholder | Valor devuelto |
| --- | --- |
| `%traderoutes_profession%` | Profesión actual (`TRADER`, `HUNTER`, `THIEF`). |
| `%traderoutes_level%` | Nivel de profesión entre `1` y `5`. |
| `%traderoutes_rank%` | Título localizado del rango actual. |
| `%traderoutes_xp%` | Experiencia acumulada. |
| `%traderoutes_deliveries%` | Entregas completadas con éxito. |
| `%traderoutes_profit%` | Beneficio total acumulado. |
| `%traderoutes_distance%` | Distancia acumulada en bloques. |
| `%traderoutes_top_profit_name_<n>%` | Jugador en la posición `n` del ranking. |
| `%traderoutes_top_profit_value_<n>%` | Ganancia acumulada de la posición `n`. |
| `%traderoutes_event_active%` | `true` o `false` según evento comercial activo. |
| `%traderoutes_event_name%` | Nombre o tema del evento en curso. |
| `%traderoutes_event_time_left%` | Tiempo restante formateado. |
| `%traderoutes_event_multiplier%` | Multiplicador efectivo actual. |
| `%traderoutes_company%` | Nombre de la empresa del jugador. |
| `%traderoutes_company_tag%` | Etiqueta corta de la empresa. |
| `%traderoutes_company_level%` | Nivel actual de la empresa. |
| `%traderoutes_company_treasury%` | Saldo de tesorería disponible. |
