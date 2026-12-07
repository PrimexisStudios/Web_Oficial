---
title: "GUI Menus & Mechanics"
description: "Complete map of all 11 chest GUIs, worker/owner payout splits, weekly tax cycles, and live corporate valuation."
plugin: "enterprisecore"
section: "Users & Admins"
order: 2
updatedAt: "2026-12-06"
---

Every action inside **EnterpriseCore** is designed around clean chest GUIs with zero forced italics, width clamped titles, wrapped lore lines, and symmetrical pagination.

## Map of All 11 GUI Menus

| Menu | GUI Class | Purpose |
| :--- | :--- | :--- |
| **Main Hub** | `CompanyHubGui` | Entry view via `/ec`. Open your company dashboard, browse companies, found a new one, review invites, or view Top rankings. |
| **Company Dashboard** | `CompanyDashboardGui` | Executive overview displaying live valuation, treasury, pending tax debt, and shortcuts to jobs, staff, treasury, and split settings. |
| **Wizard: Sector** | `CreateCompanyCategoryGui` | Compact 27 slot category selector (`Mining`, `Lumber`, `Farming`, `Fishing`, or `Hunting`). |
| **Wizard: Split** | `CreateCompanySplitGui` | Pick the initial worker/owner payout percentage before confirming company creation. |
| **Split Settings** | `SplitConfigGui` | Adjust the live worker share (`10%` – `90%`) for an active company. |
| **Treasury & Taxes** | `TreasuryAndTaxGui` | Deposit or withdraw corporate funds and settle weekly tax debt in one click. |
| **Job Board** | `JobBoardGui` | Paginated contract board filtered by company category with live progress tracking. |
| **Workers Roster** | `WorkersGui` | Paginated staff directory, member roles, and capacity management (`max-workers: 12`). |
| **Browse Companies** | `BrowseCompaniesGui` | Public server directory showing active companies, payout splits, and member counts. |
| **Pending Invites** | `InvitesGui` | Inbox where players review and accept private company job offers. |
| **Top Companies** | `TopCompaniesGui` | Global leaderboard ranked by calculated net company valuation. |

## Payout Splits, Taxes & Valuation

- **Revenue Split:** completing a job on `/ec jobs` immediately deposits `worker-percent` (`10%` – `90%`) into the worker's balance while crediting `100 - worker-percent` to company treasury.
- **Weekly Corporate Tax:** every cycle (`168h` default), the server charges `weekly-percent: 5.0%`. If funds fall short and `suspend-on-debt: true`, company jobs are suspended until settled via `/ec tax`.
- **Valuation Formula:** leaderboards and placeholders compute net company value as:

```text
Valuation = max(0.0, creationCost + treasury + totalRevenue - taxDebt)
```
