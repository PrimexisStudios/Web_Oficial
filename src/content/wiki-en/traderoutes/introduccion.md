---
title: "Introduction to Primexis TradeRoutes"
description: "Physical MMORPG caravan economy: cities, hazardous routes, professions, randomized event orders, and live market prices."
plugin: "traderoutes"
section: "Users & Admins"
order: 1
updatedAt: "2026-12-06"
---

![Primexis TradeRoutes physical trade loop](/images/wiki/traderoutes-loop-en.svg)

**Primexis TradeRoutes** turns server trading into physical expeditions between cities: players purchase physical cargo crates, deploy upgradable mounts or wagons, navigate risky roads or sea routes, and fend off bandits and PvP thieves to reach their destination.

## Professions (`/tr profession`)

| Role | Core Gameplay |
| :--- | :--- |
| **Trader (`TRADER`)** | Monitors `/tr market` multipliers, buys physical crates from city NPCs, and follows `/tr guide` particles to deliver cargo safely. |
| **Escort (`HUNTER`)** | Accepts escort contracts from `/tr contracts` earning an upfront escrow retainer plus a delivery completion bonus. |
| **Thief (`THIEF`)** | Intercepts active caravans on disputed or hostile routes using `/tr intel` and fences stolen cargo at Black Market cities. |

## Server Compatibility & Integrations

- Supports **Minecraft 1.21+** (`Paper`, `Spigot`, or `Purpur`) running **Java 21+**.
- Optionally hooks into `Vault`, `PlaceholderAPI`, `WorldGuard`, `Citizens` / `FancyNpcs`, `DecentHolograms`, and **EnterpriseCore** (specialty delivery multipliers, treasury & ranking revenue cuts, corporate-funded escort contracts, unified placeholders, Discord company embeds, and `/tr` ↔ `/ec` menu bridging).
