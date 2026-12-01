---
title: Sistemas y mecánicas comerciales
description: Transportes físicos mejorables, trazado de ruta, bolsa de valores, contratos de escolta, robos y eventos temáticos.
plugin: traderoutes
section: Jugabilidad
order: 3
updatedAt: 2026-12-01
---

Cada mecánica de **Primexis TradeRoutes** está pensada para equilibrar ganancia, tiempo de viaje y peligro real en el mundo.

## Transportes físicos y mejoras

Los envíos no dependen únicamente de un cofre virtual. El comerciante despliega entidades persistidas en SQLite que protegen y acompañan el envío:

| Tipo | Capacidad base | Desbloqueo | Nivel requerido |
| --- | --- | --- | --- |
| `DONKEY` | 5 cajas | 0.0 | Nivel 1 |
| `LLAMA_CARAVAN` | 15 cajas | 500.0 | Nivel 2 |
| `TRADE_CART` | 30 cajas | 2000.0 | Nivel 3 |
| `MERCHANT_SHIP` | 100 cajas | 5000.0 | Nivel 4 (agua) |

Desde `/tr transport`, los slots `22`, `23` y `24` permiten comprar mejoras progresivas de **Velocidad**, **Capacidad** y **Resistencia**, reflejadas inmediatamente en los atributos y el nameplate de la entidad viva.

## Guía visual, distancia y peligros

- Al comprar una caja se activa `RouteGuideService`, trazando partículas en dirección a la ciudad destino y mostrando distancia restante con flecha direccional en ActionBar.
- `DistanceTier` clasifica las rutas según su longitud en bloques (`SHORT`, `MEDIUM`, `LONG`, `EXTREME`). A mayor distancia crece la recompensa calculada por `RewardCalculator`, pero también la probabilidad de emboscadas de bandidos (`RouteHazardService`).
- Las rutas se dividen en `SAFE`, `DISPUTED` y `HOSTILE`. En zonas protegidas con `pvp = deny` de WorldGuard, `WorldGuardHook` cancela robos y emboscadas automáticamente.

## Bolsa comercial dinámica

`MarketExchangeService` ejecuta ciclos periódicos configurables que alteran los multiplicadores de cada mercancía (`gold_ore`, `iron_ingots`, `diamonds`, madera, carbón, etc.) dentro de límites controlados. Los jugadores consultan alzas y caídas en `/tr market`.

## Escoltas, robos y mercado negro

- **Contratos (`/tr contracts`):** un comerciante con envío activo deposita un anticipo y una recompensa final en garantía. Los cazadores aceptan la escolta desde la GUI o comando y cobran automáticamente al completarse la entrega o defender emboscadas.
- **Robos (`ThiefManager`):** en rutas no seguras, un ladrón puede interceptar carga ajena marcándola como robada para entregarla únicamente al NPC de mercado negro (`/tr admin npc create blackmarket <ciudad>`). Incluye bloqueo por misma IP y cooldown por víctima.

## Empresas y eventos temporales

- **Empresas (`/tr company`):** sociedades comerciales con rangos `OWNER`, `OFFICER` y `MEMBER`, tesorería compartida, impuesto configurable por entrega y reparto de dividendos.
- **Eventos (`TradeEventManager`):** operan con BossBar en vivo, temas rotativos (`GREAT_CARAVAN`, `GOLD_RUSH`, `SMUGGLER_NIGHT`), podio Top 3 y notificaciones automáticas hacia Discord.
