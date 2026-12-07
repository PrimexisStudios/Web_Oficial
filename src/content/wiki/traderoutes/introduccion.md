---
title: "Introducción a Primexis TradeRoutes"
description: "Economía física por caravanas: ciudades, rutas con riesgo PvP, profesiones, encargos rotativos y bolsa dinámica."
plugin: "traderoutes"
section: "Usuarios y Admins"
order: 1
updatedAt: "2026-12-06"
---

![Ciclo comercial físico de Primexis TradeRoutes](/images/wiki/traderoutes-loop.svg)

**Primexis TradeRoutes** transforma el comercio de tu servidor en expediciones físicas entre ciudades: los jugadores compran mercancía real, eligen un transporte mejorable, recorren rutas terrestres o marítimas y sortean emboscadas o robos PvP hasta entregar su carga.

## Profesiones disponibles (`/tr profession`)

| Rol | Mecánica principal |
| :--- | :--- |
| **Comerciante (`TRADER`)** | Revisa cotizaciones en `/tr market`, adquiere lotes en NPCs mercaderes y sigue `/tr guide` hasta la ciudad destino evitando robos. |
| **Escolta (`HUNTER`)** | Acepta contratos publicados en `/tr contracts`. Recibe un pago inicial asegurado en escrow más un bono al completarse la entrega. |
| **Ladrón (`THIEF`)** | Intercepta caravanas en rutas disputadas/hostiles, rastrea rutas desde `/tr intel` y vende el botín robado en ciudades con Mercado Negro. |

## Integración con el ecosistema Primexis

- **Compatible con Minecraft 1.21+** (`Paper`, `Spigot` o `Purpur`) en **Java 21+**.
- Se integra de forma opcional con `Vault`, `PlaceholderAPI`, `WorldGuard`, `Citizens` / `FancyNpcs`, `DecentHolograms` y **EnterpriseCore** (bonos de ruta por especialidad, aportes a tesorería/ranking, escoltas pagadas desde tesorería empresarial, placeholders unificados, mención de empresa en Discord y navegación directa `/tr` ↔ `/ec`).
