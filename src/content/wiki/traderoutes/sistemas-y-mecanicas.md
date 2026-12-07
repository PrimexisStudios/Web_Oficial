---
title: "Sistemas y mecánicas comerciales"
description: "Encargos rotativos por evento, transportes mejorables, guía visual, bolsa comercial, escoltas y mercado negro."
plugin: "traderoutes"
section: "Usuarios y Admins"
order: 3
updatedAt: "2026-12-06"
---

Cada mecánica de **Primexis TradeRoutes** equilibra ganancia, tiempo de viaje y peligro real dentro del mundo.

## Encargos rotativos por evento (`orders-per-city`)

- Cuando inicia un evento comercial, cada ciudad selecciona aleatoriamente **3 de los 5** cargamentos posibles (`orders-per-city: 3`), manteniendo **15 encargos activos** con 5 ciudades para evitar saturación y fomentar rutas variadas. Configurar `0` muestra todo el catálogo.
- Con `event-only-mode: true`, las entregas se restringen a ventanas de evento (`La Gran Caravana`, multiplicador `1.50x`, premios Top 3 y limpieza automática de cargas al concluir).
- Los jugadores con permiso dinámico `primexis.traderoutes.orders.limit.<N>` pueden transportar más encargos simultáneos en mano.

## Transportes físicos y mejoras (`/tr transport`)

| Tipo | Capacidad base | Desbloqueo | Nivel requerido |
| :--- | :--- | :--- | :--- |
| `DONKEY` | 5 cajas | 0.0 | Nivel 1 |
| `LLAMA_CARAVAN` | 15 cajas | 500.0 | Nivel 2 |
| `TRADE_CART` | 30 cajas | 2000.0 | Nivel 3 |
| `MERCHANT_SHIP` | 100 cajas | 5000.0 | Nivel 4 (agua) |

Desde `/tr transport` puedes mejorar progresivamente **Velocidad**, **Capacidad** y **Blindaje** de tus monturas y caravanas persistidas en SQLite.

## Bolsa, escoltas y seguridad en ruta

- **Guía y riesgo:** al comprar mercancía, el trazado visual guía al jugador hacia el destino mientras la ruta activa posibles emboscadas según su `RiskLevel` (`SAFE`, `DISPUTED`, `HOSTILE`). En zonas protegidas de `WorldGuard`, los robos y emboscadas se cancelan automáticamente.
- **Anti teletransporte:** mientras llevas mercancía física, se bloquean teletransportes y saltos entre mundos (omisible solo con `primexis.traderoutes.bypass.security`).
- **Bolsa Comercial (`/tr market`):** ajusta en vivo los multiplicadores por demanda.
- **Escolta en escrow (`/tr contracts`) y Mercado Negro (`/tr intel`):** los comerciantes aseguran recompensas para sus escoltas y los ladrones pueden revender carga robada en ciudades de mercado negro.
