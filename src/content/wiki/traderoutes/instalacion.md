---
title: "Instalación y primer despliegue"
description: "Requisitos, instalación del archivo JAR, librerías automáticas y configuración inicial de ciudades, rutas y NPCs."
plugin: "traderoutes"
section: "Usuarios y Admins"
order: 2
updatedAt: "2026-12-06"
---

Desplegar **Primexis TradeRoutes** toma apenas unos minutos y no requiere dependencias obligatorias previas.

## Requisitos del servidor

- **Plataforma:** Minecraft `1.21+` (`Paper`, `Spigot` o `Purpur`) con **Java 21+**.
- **Librerías:** `HikariCP 6.2.1` y `SQLite JDBC 3.49.1.0` resueltas automáticamente por `plugin.yml`.
- **Opcionales:** `Vault` (si deseas economía compartida), `WorldGuard` (protección PvP en zonas seguras), `PlaceholderAPI`, `Citizens`, `DecentHolograms` y `EnterpriseCore`.

## Primeros pasos tras instalar

1. Copia `PrimexisTradeRoutes-1.0.0.jar` en `/plugins/` y reinicia el servidor.
2. Crea tus primeras ciudades comerciales y puntos de llegada:
   ```text
   /tr city create puerto_real Puerto Real
   /tr city setspawn puerto_real
   /tr city setblackmarket puerto_real false
   ```
3. Conecta ciudades definiendo una ruta y su nivel de riesgo (`SAFE`, `DISPUTED` o `HOSTILE`):
   ```text
   /tr route create ruta_norte puerto_real vallehierro DISPUTED
   ```
4. Coloca NPCs mercaderes o contrabandistas en tus ciudades con `/tr npc create`.
