---
title: "API Java, SQL y desarrollo"
description: "Documentación técnica para desarrolladores: TradeRoutesAPI, CompanyExpansionHook, migraciones SQL V1-V3 y Gradle build."
plugin: "traderoutes"
section: "Desarrolladores"
order: 6
updatedAt: "2026-12-06"
---

**Primexis TradeRoutes** expone una API Java pública para integraciones externas y persiste todo el estado económico en **HikariCP 6.2.1** sobre SQLite (WAL) o MySQL.

## API Pública (`com.primexis.traderoutes.api`)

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

### Expansión externa de empresas (`CompanyExpansionHook`)

```java
public interface CompanyExpansionHook {
    String getPluginName();
    void openCompanyMenu(Player player);
}
```

## Esquema de base de datos (Migraciones V1 → V3)

Las migraciones transaccionales se registran en `tr_schema_migrations`:

| Migración | Tablas creadas | Propósito |
| :---: | :--- | :--- |
| **V1** | `tr_players`, `tr_cities`, `tr_routes`, `tr_shipments`, `tr_transports`, `tr_transactions`, `tr_audit_log` | Perfiles, ciudades, rutas, envíos con idempotencia, transportes y auditoría. |
| **V2** | `tr_contracts`, `tr_contract_hunters`, `tr_robbery_log` | Contratos de escolta en escrow y registro anti abuso IP en robos PvP. |
| **V3** | `tr_companies`, `tr_company_members` | Módulo nativo de empresas cuando no hay expansión externa. |

## Compilación con Gradle (JDK 21)

```bash
gradle clean test jar --warning-mode all
# Artefacto generado: build/libs/PrimexisTradeRoutes-1.0.0.jar
```
