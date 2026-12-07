---
title: "Configuración YAML y Discord"
description: "Configuración de events.yml con encargos rotativos por ciudad y alertas en Discord mediante discord.yml."
plugin: "traderoutes"
section: "Usuarios y Admins"
order: 5
updatedAt: "2026-12-06"
---

Todos los archivos de configuración se generan en `/plugins/PrimexisTradeRoutes/` y pueden recargarse sin reiniciar usando `/tr reload`.

## Eventos y encargos rotativos (`events.yml`)

```yaml
event-mode:
  event-only-mode: true
  cancel-unfinished-on-end: true
  default-name: "La Gran Caravana"
  default-duration-minutes: 30
  default-reward-multiplier: 1.50
  orders-per-city: 3 # 5 ciudades x 3 = 15 encargos activos aleatorios por evento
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

## Notificaciones automáticas en Discord (`discord.yml`)

Conecta tu canal pegando la URL del Webhook en `discord.yml`. Permite anunciar eventos, podios Top 3, entregas valiosas, robos PvP y snapshots de la Bolsa Comercial:

| Evento en `discord.yml` | Alerta enviada |
| :--- | :--- |
| `event-started` | Anuncio de inicio del evento con duración y bonus activo. |
| `event-ended` | Cierre del evento con Podio Top 3 y recompensas. |
| `trade-delivered` | Entregas destacadas filtrables por `min-delivery-reward`. |
| `cargo-stolen` | Alertas de robos de caravanas en rutas peligrosas. |
| `blackmarket-sale` | Venta de cargamentos robados en el Mercado Negro. |
| `top-traders-spotlight` | Spotlight periódico del Top 5 comerciantes. |
| `market-snapshot` | Snapshot manual de la Bolsa Comercial con `/tr admin discord market`. |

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
