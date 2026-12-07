---
title: "Comandos, permisos y Placeholders"
description: "Referencia completa de comandos /tr para jugadores y administradores, nodos de permisos y variables de PlaceholderAPI."
plugin: "traderoutes"
section: "Usuarios y Admins"
order: 4
updatedAt: "2026-12-06"
---

El comando base es `/traderoutes`, con aliases `/tr`, `/rutas` y `/comercio`.

## Comandos para jugadores

| Comando | Descripción | Permiso |
| :--- | :--- | :--- |
| `/tr` | Abre el menú principal comercial. | `primexis.traderoutes.use` |
| `/tr profile` | Consulta tu profesión, nivel, rango, XP y ganancias. | `primexis.traderoutes.use` |
| `/tr orders` *(o `encargos`, `cancel`, `cancelar`)* | Revisa tus encargos físicos activos o cancela alguno. | `primexis.traderoutes.trade` |
| `/tr routes` | Lista rutas activas, riesgo y multiplicadores. | `primexis.traderoutes.use` |
| `/tr transport` | Gestor de transportes y mejoras. | `primexis.traderoutes.transport` |
| `/tr profession` | Selecciona `TRADER`, `HUNTER` o `THIEF`. | `primexis.traderoutes.profession` |
| `/tr guide` *(o `guia`, `ruta`)* | Activa/alterna la guía visual hacia tu ciudad destino. | `primexis.traderoutes.use` |
| `/tr market` *(o `bolsa`)* | Abre la Bolsa Comercial con multiplicadores en vivo. | `primexis.traderoutes.use` |
| `/tr event` *(o `evento`)* | Consulta el evento comercial activo y tiempo restante. | `primexis.traderoutes.use` |
| `/tr contracts` *(o `contratos`)* | Abre el tablón de contratos de escolta. | `primexis.traderoutes.contracts` |
| `/tr intel` *(o `pistas`, `ladron`, `thief`, `radar`)* | Radar e inteligencia para incursiones de ladrones. | `primexis.traderoutes.use` |
| `/tr company` *(o `empresa`)* | Abre empresas o enlaza directamente con **EnterpriseCore**. | `primexis.traderoutes.company` |
| `/tr stats` | Ranking Top Traders y métricas del servidor. | `primexis.traderoutes.stats` |

## Comandos administrativos (`primexis.traderoutes.admin`)

| Comando | Función | Subpermiso |
| :--- | :--- | :--- |
| `/tr city <create\|delete\|setspawn\|setblackmarket\|list>` | Administra ciudades y mercados negros. | `.admin.city` |
| `/tr route <create\|delete\|setrisk\|list>` | Crea y edita rutas comerciales y su riesgo. | `.admin.route` |
| `/tr npc <create\|move\|remove\|list>` | Gestiona NPCs mercaderes y contrabandistas. | `.admin.npc` |
| `/tr cargo give <jugador> <id> [cantidad]` | Entrega cargamentos de prueba o premio. | `.admin.cargo` |
| `/tr market <tick\|set>` | Fuerza ciclo de bolsa o fija un multiplicador. | `.admin` |
| `/tr event <start\|stop\|status\|mode>` | Inicia/detiene eventos o alterna `event-only-mode`. | `.admin.event` |
| `/tr discord <test\|top\|market>` | Envía embed de prueba, Top Traders o Bolsa a Discord. | `.admin` |
| `/tr reload` / `/tr debug` / `/tr stats` | Recarga configs, activa debug o inspecciona stats. | `.admin.reload` / `.debug` / `.stats` |

## Placeholders de PlaceholderAPI

| Categoría | Placeholders disponibles |
| :--- | :--- |
| **Evento** | `%traderoutes_event_active%`, `%traderoutes_event_name%`, `%traderoutes_event_time_left%`, `%traderoutes_event_multiplier%` |
| **Bolsa** | `%traderoutes_market_top%`, `%traderoutes_market_<cargoId>%` |
| **Jugador** | `%traderoutes_profession%`, `%traderoutes_level%`, `%traderoutes_rank%`, `%traderoutes_xp%`, `%traderoutes_deliveries%`, `%traderoutes_profit%`, `%traderoutes_distance%` |
| **Empresas y Top** | `%traderoutes_company%`, `%traderoutes_company_tag%`, `%traderoutes_company_level%`, `%traderoutes_company_treasury%`, `%traderoutes_top_company_name_<N>%`, `%traderoutes_top_company_revenue_<N>%`, `%traderoutes_top_profit_name_<N>%`, `%traderoutes_top_profit_value_<N>%` |
