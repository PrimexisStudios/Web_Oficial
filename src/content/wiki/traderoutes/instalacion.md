---
title: Instalación y primer despliegue
description: Requisitos, instalación del archivo JAR en Paper, librerías automáticas y configuración inicial de ciudades y NPCs.
plugin: traderoutes
section: Primeros pasos
order: 2
updatedAt: 2026-12-01
---

Desplegar **Primexis TradeRoutes** toma menos de cinco minutos. Paper descarga las dependencias de base de datos declaradas en `plugin.yml` de forma automática en el primer arranque.

## Requisitos previos

- Servidor **Paper 1.21.4+** o fork compatible con Paper API `1.21`.
- **Java 21** o superior.
- Acceso al directorio `plugins/` y consola del servidor.
- **Opcional recomendado:** Vault con un proveedor económico (como EssentialsX o ExcellentEconomy), PlaceholderAPI, WorldGuard y Citizens.

## Instalación paso a paso

1. Coloca `PrimexisTradeRoutes-1.0.0.jar` dentro de la carpeta `plugins/`.
2. Reinicia el servidor para generar los 16 archivos YAML de configuración y la base de datos SQLite.
3. Verifica en consola que Paper cargue `HikariCP 6.2.1` y `sqlite-jdbc 3.49.1.0`, y que el plugin registre tu economía Vault o el respaldo `InternalEconomyProvider`.

```text
[PrimexisTradeRoutes] Loaded 2 commercial cities.
[PrimexisTradeRoutes] Hooked into Vault economy provider
[PrimexisTradeRoutes] Hooked into WorldGuard safe-zone PvP flag protection.
```

## Configuración inicial en el juego

Después del primer arranque puedes usar las ciudades de ejemplo precargadas o definir las tuyas desde el juego ubicándote en cada plaza comercial:

```text
/tr admin city create central Ciudad Central
/tr admin city create puerto Puerto Imperial
/tr admin route create ruta_central_puerto central puerto DISPUTED
/tr admin npc create trader central
/tr admin npc create blackmarket puerto
```

> **Advertencia de seguridad:** el primer arranque genera una clave única en `security.hmac-secret` dentro de `config.yml`. Respalda ese archivo antes de sobrescribir configuraciones en producción; si cambias el secreto mientras existen cajas activas en inventarios, las cajas anteriores fallarán la firma criptográfica.

## Compilación desde código fuente

Si compilas desde el repositorio en Java 21 con Gradle:

```bash
gradle clean test build --no-daemon
```

El artefacto listo para producción se genera en `build/libs/PrimexisTradeRoutes-1.0.0.jar`.
