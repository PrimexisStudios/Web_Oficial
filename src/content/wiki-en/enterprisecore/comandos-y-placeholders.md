---
title: "Commands, Permissions & Placeholders"
description: "Complete /ec player and admin command reference, permission nodes, and PlaceholderAPI variables."
plugin: "enterprisecore"
section: "Users & Admins"
order: 3
updatedAt: "2026-12-06"
---

The primary command is `/ec`, aliased to `/company`, `/companies`, `/empresa`, `/empresas`, and `/enterprisecore`.

## Player Commands

| Command | Spanish Alias | Description | Permission |
| :--- | :--- | :--- | :--- |
| `/ec` | `/empresa` | Opens the main Company Hub GUI. | `enterprisecore.use` |
| `/ec create <name>` | `/ec crear <nombre>` | Starts the two step founding wizard. | `enterprisecore.create` |
| `/ec jobs` | `/ec trabajos` | Opens the company job board directly. | `enterprisecore.use` |
| `/ec invite <player>` | `/ec invitar <jugador>` | Sends an invite to an online player. | `enterprisecore.use` |
| `/ec accept` | `/ec aceptar` / `join` | Opens pending invites or joins a company. | `enterprisecore.use` |
| `/ec leave` | `/ec salir` | Leaves your current company. | `enterprisecore.use` |
| `/ec tax` | `/ec impuestos` | Opens treasury and weekly tax settlement. | `enterprisecore.use` |
| `/ec top` | `/ec top` | Opens the Top Companies GUI leaderboard. | `enterprisecore.use` |
| `/ec help` | `/ec ayuda` | Displays available commands in chat. | `enterprisecore.use` |

## Administrative Commands (`enterprisecore.admin`)

| Command | Action |
| :--- | :--- |
| `/ec admin reload` | Reloads `config.yml`, `jobs.yml`, `discord.yml`, and language files cleanly. |
| `/ec admin taxrun` | Forces an immediate weekly tax collection cycle. |
| `/ec admin info <company>` | Prints treasury balance, tax debt, and suspension state in chat. |
| `/ec admin forgive <company>` | Clears unpaid tax debt and lifts company suspension. |
| `/ec admin discord test` | Sends a test embed to the configured Discord Webhook. |
| `/ec admin discord top` | Publishes the live #1 & Top 5 spotlight to Discord. |
| `/ec admin discord monthlytax` | Publishes the 30 day cumulative tax report to Discord. |

## PlaceholderAPI Variables

| Placeholder | Output |
| :--- | :--- |
| `%enterprisecore_company_name%` | Player's current company name. |
| `%enterprisecore_company_category%` | Sector (`MINING`, `LUMBER`, `FARMING`, `FISHING`, `HUNTING`, `ALL`). |
| `%enterprisecore_worker_percent%` | Assigned worker share percentage (e.g. `40`). |
| `%enterprisecore_owner_percent%` | Retained corporate share (`100 - worker_percent`). |
| `%enterprisecore_treasury%` | Formatted corporate treasury balance. |
| `%enterprisecore_tax_debt%` | Formatted unpaid tax debt. |
| `%enterprisecore_company_value%` | Calculated total company valuation. |
