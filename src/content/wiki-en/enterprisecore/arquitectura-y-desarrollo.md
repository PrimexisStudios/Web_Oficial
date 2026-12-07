---
title: "Architecture, SQL & Development"
description: "Developer reference: Java packages, SQLite/MySQL V1-V2 schema, TradeRoutesHook dynamic proxy, and Gradle JUnit 5 suite."
plugin: "enterprisecore"
section: "Developers"
order: 5
updatedAt: "2026-12-06"
---

**EnterpriseCore** is built on **Java 21**, using **HikariCP 6.2.1** + **SQLite JDBC 3.49.1.0** (WAL mode) or **MySQL**, cleanly modularized under `com.primexis.companies`.

## Package Architecture

| Package | Responsibility |
| :--- | :--- |
| `command` | `CompanyCommand` and `CompanyTabCompleter` handling `/ec` and `/ec admin`. |
| `config` | `ConfigManager` and `MessageService` with live `EN` / `ES` reload support. |
| `database` | `DatabaseManager` plus dedicated repositories (`CompanyRepository`, `MemberRepository`, `JobProgressRepository`, `TaxLogRepository`, `PluginStateRepository`). |
| `economy` | `EconomyService`, `VaultEconomyProvider`, and `InternalEconomyProvider`. |
| `gui` | `GuiMenu` (`clampTitle`, `TextDecoration.ITALIC` disabled, `wrapLore`) and 11 interactive GUIs. |
| `integration` | `TradeRoutesHook`, `PlaceholderApiExpansion`, and `DiscordWebhookService` (`HttpClient`). |
| `service` | `CompanyManager`, `JobManager`, `TaxManager`, `CreationWizardManager`. |
| `listener` | `JobProgressListener`, `GuiListener`, `PlacedBlockAntiExploitListener`. |

## Database Schema (Migrations V1 & V2)

Transactional migrations are tracked in `pc_schema_migrations`:

| Table | Migration | Purpose |
| :--- | :---: | :--- |
| `pc_schema_migrations` | Bootstrap | Tracks applied SQL schema versions. |
| `pc_companies` | V1 | Registered companies, category, treasury, payout split, total revenue, tax debt, and suspension state. |
| `pc_members` | V1 | Player ↔ company membership, role, and contributed earnings. |
| `pc_active_jobs` | V1 | Active player contracts and progress counts. |
| `pc_tax_log` | V1 | Audit log of assessed and paid taxes for monthly Discord reporting. |
| `pc_plugin_state` | V2 | Key value state (last announced #1 leader, periodic report timestamps). |

## Zero-Coupling TradeRoutes Hook

`TradeRoutesHook` integrates at runtime via `Proxy.newProxyInstance` without requiring `PrimexisTradeRoutes` on the compile classpath:

```java
ClassLoader loader = target.getClass().getClassLoader();
Class<?> hookInterface = Class.forName("com.primexis.traderoutes.api.CompanyExpansionHook", true, loader);
Object proxy = Proxy.newProxyInstance(
    loader,
    new Class<?>[]{hookInterface},
    (p, method, args) -> {
        if ("getPluginName".equals(method.getName())) return "EnterpriseCore";
        if ("openCompanyMenu".equals(method.getName()) && args != null && args[0] instanceof Player player) {
            guiManager.openMain(player);
            return null;
        }
        return null;
    }
);
target.getClass().getMethod("registerCompanyExpansion", hookInterface).invoke(target, proxy);
```

## Build & JUnit 5 Test Suite

```bash
gradle clean test jar --warning-mode all
```

Validates 5 test suites under `src/test/java/com/primexis/companies/`:
- `CompanyAndJobPersistenceIntegrationTest`
- `DiscordWebhookServiceTest`
- `GuiLayoutAndFormattingTest`
- `LanguageAndLocalizationTest`
- `PayoutSplitAndTaxMathTest`
