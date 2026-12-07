---
title: "Comandos, permisos y Placeholders"
description: "Referencia de comandos /ec para jugadores y administradores, permisos y variables de PlaceholderAPI."
plugin: "enterprisecore"
section: "Usuarios y Admins"
order: 3
updatedAt: "2026-12-06"
---

El comando base es `/ec`, disponible también mediante los aliases `/company`, `/companies`, `/empresa`, `/empresas` y `/enterprisecore`. Todos los subcomandos soportan variantes en español e inglés.

## Comandos para jugadores

| Comando | Alias en español | Descripción | Permiso |
| :--- | :--- | :--- | :--- |
| `/ec` | `/empresa` | Abre el menú GUI principal. | `enterprisecore.use` |
| `/ec create <nombre>` | `/ec crear <nombre>` | Inicia el asistente visual para fundar empresa. | `enterprisecore.create` |
| `/ec jobs` | `/ec trabajos` | Abre directamente el tablero de trabajos. | `enterprisecore.use` |
| `/ec invite <jugador>` | `/ec invitar <jugador>` | Envía invitación a un jugador conectado. | `enterprisecore.use` |
| `/ec accept` | `/ec aceptar` / `join` / `unirse` | Revisa tus invitaciones o únete a una empresa. | `enterprisecore.use` |
| `/ec leave` | `/ec salir` | Abandona tu empresa actual. | `enterprisecore.use` |
| `/ec tax` | `/ec impuestos` | Abre tesorería y liquidación fiscal. | `enterprisecore.use` |
| `/ec top` | `/ec top` | Abre el ranking Top de empresas. | `enterprisecore.use` |
| `/ec help` | `/ec ayuda` | Muestra ayuda de comandos en el chat. | `enterprisecore.use` |

## Comandos administrativos (`enterprisecore.admin`)

| Comando | Función |
| :--- | :--- |
| `/ec admin reload` | Recarga `config.yml`, `jobs.yml`, `discord.yml` e idioma sin reiniciar. |
| `/ec admin taxrun` | Ejecuta manualmente un ciclo inmediato de cobro de impuestos semanales. |
| `/ec admin info <empresa>` | Imprime ficha financiera, deuda y estado de suspensión de una empresa. |
| `/ec admin forgive <empresa>` | Condona la deuda tributaria y levanta la suspensión. |
| `/ec admin discord test` | Envía un embed de prueba al webhook configurado en `discord.yml`. |
| `/ec admin discord top` | Publica manualmente el Top #1 y Top 5 en Discord. |
| `/ec admin discord monthlytax` | Publica el reporte mensual acumulado de impuestos en Discord. |

## Placeholders de PlaceholderAPI

| Placeholder | Resultado |
| :--- | :--- |
| `%enterprisecore_company_name%` | Nombre de la empresa actual del jugador. |
| `%enterprisecore_company_category%` | Categoría (`MINING`, `LUMBER`, `FARMING`, `FISHING`, `HUNTING`, `ALL`). |
| `%enterprisecore_worker_percent%` | Porcentaje asignado al trabajador (p. ej. `40`). |
| `%enterprisecore_owner_percent%` | Porcentaje retenido por la empresa (`100 - worker_percent`). |
| `%enterprisecore_treasury%` | Saldo formateado en tesorería. |
| `%enterprisecore_tax_debt%` | Deuda fiscal pendiente formateada. |
| `%enterprisecore_company_value%` | Valoración total calculada de la empresa. |
