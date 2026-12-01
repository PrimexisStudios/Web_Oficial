---
title: Arquitectura, seguridad y pruebas
description: Diseño por servicios desacoplados, firmas HMAC en PersistentDataContainer, transición atómica de entrega y suite JUnit 5.
plugin: traderoutes
section: Ingeniería
order: 6
updatedAt: 2026-12-01
---

**Primexis TradeRoutes** separa el dominio comercial de la capa Bukkit y del almacenamiento JDBC para mantener consistencia financiera incluso bajo concurrencia o reinicios inesperados.

## Estructura modular (`com.primexis.traderoutes`)

- `PrimexisTradeRoutes` y `core.ServiceRegistry`: ciclo de vida ordenado e inyección tipada de servicios.
- `database` y `database.repository`: pool **HikariCP** sobre **SQLite WAL** (o **MySQL**) con migraciones V1, V2 y V3.
- `cargo`, `city`, `route` y `transport`: gestión geográfica, validación de mundos compatibles, inventario físico y telemetría de entidades sin usar NMS.
- `economy` y `security`: integración Vault o interna idempotente, firmas **HMAC SHA256**, locks por `shipment_uuid` y registro de auditoría en `tr_audit_log`.
- `npc`, `gui`, `listener` y `integration`: menús con títulos recortados seguros (`GuiMenu.clampTitle`), hologramas nativos `TextDisplay` (`NpcHologramService`), hooks de PlaceholderAPI, WorldGuard y notificaciones hacia Discord.

## Mecanismos anti duplicación

1. **Firma criptográfica por caja (`CargoItemFactory` + `SecurityManager`):** cada ítem comercial guarda `shipment_uuid`, `cargo_id`, `owner_uuid`, `origin_city`, `destination_city`, `quantity`, indicador `stolen` y firma HMAC dentro de `PersistentDataContainer`. Cualquier ítem editado o clonado sin el secreto del servidor falla `verifyCargoPayload(...)`.
2. **Transición atómica de entrega (`ShipmentRepository.claimDelivery`):** antes de acreditar dinero, `CargoManager` adquiere el lock en memoria de `shipment_uuid` y ejecuta una actualización condicional SQL:

```sql
UPDATE tr_shipments
SET state = 'DELIVERED', completed_at = ?
WHERE shipment_uuid = ?
  AND state IN ('PURCHASED', 'IN_TRANSIT')
  AND stolen = 0
```

Solo el primer intento recibe `1` fila actualizada, bloqueando entregas simultáneas o duplicadas.

3. **Libro mayor idempotente (`EconomyService`):** cada pago o cobro registra una `idempotency_key` única en `tr_transactions` antes de ejecutarse sobre Vault o SQLite.
4. **Restricciones de transporte (`TradeSecurityListener`):** impide guardar cajas comerciales en cofres normales, cofres de ender, shulkers, tolvas o marcos, y bloquea teletransportes mientras el jugador transporta carga activa.

## Suite de pruebas automatizadas

Las reglas matemáticas, criptográficas, de persistencia y de concurrencia se verifican con **JUnit 5** (`23` pruebas en `13` clases de prueba):

- `DistanceCalculatorTest` (2), `RewardCalculatorTest` (2), `RouteDifficultyAndEventTest` (3)
- `RouteGuideMathTest` (2), `MarketExchangeTest` (2), `TransportCapacityTest` (2)
- `SecurityAndSignatureTest` (1), `ProfessionProgressionTest` (1)
- `DatabaseAndPersistenceIntegrationTest` (1), `ConcurrentDeliveryAndEconomyIntegrationTest` (1)
- `Phase2EscortRobberyBlackMarketIntegrationTest` (1), `Phase3CompanyIntegrationTest` (1)
- `Phase4PolishAndTitlesTest` (4)
