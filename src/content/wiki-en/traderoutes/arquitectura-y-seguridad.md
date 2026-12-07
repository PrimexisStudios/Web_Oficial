---
title: "Java API, SQL & Development"
description: "Developer reference: TradeRoutesAPI, CompanyExpansionHook, SQL migrations V1-V3, and Gradle build commands."
plugin: "traderoutes"
section: "Developers"
order: 6
updatedAt: "2026-12-06"
---

**Primexis TradeRoutes** exposes a public Java API for external plugins and stores all commercial telemetry using **HikariCP 6.2.1** on SQLite (WAL mode) or MySQL.

## Public API (`com.primexis.traderoutes.api`)

```java
public interface TradeRoutesAPI {
    Collection<City> getCities();
    Optional<City> getCity(String id);
    Collection<TradeRoute> getRoutes();
    Optional<TradeRoute> getRoute(String id);
    Collection<CargoDefinition> getCargoCatalog();
    Optional<CargoDefinition> getCargo(String id);
    PlayerProfile getPlayerProfile(UUID playerUuid, String playerName);

    void registerCompanyExpansion(CompanyExpansionHook hook);
    void unregisterCompanyExpansion(CompanyExpansionHook hook);
    Optional<CompanyExpansionHook> getCompanyExpansion();
    boolean isCompanyExpansionInstalled();
}
```

### External Company Hook (`CompanyExpansionHook`)

```java
public interface CompanyExpansionHook {
    String getPluginName();
    void openCompanyMenu(Player player);
}
```

## Database Schema (Migrations V1 → V3)

Tracked inside `tr_schema_migrations`:

| Migration | Tables | Purpose |
| :---: | :--- | :--- |
| **V1** | `tr_players`, `tr_cities`, `tr_routes`, `tr_shipments`, `tr_transports`, `tr_transactions`, `tr_audit_log` | Profiles, cities, routes, idempotent cargo shipments, mounts, and financial ledger. |
| **V2** | `tr_contracts`, `tr_contract_hunters`, `tr_robbery_log` | Escort escrow contracts and anti IP abuse PvP robbery auditing. |
| **V3** | `tr_companies`, `tr_company_members` | Built in trading companies when no external hook is registered. |

## Gradle Build (JDK 21)

```bash
gradle clean test jar --warning-mode all
# Output artifact: build/libs/PrimexisTradeRoutes-1.0.0.jar
```
