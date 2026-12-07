---
title: "YAML Configuration & Discord"
description: "Guide to config.yml, jobs.yml contracts, anti exploit toggles, and automated Discord webhooks in discord.yml."
plugin: "enterprisecore"
section: "Users & Admins"
order: 4
updatedAt: "2026-12-06"
---

All economy thresholds, anti exploit rules, localization, and Discord notifications are managed from `/plugins/EnterpriseCore/`.

## Core Configuration (`config.yml`)

```yaml
general:
  language: EN
  currency-symbol: "$"
  debug: false

company:
  creation-cost: 50000.0
  min-name-length: 3
  max-name-length: 24
  max-workers: 12
  default-worker-percent: 30
  min-worker-percent: 10
  max-worker-percent: 90
  max-active-jobs-per-player: 2

server-company:
  enabled: true
  id: "server_central"
  name: "Central Corporation"
  worker-percent: 40

taxes:
  enabled: true
  weekly-percent: 5.0
  interval-hours: 168
  check-interval-seconds: 300
  suspend-on-debt: true

anti-exploit:
  block-placed-blocks: true
  reject-silk-touch: true
  require-mature-crops: true
  block-spawner-mobs: true
```

## Discord Webhook Alerts (`discord.yml`)

Embeds automatically follow `general.language` (`EN` or `ES`). You can use one global webhook URL or assign per event overrides under `webhooks:`:

| Event | Trigger |
| :--- | :--- |
| `company-created` | Triggered when a player founds a new private company. |
| `worker-hired` | Triggered when a worker joins a private company (optional for Central Corp). |
| `tax-payment-monthly-update` | Sent when tax is paid, reporting 30 day cumulative taxes paid. |
| `monthly-tax-summary` | Periodic summary posted every `30` days across all companies. |
| `top-company-spotlight` | Scheduled every `24` hours featuring Top #1 and Top 5 leaderboard. |
| `top-company-overtake` | Instant Discord alert (and optional chat broadcast) when a company overtakes #1. |

```yaml
enabled: true
webhook-url: "https://discord.com/api/webhooks/ID/TOKEN"
bot-name: "EnterpriseCore"
footer-text: "EnterpriseCore • Business Network"

schedules:
  check-interval-seconds: 900
  monthly-tax-interval-days: 30
  top-spotlight-interval-hours: 24
  overtake-min-revenue: 1.0
  overtake-cooldown-seconds: 60
```
