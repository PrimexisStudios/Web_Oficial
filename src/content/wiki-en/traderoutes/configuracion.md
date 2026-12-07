---
title: "YAML Configuration & Discord"
description: "Configure events.yml randomized city orders, scheduler settings, and Discord Webhook alerts in discord.yml."
plugin: "traderoutes"
section: "Users & Admins"
order: 5
updatedAt: "2026-12-06"
---

All configuration files live under `/plugins/PrimexisTradeRoutes/` and reload cleanly with `/tr reload`.

## Events & Randomized City Orders (`events.yml`)

```yaml
event-mode:
  event-only-mode: true
  cancel-unfinished-on-end: true
  default-name: "La Gran Caravana"
  default-duration-minutes: 30
  default-reward-multiplier: 1.50
  orders-per-city: 3 # 5 cities x 3 = 15 random active orders per event
  podium-prizes:
    first: 1000.0
    second: 500.0
    third: 250.0

scheduler:
  enabled: false
  interval-minutes: 180
  min-players: 4
  rotate-themes: true
```

## Automated Discord Alerts (`discord.yml`)

Configure your Discord channel Webhook URL in `discord.yml` to broadcast live commercial milestones:

| Event Key | Discord Embed Trigger |
| :--- | :--- |
| `event-started` | Broadcasts event launch, duration, multiplier, and boosted cargo. |
| `event-ended` | Broadcasts Top 3 Podium results and distributed prizes. |
| `trade-delivered` | Highlights high value inter city deliveries (`min-delivery-reward`). |
| `cargo-stolen` | Alerts when a caravan is robbed on hazardous routes. |
| `blackmarket-sale` | Announces stolen loot fenced at a Black Market city. |
| `top-traders-spotlight` | Scheduled Top 5 Traders leaderboard report. |
| `market-snapshot` | Manual Market Exchange snapshot via `/tr admin discord market`. |

```yaml
enabled: true
webhook-url: "https://discord.com/api/webhooks/ID/TOKEN"
bot-name: "Primexis TradeRoutes"
footer-text: "Primexis TradeRoutes • Red Comercial"

schedules:
  check-interval-seconds: 900
  top-traders-interval-hours: 24
  min-delivery-reward: 0.0
```
