---
title: "Configuración YAML y Discord"
description: "Ajustes de config.yml, catálogo jobs.yml y alertas automáticas por Webhook en discord.yml."
plugin: "enterprisecore"
section: "Usuarios y Admins"
order: 4
updatedAt: "2026-12-06"
---

Todos los parámetros económicos, reglas anti exploit, idioma y notificaciones hacia Discord se controlan desde los archivos YAML ubicados en `/plugins/EnterpriseCore/`.

## Configuración principal (`config.yml`)

```yaml
general:
  language: ES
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

## Eventos de Discord (`discord.yml`)

Si `general.language` está en `ES`, todos los embeds se envían automáticamente en español. Puedes usar un webhook único o asignar un canal distinto por cada evento:

| Evento | Cuándo se envía |
| :--- | :--- |
| `company-created` | Al fundarse una empresa privada (dueño, categoría y capital). |
| `worker-hired` | Al contratarse o unirse un jugador (opcional en empresa central). |
| `tax-payment-monthly-update` | Al pagar impuestos, mostrando el total aportado en los últimos 30 días. |
| `monthly-tax-summary` | Resumen periódico cada `30` días con lo recaudado por empresa. |
| `top-company-spotlight` | Spotlight periódico cada `24` horas con el Top #1 y Top 5. |
| `top-company-overtake` | Alerta inmediata (en Discord y chat con `broadcast-overtake-ingame`) cuando una compañía se convierte en el **Negocio Definitivo (#1)**. |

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
