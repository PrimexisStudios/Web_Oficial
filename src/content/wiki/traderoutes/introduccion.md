---
title: Introducción a Primexis TradeRoutes
description: Visión general, profesiones, pilares de diseño y alcance técnico de Primexis TradeRoutes para Paper 1.21.4 o superior.
plugin: traderoutes
section: Primeros pasos
order: 1
updatedAt: 2026-12-01
---

**Primexis TradeRoutes** es un sistema comercial modular para **Minecraft Java Edition (Paper 1.21.4+)** creado por **Primexis Studios**. Convierte el intercambio entre ciudades en expediciones físicas donde los jugadores eligen profesiones, arman caravanas, negocian en la bolsa comercial, contratan escoltas o interceptan envíos rivales.

## Qué resuelve dentro del servidor

En economías tradicionales, el jugador abre un menú estático y vende sin riesgo. **TradeRoutes** introduce distancia real entre ciudades, riesgo por ruta, límite físico de carga y precios dinámicos para que el mapa del servidor vuelva a tener tráfico e interacción orgánica.

- **Sin mods obligatorios:** funciona con clientes vanilla usando menús GUI, partículas, ActionBar, BossBars y hologramas nativos `TextDisplay`.
- **Economía compatible y segura:** se integra con Vault o activa un respaldo interno sobre SQLite con llaves de idempotencia.
- **Modo evento o permanente:** puede funcionar continuamente en survival o activarse solo durante eventos temporales con podio Top 3.

## Tres profesiones conectadas

| Profesión | Rol principal | Fuente de progreso |
| --- | --- | --- |
| `TRADER` | Comprar cajas comerciales, movilizar caravanas y entregar en destino. | Distancia recorrida, valor de carga, demanda y eventos activos. |
| `HUNTER` | Aceptar contratos de escolta, proteger convoyes y repeler emboscadas. | Anticipos en garantía, bonificaciones de entrega y bajas defendidas. |
| `THIEF` | Interceptar convoyes fuera de zonas seguras y revender en mercado negro. | Venta clandestina al multiplicador negro configurado en `config.yml`. |

## Estado de desarrollo completado

El plugin incluye cuatro fases integradas y verificadas con **23 pruebas automatizadas en JUnit 5**:

1. **Fase 1:** ciudades, rutas por distancia real, mercancías con firma HMAC, transportes físicos, guía visual por partículas y bolsa comercial.
2. **Fase 2:** contratos de escolta con depósito en garantía, robos PvP con controles anti abuso y mercado negro.
3. **Fase 3:** empresas comerciales con rangos, tesorería atómica, impuestos internos y reparto de dividendos.
4. **Fase 4:** tienda GUI de mejoras de transporte, eventos temáticos rotativos con programador automático, protección PvP WorldGuard, hologramas `TextDisplay` y webhook hacia Discord.
