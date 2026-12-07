---
title: "Introducción e instalación"
description: "Visión general de EnterpriseCore, flujo económico, empresa central, protección anti exploit e instalación en tu servidor."
plugin: "enterprisecore"
section: "Usuarios y Admins"
order: 1
updatedAt: "2026-12-06"
---

![Flujo económico completo de EnterpriseCore](/images/wiki/enterprisecore-flow.svg)

**EnterpriseCore** convierte la economía de tu servidor de Minecraft en un ecosistema vivo de empresas administradas por jugadores, con una empresa central para principiantes, contratos productivos por rubro, reparto justo de ganancias, impuestos semanales y anuncios automáticos en Discord.

## Pilares principales

- **Empresa central del servidor (`Central Corporation`):** los jugadores nuevos pueden empezar a trabajar desde el primer minuto sin reunir capital inicial, aceptando contratos de cualquiera de las 5 categorías (`ALL`) con reparto del `40%`.
- **Empresas privadas especializadas:** al reunir el capital requerido (`creation-cost: 50000.0`), cualquier jugador puede fundar su empresa eligiendo un rubro: `MINING`, `LUMBER`, `FARMING`, `FISHING` o `HUNTING`.
- **Protección Anti-Exploit nativa:** ignora bloques colocados por jugadores (`block-placed-blocks`), rechaza picos con Toque de Seda (`reject-silk-touch`), exige cultivos al 100% de madurez (`require-mature-crops`) y filtra mobs generados por spawners (`block-spawner-mobs`).
- **Conexión completa con Primexis TradeRoutes:** si ambos plugins conviven en el servidor, activan sinergia bidireccional automática: bonos por especialidad al transportar carga compatible (`+12%`, más `+5%` extra para la empresa `#1`), aportes porcentuales a tesorería y ranking desde entregas en caravana, financiamiento de escoltas desde tesorería (`/tr contracts` / botón corporativo), embeds en Discord, navegación cruzada `/tr` ↔ `/ec` y suspensión de bonos ante deuda fiscal.

## Requisitos e instalación

| Requisito | Detalle |
| :--- | :--- |
| **Plataforma** | Minecraft `1.21+` (`Paper`, `Spigot` o `Purpur`) |
| **Runtime** | **Java 21** o superior |
| **Base de datos** | `SQLite` en modo WAL (`companies.db`) o `MySQL` mediante HikariCP `6.2.1` |
| **Opcionales** | `Vault` (economía externa), `PlaceholderAPI` y `PrimexisTradeRoutes` |

1. Coloca `EnterpriseCore-1.0.0.jar` dentro de la carpeta `/plugins/` de tu servidor.
2. Reinicia el servidor para generar `config.yml`, `jobs.yml`, `discord.yml`, `messages_es.yml` y `messages_en.yml`.
3. Para usar idioma español completo (menús, chat y embeds de Discord), configura `general.language: ES` en `config.yml` y ejecuta `/ec admin reload`.
