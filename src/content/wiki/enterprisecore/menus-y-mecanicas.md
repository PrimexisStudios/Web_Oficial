---
title: "Menús GUI y mecánicas"
description: "Mapa de los 11 menús interactivos, reparto de ingresos trabajador/empresa, impuestos semanales y valoración corporativa."
plugin: "enterprisecore"
section: "Usuarios y Admins"
order: 2
updatedAt: "2026-12-06"
---

Toda la interacción de **EnterpriseCore** está pensada para que jugadores y dueños gestionen su empresa mediante menús limpios, títulos ajustados al ancho del inventario y paginación simétrica.

## Mapa completo de los 11 menús GUI

| Menú | Clase GUI | Función en el servidor |
| :--- | :--- | :--- |
| **Hub Principal** | `CompanyHubGui` | Puerta de entrada con `/ec`. Acceso a tu empresa, directorio público, fundar nueva compañía, invitaciones y Top Global. |
| **Panel Corporativo** | `CompanyDashboardGui` | Centro de control: valoración total, tesorería, deuda tributaria y accesos directos. |
| **Asistente: Rubro** | `CreateCompanyCategoryGui` | Selector compacto (27 slots) de categoría al fundar una empresa (`Minería`, `Tala`, `Agricultura`, `Pesca` o `Caza`). |
| **Asistente: Reparto** | `CreateCompanySplitGui` | Elige el reparto inicial para trabajadores antes de confirmar la creación. |
| **Configurar Reparto** | `SplitConfigGui` | Ajusta en vivo el porcentaje entre trabajador (`10%` – `90%`) y tesorería. |
| **Tesorería e Impuestos** | `TreasuryAndTaxGui` | Deposita o retira capital corporativo y liquida impuestos pendientes con un clic. |
| **Tablero de Trabajos** | `JobBoardGui` | Contratos paginados por categoría con barra de progreso en tiempo real. |
| **Trabajadores** | `WorkersGui` | Listado paginado de empleados contratados, roles y control de plantilla (`max-workers: 12`). |
| **Explorar Empresas** | `BrowseCompaniesGui` | Catálogo público paginado de compañías del servidor con su reparto actual. |
| **Invitaciones** | `InvitesGui` | Bandeja donde cada jugador revisa y acepta invitaciones a empresas privadas. |
| **Ranking Top Empresas** | `TopCompaniesGui` | Clasificación global ordenada por valoración neta corporativa. |

## Reparto, impuestos y valoración

- **División de ganancias:** cada vez que un trabajador completa un contrato en `/ec jobs`, recibe inmediatamente su `worker-percent` (`10%` – `90%`), mientras el porcentaje restante (`100 - worker-percent`) entra a la tesorería de la empresa.
- **Impuesto semanal obligatorio:** cada ciclo (`168h` por defecto), el sistema cobra `weekly-percent: 5.0%`. Si la tesorería no cubre el tributo y `suspend-on-debt: true`, la empresa queda **suspendida** hasta pagar la deuda desde `/ec tax`.
- **Fórmula de valoración:** el ranking y el placeholder de valor calculan automáticamente:

```text
Valoración = max(0.0, creationCost + treasury + totalRevenue - taxDebt)
```
