---
title: "Introduction & Installation"
description: "Overview of EnterpriseCore, economic loop, Central Corporation, anti exploit protection, and server installation."
plugin: "enterprisecore"
section: "Users & Admins"
order: 1
updatedAt: "2026-12-06"
---

![EnterpriseCore complete economic loop](/images/wiki/enterprisecore-flow-en.svg)

**EnterpriseCore** turns your Minecraft server economy into a living network of player owned companies, featuring a starter server corporation, category based job contracts, configurable payout splits, weekly taxes, and automated Discord notifications.

## Core Pillars

- **Central Server Corporation (`Central Corporation`):** newcomers can start earning immediately without startup capital by completing contracts across all 5 categories (`ALL`) at a `40%` worker payout split.
- **Specialized Private Companies:** once players accumulate capital (`creation-cost: 50000.0`), founders can launch their own company in `MINING`, `LUMBER`, `FARMING`, `FISHING`, or `HUNTING`.
- **Built-in Anti-Exploit Protection:** ignores player placed blocks (`block-placed-blocks`), rejects Silk Touch ore mining (`reject-silk-touch`), enforces 100% crop maturity (`require-mature-crops`), and filters spawner mobs (`block-spawner-mobs`).
- **Full Primexis TradeRoutes Synergy:** when both plugins run together, they activate bidirectional synergy automatically: specialty route bonuses on matching cargo (`+12%`, plus `+5%` for the `#1` company), real treasury & ranking revenue from caravan deliveries, corporate-funded escort contracts (`/tr contracts` / corporate button), Discord company mentions, cross-menu `/tr` ↔ `/ec` navigation, and bonus suspension on unpaid tax debt.

## Requirements & Quick Setup

| Requirement | Details |
| :--- | :--- |
| **Platform** | Minecraft `1.21+` (`Paper`, `Spigot`, or `Purpur`) |
| **Runtime** | **Java 21** or higher |
| **Database** | `SQLite` in WAL mode (`companies.db`) or `MySQL` via HikariCP `6.2.1` |
| **Optional** | `Vault`, `PlaceholderAPI`, and `PrimexisTradeRoutes` |

1. Place `EnterpriseCore-1.0.0.jar` inside your `/plugins/` directory.
2. Restart the server to generate `config.yml`, `jobs.yml`, `discord.yml`, `messages_es.yml`, and `messages_en.yml`.
3. Set `general.language: EN` (default) or `ES` in `config.yml`, then run `/ec admin reload`.
