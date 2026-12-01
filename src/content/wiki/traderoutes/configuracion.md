---
title: Configuración YAML
description: Inventario de los 16 archivos YAML de Primexis TradeRoutes, ajuste de eventos automáticos, Discord Webhook y recarga en caliente.
plugin: traderoutes
section: Referencia
order: 5
updatedAt: 2026-12-01
---

Todos los parámetros del plugin residen en `plugins/PrimexisTradeRoutes/` y admiten recarga en caliente con `/tr admin reload`, excepto el cambio de motor entre SQLite y MySQL que requiere reinicio completo.

## Inventario de archivos

| Archivo | Función principal |
| --- | --- |
| `config.yml` | Idioma (`es_ES` o `en_US`), debug, título principal GUI, radio de ciudades, secreto HMAC y reglas anti teletransporte. |
| `messages.yml` | Archivo raíz de mensajes base y prefijo. |
| `languages/es_ES.yml` | Todos los textos, menús, errores y notificaciones en español. |
| `languages/en_US.yml` | Traducción completa al inglés. |
| `cities.yml` | Coordenadas de ciudades, mundo, mercado negro opcional, oferta y multiplicadores de demanda. |
| `routes.yml` | Multiplicadores por riesgo (`SAFE`, `DISPUTED`, `HOSTILE`), partículas de guía y peligros en ruta. |
| `cargo.yml` | Catálogo de mercancías, material, rareza, peso, precio base y demanda por destino. |
| `transports.yml` | Capacidades base, costes y tiers máximos de `upgrades.speed`, `upgrades.capacity` y `upgrades.armor`. |
| `professions.yml` | Umbrales de XP, títulos de los 5 rangos y bonificaciones por nivel. |
| `economy.yml` | Proveedor (`VAULT` o `INTERNAL`), `RewardCalculator` y ciclo de volatilidad de la bolsa comercial. |
| `database.yml` | Selección `sqlite` o `mysql`, ruta de archivo local y pool HikariCP. |
| `contracts.yml` | Parámetros de depósito en garantía, rangos de escolta y compensación ante robos. |
| `events.yml` | Modo `event-only-mode`, duración, podio Top 3, `scheduler` automático y `discord-webhook`. |
| `companies.yml` | Coste de fundación, cupos, niveles, impuestos internos y dividendos. |
| `permissions.yml` | Referencia documental de nodos de permisos. |
| `integrations.yml` | Activación individual de Vault, PlaceholderAPI, WorldGuard, Citizens y hologramas `TextDisplay`. |

## Ejemplo para eventos automáticos y Discord (`events.yml`)

```yaml
event-mode:
  event-only-mode: false
  default-name: "La Gran Caravana"
  default-duration-minutes: 30
  default-reward-multiplier: 1.50
  podium-prizes:
    first: 1000.0
    second: 500.0
    third: 250.0

scheduler:
  enabled: true
  interval-minutes: 180
  min-players: 4
  rotate-themes: true

discord-webhook:
  enabled: true
  url: "https://discord.com/api/webhooks/tu_id/tu_token"
```

## Mejoras de transporte (`transports.yml`)

Cada categoría (`speed`, `capacity`, `armor`) define un `max-tier` y un `cost-per-tier` base. El coste de cada nivel escala mediante `calculateUpgradeCost(currentTier, costPerTier)` multiplicando el tier siguiente por el coste base configurado.
