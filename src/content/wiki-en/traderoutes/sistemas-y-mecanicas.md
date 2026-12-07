---
title: "Trading Systems & Mechanics"
description: "Randomized rotating event orders, upgradable transports, particle navigation, Market Exchange, escorts, and Black Market fencing."
plugin: "traderoutes"
section: "Users & Admins"
order: 3
updatedAt: "2026-12-06"
---

Every system in **Primexis TradeRoutes** balances reward multipliers against distance, travel time, and route hazard.

## Rotating Event Orders (`orders-per-city`)

- When a commercial event starts, each city randomly selects **3 out of 5** possible trade orders (`orders-per-city: 3`), keeping **15 active orders** across 5 cities to avoid clutter and keep routes dynamic. Setting `0` displays all orders.
- With `event-only-mode: true`, trading opens exclusively during timed events (`La Gran Caravana`, `1.50x` multiplier, Top 3 podium prizes, and automatic cleanup at event end).
- Servers can grant extra hand order slots via `primexis.traderoutes.orders.limit.<N>`.

## Physical Transports (`/tr transport`)

| Type | Base Capacity | Unlock Requirement | Level |
| :--- | :--- | :--- | :--- |
| `DONKEY` | 5 crates | Free | Level 1 |
| `LLAMA_CARAVAN` | 15 crates | 500.0 | Level 2 |
| `TRADE_CART` | 30 crates | 2000.0 | Level 3 |
| `MERCHANT_SHIP` | 100 crates | 5000.0 | Level 4 (water) |

Use `/tr transport` to upgrade **Speed**, **Capacity**, and **Armor** persisted in SQLite.

## Route Hazards, Market & Security

- **Visual Guidance & Risk:** purchasing cargo enables `RouteGuideService` particle navigation and ActionBar compass distance while routes calculate ambush probabilities based on `DistanceTier` and `RiskLevel`. WorldGuard `pvp = deny` zones cancel robberies and ambushes automatically.
- **Anti-Teleport Protection:** prevents teleportation and cross world jumps while carrying physical crates (bypassable only with `primexis.traderoutes.bypass.security`).
- **Dynamic Market (`/tr market`):** fluctuates cargo price multipliers on a schedule.
- **Escort Escrow (`/tr contracts`) & Black Market (`/tr intel`):** protects escort payouts in escrow and lets thieves fence stolen crates at Black Market cities.
