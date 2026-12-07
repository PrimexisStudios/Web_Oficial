---
title: "Installation & First Setup"
description: "Requirements, JAR installation, automatic dependencies, and creating your first cities, routes, and merchant NPCs."
plugin: "traderoutes"
section: "Users & Admins"
order: 2
updatedAt: "2026-12-06"
---

Deploying **Primexis TradeRoutes** takes only a few commands with no mandatory external plugin dependencies.

## Server Requirements

- **Platform:** Minecraft `1.21+` (`Paper`, `Spigot`, or `Purpur`) running **Java 21+**.
- **Libraries:** `HikariCP 6.2.1` and `SQLite JDBC 3.49.1.0` are loaded automatically via `plugin.yml`.
- **Optional Hooks:** `Vault`, `WorldGuard`, `PlaceholderAPI`, `Citizens`, `DecentHolograms`, and `EnterpriseCore`.

## Quick Setup Steps

1. Drop `PrimexisTradeRoutes-1.0.0.jar` into `/plugins/` and restart your server.
2. Create trade cities and set spawn points:
   ```text
   /tr city create royal_port Royal Port
   /tr city setspawn royal_port
   /tr city setblackmarket royal_port false
   ```
3. Link cities with a trade route and hazard tier (`SAFE`, `DISPUTED`, or `HOSTILE`):
   ```text
   /tr route create north_road royal_port iron_valley DISPUTED
   ```
4. Place merchant or black market NPCs with `/tr npc create`.
