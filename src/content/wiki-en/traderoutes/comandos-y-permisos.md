---
title: "Commands, Permissions & Placeholders"
description: "Complete /tr player and admin command reference, permission nodes, and PlaceholderAPI placeholders."
plugin: "traderoutes"
section: "Users & Admins"
order: 4
updatedAt: "2026-12-06"
---

The root command is `/traderoutes`, aliased to `/tr`, `/rutas`, and `/comercio`.

## Player Commands

| Command | Description | Permission |
| :--- | :--- | :--- |
| `/tr` | Opens the main TradeRoutes menu. | `primexis.traderoutes.use` |
| `/tr profile` | Shows profession, level, rank, XP, and metrics. | `primexis.traderoutes.use` |
| `/tr orders` *(or `encargos`, `cancel`)* | View or cancel active physical orders. | `primexis.traderoutes.trade` |
| `/tr routes` | Lists trade routes, risk tiers, and multipliers. | `primexis.traderoutes.use` |
| `/tr transport` | Summon and upgrade physical transports. | `primexis.traderoutes.transport` |
| `/tr profession` | Switch or view profession (`TRADER`, `HUNTER`, `THIEF`). | `primexis.traderoutes.profession` |
| `/tr guide` *(or `guia`, `ruta`)* | Toggle visual route guidance toward destination. | `primexis.traderoutes.use` |
| `/tr market` *(or `bolsa`)* | Opens the live Market Exchange GUI. | `primexis.traderoutes.use` |
| `/tr event` *(or `evento`)* | Inspect active commercial event status. | `primexis.traderoutes.use` |
| `/tr contracts` *(or `contratos`)* | Opens the escort contract board. | `primexis.traderoutes.contracts` |
| `/tr intel` *(or `thief`, `radar`)* | Opens thief raid intelligence radar. | `primexis.traderoutes.use` |
| `/tr company` *(or `empresa`)* | Opens trading companies or **EnterpriseCore** hub. | `primexis.traderoutes.company` |
| `/tr stats` | Top Traders leaderboard and global metrics. | `primexis.traderoutes.stats` |

## Administrative Commands (`primexis.traderoutes.admin`)

| Command | Action | Child Permission |
| :--- | :--- | :--- |
| `/tr city <create\|delete\|setspawn\|setblackmarket\|list>` | Manage trade cities and Black Markets. | `.admin.city` |
| `/tr route <create\|delete\|setrisk\|list>` | Create routes and configure hazard levels. | `.admin.route` |
| `/tr npc <create\|move\|remove\|list>` | Spawn and manage merchant/smuggler NPCs. | `.admin.npc` |
| `/tr cargo give <player> <id> [amount]` | Grant cargo crates manually. | `.admin.cargo` |
| `/tr market <tick\|set>` | Trigger market cycle or override a multiplier. | `.admin` |
| `/tr event <start\|stop\|status\|mode>` | Start/stop events or toggle `event-only-mode`. | `.admin.event` |
| `/tr discord <test\|top\|market>` | Post test, Top Traders, or Market Exchange snapshot to Discord. | `.admin` |
| `/tr reload` / `/tr debug` / `/tr stats` | Reload YAML configs, toggle debug, inspect stats. | `.admin.reload` / `.debug` / `.stats` |

## PlaceholderAPI Variables

| Group | Placeholders |
| :--- | :--- |
| **Event** | `%traderoutes_event_active%`, `%traderoutes_event_name%`, `%traderoutes_event_time_left%`, `%traderoutes_event_multiplier%` |
| **Market** | `%traderoutes_market_top%`, `%traderoutes_market_<cargoId>%` |
| **Player** | `%traderoutes_profession%`, `%traderoutes_level%`, `%traderoutes_rank%`, `%traderoutes_xp%`, `%traderoutes_deliveries%`, `%traderoutes_profit%`, `%traderoutes_distance%` |
| **Companies & Top** | `%traderoutes_company%`, `%traderoutes_company_tag%`, `%traderoutes_company_level%`, `%traderoutes_company_treasury%`, `%traderoutes_top_company_name_<N>%`, `%traderoutes_top_company_revenue_<N>%`, `%traderoutes_top_profit_name_<N>%`, `%traderoutes_top_profit_value_<N>%` |
