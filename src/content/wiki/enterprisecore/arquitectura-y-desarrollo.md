---
title: "Arquitectura, SQL y desarrollo"
description: "Documentación técnica para desarrolladores: paquetes Java, esquema SQL V1-V2, hook dinámico con TradeRoutes y suite de tests."
plugin: "enterprisecore"
section: "Desarrolladores"
order: 5
updatedAt: "2026-12-06"
---

**EnterpriseCore** está desarrollado sobre Java **21**, usando **HikariCP 6.2.1** + **SQLite JDBC 3.49.1.0** (modo WAL) o **MySQL**, y desacoplamiento por capas dentro de `com.primexis.companies`.

## Estructura de paquetes

| Paquete | Responsabilidad |
| :--- | :--- |
| `command` | `CompanyCommand` y `CompanyTabCompleter` para `/ec` y `/ec admin`. |
| `config` | `ConfigManager` y `MessageService` con recarga en caliente (`ES` / `EN`). |
| `database` | `DatabaseManager` y repositorios (`CompanyRepository`, `MemberRepository`, `JobProgressRepository`, `TaxLogRepository`, `PluginStateRepository`). |
| `economy` | `EconomyService`, `VaultEconomyProvider` e `InternalEconomyProvider`. |
| `gui` | `GuiMenu` (normalización `clampTitle`, eliminación de cursiva `TextDecoration.ITALIC`, `wrapLore`) + 11 interfaces visuales. |
| `integration` | `TradeRoutesHook`, `PlaceholderApiExpansion` y `DiscordWebhookService` (`java.net.http.HttpClient`). |
| `service` | `CompanyManager`, `JobManager`, `TaxManager`, `CreationWizardManager`. |
| `listener` | `JobProgressListener`, `GuiListener`, `PlacedBlockAntiExploitListener`. |

## Esquema de base de datos (Migraciones V1 y V2)

| Tabla | Versión | Uso principal |
| :--- | :---: | :--- |
| `pc_schema_migrations` | Bootstrap | Control transaccional de migraciones aplicadas. |
| `pc_companies` | V1 | Empresas registradas, rubro, tesorería, reparto, ingresos, deuda y bandera `suspended`. |
| `pc_members` | V1 | Relación jugador ↔ empresa, rol e ingresos aportados. |
| `pc_active_jobs` | V1 | Contratos activos y progreso acumulado. |
| `pc_tax_log` | V1 | Historial de cobros y pagos tributarios para reportes mensuales. |
| `pc_plugin_state` | V2 | Estado persistente clave-valor (último líder #1 y fechas de reportes). |

## Hook dinámico con Primexis TradeRoutes

Para no acoplar dependencias en tiempo de compilación, `TradeRoutesHook` utiliza `Proxy.newProxyInstance` sobre `com.primexis.traderoutes.api.CompanyExpansionHook`:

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

## Compilación y suite de tests (Gradle + JUnit 5)

```bash
gradle clean test jar --warning-mode all
```

Incluye 5 suites en `src/test/java/com/primexis/companies/`:
- `CompanyAndJobPersistenceIntegrationTest`
- `DiscordWebhookServiceTest`
- `GuiLayoutAndFormattingTest`
- `LanguageAndLocalizationTest`
- `PayoutSplitAndTaxMathTest`
