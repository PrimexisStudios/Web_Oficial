export type PluginSlug = 'enterprisecore' | 'traderoutes' | 'aicordia';

export interface PluginModuleSummary {
  title: string;
  description: string;
}

export interface InteractiveCommandSample {
  cmd: string;
  label: string;
  lines: string[];
}

export interface PluginMetric {
  label: string;
  value: string;
}

export interface PluginDefinition {
  slug: PluginSlug;
  name: string;
  tagline: string;
  taglineEn: string;
  summary: string;
  summaryEn: string;
  category: string;
  categoryEn: string;
  version: string;
  platform: string;
  javaVersion: string;
  status: string;
  statusEn: string;
  accentBadge: string;
  image: string;
  imageAlt: string;
  wikiEntry: string;
  wikiCountLabel: string;
  wikiCountLabelEn: string;
  metrics: PluginMetric[];
  metricsEn: PluginMetric[];
  highlights: string[];
  highlightsEn: string[];
  requirements: string[];
  requirementsEn: string[];
  softDependencies: string[];
  quickCommands: {
    command: string;
    description: string;
  }[];
  quickCommandsEn: {
    command: string;
    description: string;
  }[];
  interactiveCommands: InteractiveCommandSample[];
  modules: PluginModuleSummary[];
  modulesEn: PluginModuleSummary[];
}

export const PLUGINS: PluginDefinition[] = [
  {
    slug: 'enterprisecore',
    name: 'EnterpriseCore',
    tagline: 'Crea empresas en tu servidor, contrata jugadores y gestiona impuestos con facilidad.',
    taglineEn: 'Run player companies, hire workers, manage jobs, and automate taxes.',
    summary:
      'Construye una economía corporativa clara donde nuevos jugadores arrancan en la empresa del servidor y los emprendedores fundan compañías en minería, tala, agricultura, pesca o caza, con 11 menús GUI limpios y alertas en Discord.',
    summaryEn:
      'Build a clear corporate economy where newcomers start in the server company while founders launch businesses across mining, lumber, farming, fishing, or hunting, backed by 11 clean GUIs and Discord alerts.',
    category: 'Economía Corporativa',
    categoryEn: 'Corporate Economy',
    version: '1.0.0',
    platform: 'Minecraft 1.21+ (Paper / Purpur / Spigot)',
    javaVersion: 'Java 21+',
    status: 'Producción',
    statusEn: 'Production',
    accentBadge: '11 GUIs + Discord ES/EN',
    image: '/images/enterprisecore-logo.png',
    imageAlt: 'Logotipo minimalista de hormiga dorada de EnterpriseCore por Primexis Studios',
    wikiEntry: '/wiki/enterprisecore/introduccion',
    wikiCountLabel: '5 guías en wiki',
    wikiCountLabelEn: '5 wiki chapters',
    metrics: [
      { label: 'Menús GUI', value: '11 organizados' },
      { label: 'Categorías', value: '5 rubros + ALL' },
      { label: 'Idiomas incluidos', value: 'ES y EN' },
      { label: 'Base de datos', value: 'SQLite WAL / MySQL' },
    ],
    metricsEn: [
      { label: 'GUI Menus', value: '11 organized' },
      { label: 'Categories', value: '5 sectors + ALL' },
      { label: 'Languages', value: 'ES and EN' },
      { label: 'Database', value: 'SQLite WAL / MySQL' },
    ],
    highlights: [
      'Asistente de fundación en 2 pasos con reparto configurable del 10% al 90% para trabajadores.',
      'Protección anti exploit contra bloques colocados, Toque de Seda, cultivos inmaduros y spawners.',
      'Impuestos semanales automáticos con suspensión por deuda e historial mensual en Discord.',
      'Conexión nativa con Primexis TradeRoutes, Vault y PlaceholderAPI (%enterprisecore_*%).',
    ],
    highlightsEn: [
      'Two step founding wizard with configurable 10% to 90% worker payout split.',
      'Anti exploit checks rejecting player placed blocks, Silk Touch ores, unripe crops, and spawner mobs.',
      'Automated weekly corporate tax cycles with debt suspension and monthly Discord tax summaries.',
      'Native hook into Primexis TradeRoutes, Vault, and PlaceholderAPI (%enterprisecore_*%).',
    ],
    requirements: [
      'Servidor Minecraft 1.21+ compatible (Paper, Purpur, Spigot) con Java 21+.',
      'HikariCP 6.2.1 y SQLite JDBC 3.49.1.0 gestionados automáticamente.',
      'Opcional: Vault y PlaceholderAPI (incluye motor interno si no usas Vault).',
    ],
    requirementsEn: [
      'Minecraft 1.21+ server (Paper, Purpur, or Spigot) running Java 21+.',
      'HikariCP 6.2.1 and SQLite JDBC 3.49.1.0 resolved automatically.',
      'Optional: Vault and PlaceholderAPI (includes an internal economy engine if Vault is absent).',
    ],
    softDependencies: ['Vault', 'PlaceholderAPI', 'PrimexisTradeRoutes'],
    quickCommands: [
      { command: '/ec', description: 'Abre el Hub principal de empresas y tablero de trabajos.' },
      { command: '/ec create <nombre>', description: 'Inicia el asistente para fundar una empresa privada.' },
      { command: '/ec tax', description: 'Consulta tesorería corporativa y liquida impuestos.' },
      { command: '/ec admin discord top', description: 'Publica en Discord el ranking Top #1 actual.' },
    ],
    quickCommandsEn: [
      { command: '/ec', description: 'Open the main Company Hub and active job board.' },
      { command: '/ec create <name>', description: 'Launch the visual wizard to found a private company.' },
      { command: '/ec tax', description: 'Inspect corporate treasury and pay weekly taxes.' },
      { command: '/ec admin discord top', description: 'Post the live #1 & Top 5 spotlight to Discord.' },
    ],
    interactiveCommands: [
      {
        cmd: '/ec admin discord top',
        label: 'Spotlight Discord',
        lines: [
          '[EnterpriseCore] Generando valoración global de empresas...',
          '#1 Obsidian Mining Co · Valor: $184,500 · 8 trabajadores',
          '[DiscordWebhook] Embed Negocio Definitivo enviado en español',
        ],
      },
      {
        cmd: '/ec jobs',
        label: 'Contratos por categoría',
        lines: [
          '[JobBoardGui] Empresa: Central Corporation (ALL · Split 40% / 60%)',
          'Contrato activo: Extracción de Carbón (32/48) · Pago: $3,600',
          'Anti Exploit OK · Progreso sincronizado con SQLite WAL',
        ],
      },
    ],
    modules: [
      {
        title: 'Empresa central y privadas',
        description:
          'Permite que cualquier jugador trabaje desde el minuto uno en Central Corporation o funde su propia compañía privada por categoría.',
      },
      {
        title: 'Impuestos y valoración real',
        description:
          'Calcula valoración automática en tiempo real, cobra tributos semanales de la tesorería y suspende operaciones si hay impago.',
      },
      {
        title: 'Interfaces GUI simétricas',
        description:
          'Once menús sin cursivas forzadas, títulos medidos para evitar desbordamientos y paginación uniforme.',
      },
      {
        title: 'Alertas Discord bilingües',
        description:
          'Notifica fundaciones, contrataciones, pagos mensuales y cambios en el puesto #1 del servidor directamente a tu canal.',
      },
    ],
    modulesEn: [
      {
        title: 'Server & Private Companies',
        description:
          'Lets newcomers earn immediately inside Central Corporation or found dedicated private companies by sector.',
      },
      {
        title: 'Weekly Taxes & Real Valuation',
        description:
          'Tracks live net company value, automates weekly taxes, and suspends jobs when tax debt goes unpaid.',
      },
      {
        title: 'Balanced Chest GUIs',
        description:
          'Eleven non italic menus with width clamped titles, wrapped descriptions, and symmetrical pagination.',
      },
      {
        title: 'Bilingual Discord Alerts',
        description:
          'Publishes creations, hires, monthly tax summaries, and #1 Ultimate Business overtakes directly to Discord.',
      },
    ],
  },
  {
    slug: 'traderoutes',
    name: 'Primexis TradeRoutes',
    tagline: 'Rutas comerciales físicas entre ciudades, caravanas, escoltas y bolsa en vivo.',
    taglineEn: 'Physical city trade routes, caravans, escort contracts, and dynamic market prices.',
    summary:
      'Convierte el comercio de tu servidor en expediciones competitivas entre ciudades con transportes mejorables, encargos aleatorios por evento, contratos de escolta, mercado negro y conexión con EnterpriseCore.',
    summaryEn:
      'Turn server trade into live city expeditions with upgradable mounts and wagons, randomized event orders, escort contracts, black market fencing, and native EnterpriseCore linking.',
    category: 'Economía MMORPG',
    categoryEn: 'MMORPG Economy',
    version: '1.0.0',
    platform: 'Minecraft 1.21+ (Paper / Purpur / Spigot)',
    javaVersion: 'Java 21+',
    status: 'Producción',
    statusEn: 'Production',
    accentBadge: 'Encargos aleatorios + Discord',
    image: '/images/traderoutes-logo.png',
    imageAlt: 'Logotipo minimalista de hormiga mercante de Primexis TradeRoutes por Primexis Studios',
    wikiEntry: '/wiki/traderoutes/introduccion',
    wikiCountLabel: '6 guías en wiki',
    wikiCountLabelEn: '6 wiki chapters',
    metrics: [
      { label: 'Encargos evento', value: '3 de 5 por ciudad' },
      { label: 'Archivos YAML', value: '16 configurables' },
      { label: 'Idiomas incluidos', value: 'ES y EN' },
      { label: 'Base de datos', value: 'SQLite WAL / MySQL' },
    ],
    metricsEn: [
      { label: 'Event Orders', value: '3 of 5 per city' },
      { label: 'YAML Configs', value: '16 customizable' },
      { label: 'Languages', value: 'ES and EN' },
      { label: 'Database', value: 'SQLite WAL / MySQL' },
    ],
    highlights: [
      'Cajas físicas firmadas con HMAC y protección contra teletransporte o duplicación.',
      'Selección aleatoria configurable de 3 encargos por ciudad durante cada evento comercial.',
      'Bolsa comercial dinámica, contratos de escolta en escrow y venta de botín en Mercado Negro.',
      'Webhooks automáticos en Discord para inicio de eventos, podios, robos y entregas clave.',
    ],
    highlightsEn: [
      'HMAC signed physical cargo items with teleportation and duplication protection.',
      'Randomized rotation picking 3 of 5 active orders per city during each commercial event.',
      'Live market exchange multipliers, escrow escort contracts, and Black Market fencing.',
      'Automated Discord webhooks for event starts, top 3 podiums, robberies, and high value deliveries.',
    ],
    requirements: [
      'Servidor Minecraft 1.21+ compatible (Paper, Purpur, Spigot) con Java 21+.',
      'HikariCP 6.2.1 y SQLite JDBC 3.49.1.0 descargados automáticamente.',
    ],
    requirementsEn: [
      'Minecraft 1.21+ server (Paper, Purpur, or Spigot) running Java 21+.',
      'HikariCP 6.2.1 and SQLite JDBC 3.49.1.0 resolved automatically.',
    ],
    softDependencies: ['Vault', 'PlaceholderAPI', 'WorldGuard', 'Citizens', 'DecentHolograms', 'EnterpriseCore'],
    quickCommands: [
      { command: '/tr', description: 'Abre el menú principal comercial.' },
      { command: '/tr market', description: 'Consulta la bolsa de cotizaciones.' },
      { command: '/tr transport', description: 'Invoca o mejora tu transporte.' },
      { command: '/tr admin event start', description: 'Inicia un evento temporal con encargos aleatorios.' },
    ],
    quickCommandsEn: [
      { command: '/tr', description: 'Open the main TradeRoutes menu.' },
      { command: '/tr market', description: 'Inspect live Market Exchange multipliers.' },
      { command: '/tr transport', description: 'Summon or upgrade your caravan transport.' },
      { command: '/tr admin event start', description: 'Launch a timed event with randomized city orders.' },
    ],
    interactiveCommands: [
      {
        cmd: '/tr admin event start',
        label: 'Evento temporal',
        lines: [
          '[TradeEvent] Evento activo: La Gran Caravana (x1.50 multiplicador)',
          '[Orders] Rotación activa: 3 de 5 encargos aleatorios por ciudad (15 totales)',
          '[DiscordWebhook] Embed enviado al canal de comercio',
        ],
      },
      {
        cmd: '/tr market',
        label: 'Bolsa comercial',
        lines: [
          '[MarketExchange] Ciclo #14 aplicado (variación controlada)',
          'gold_ore: x1.28 (+14%) | diamonds: x1.15 (+7%)',
          'wood_crates: x0.91 (-5%) | Próximo ajuste en 10m',
        ],
      },
      {
        cmd: '/tr transport',
        label: 'Caravana y mejoras',
        lines: [
          '[TransportManager] Carreta Comercial desplegada (Tier 2)',
          'Capacidad efectiva: 36 cajas · Velocidad: 0.27',
          'Protección SQLite activa · WorldGuard PvP safe check OK',
        ],
      },
    ],
    modules: [
      {
        title: 'Ciudades, rutas y guía visual',
        description:
          'Define ciudades comerciales, niveles de peligro y trazado de partículas hasta la ciudad destino.',
      },
      {
        title: 'Transportes físicos mejorables',
        description:
          'Monturas y caravanas persistidas en SQLite con tienda de velocidad, capacidad y blindaje.',
      },
      {
        title: 'Economía y seguridad HMAC',
        description:
          'Integración con Vault o economía interna, transición atómica de entrega y firmas criptográficas por envío.',
      },
      {
        title: 'Profesiones, escoltas y eventos',
        description:
          'Comerciantes, cazadores y ladrones con contratos en escrow, mercado negro y Discord Webhook.',
      },
    ],
    modulesEn: [
      {
        title: 'Cities, Routes & Visual Guide',
        description:
          'Configure trade cities, route hazard tiers, and particle navigation trails straight to each destination.',
      },
      {
        title: 'Upgradable Physical Transports',
        description:
          'Mounts, caravans, and ships stored in SQLite with upgradeable speed, capacity, and armor tiers.',
      },
      {
        title: 'HMAC Cargo Security & Economy',
        description:
          'Vault or internal economy support paired with atomic delivery state transitions and cryptographic crate tags.',
      },
      {
        title: 'Professions, Escorts & Events',
        description:
          'Traders, Hunters, and Thieves with escrow contracts, Black Market fencing, and Discord Webhook alerts.',
      },
    ],
  },
  {
    slug: 'aicordia',
    name: 'Aicordia',
    tagline: 'Conecta agentes de IA a tu servidor Minecraft por MCP sin abrir puertos.',
    taglineEn: 'Connect AI agents to your Minecraft server over MCP with zero open ports.',
    summary:
      'Puente profesional entre servidores Minecraft y agentes de IA mediante túnel saliente WebSocket hacia Cloudflare y protocolo MCP, con aprobaciones en el chat, respaldos automáticos y licencias en D1.',
    summaryEn:
      'Secure bridge between Minecraft servers and AI agents over outbound Cloudflare WebSockets and MCP, featuring clickable chat approvals, automatic backups, and D1 licensing.',
    category: 'Automatización IA',
    categoryEn: 'AI Infrastructure',
    version: '1.0.0',
    platform: 'Minecraft 1.21+ (Paper / Spigot / Folia)',
    javaVersion: 'Java 21 + Workers',
    status: 'Producción',
    statusEn: 'Production',
    accentBadge: 'Cloudflare Workers + D1',
    image: '/images/aicordia-logo.png',
    imageAlt: 'Logotipo minimalista de hormiga tecnológica de Aicordia por Primexis Studios',
    wikiEntry: '/wiki/aicordia/introduccion',
    wikiCountLabel: '5 guías en wiki',
    wikiCountLabelEn: '5 wiki chapters',
    metrics: [
      { label: 'Herramientas MCP', value: '13 activas' },
      { label: 'Control de licencias', value: 'Cloudflare D1' },
      { label: 'Respaldo de archivos', value: 'Auto undo' },
      { label: 'Puertos abiertos', value: '0 requeridos' },
    ],
    metricsEn: [
      { label: 'MCP Tools', value: '13 active' },
      { label: 'Licensing DB', value: 'Cloudflare D1' },
      { label: 'File Backups', value: 'Auto undo' },
      { label: 'Open Ports', value: '0 required' },
    ],
    highlights: [
      'Túnel saliente seguro wss:// hacia Cloudflare Durable Objects sin abrir puertos en el host.',
      'Validación sintáctica YAML antes de guardar y snapshots automáticos reversibles con /aicordia undo.',
      'Aprobaciones clicables en chat ([✓ Aprobar] / [✗ Rechazar]) para comandos y borrados críticos.',
      'Control comercial de licencias en Cloudflare D1 con auditoría directa a Discord.',
    ],
    highlightsEn: [
      'Outbound TLS WebSocket tunnel to Cloudflare Durable Objects with zero open ports.',
      'Pre write YAML validation and automatic file snapshots reversible via /aicordia undo.',
      'Clickable in game chat approvals before executing critical commands, deletes, or JAR installs.',
      'Commercial license validation in Cloudflare D1 paired with Discord audit logs.',
    ],
    requirements: [
      'Servidor Minecraft 1.21+ (Paper, Spigot, Purpur o Folia) con Java 21+.',
      'Relay desplegado en Cloudflare Workers con Durable Objects y base D1.',
      'Clave de licencia activa vinculada mediante /aicordia activate.',
    ],
    requirementsEn: [
      'Minecraft 1.21+ server (Paper, Spigot, Purpur, or Folia) running Java 21+.',
      'Cloud Relay deployed on Cloudflare Workers with Durable Objects and D1.',
      'Active license key linked via /aicordia activate.',
    ],
    softDependencies: ['Discord Webhook (auditoría)', 'Cloudflare Workers', 'Cloudflare D1'],
    quickCommands: [
      { command: '/aicordia activate <clave>', description: 'Activa la licencia del servidor.' },
      { command: '/aicordia link', description: 'Muestra URL MCP y Bearer token para tu agente.' },
      { command: '/aicordia mode safe', description: 'Limita escritura a plugins/ con respaldos.' },
      { command: '/aicordia undo', description: 'Revierte la última edición hecha por la IA.' },
    ],
    quickCommandsEn: [
      { command: '/aicordia activate <key>', description: 'Bind and validate your server license key.' },
      { command: '/aicordia link', description: 'Print your MCP URL and Bearer token for AI clients.' },
      { command: '/aicordia mode safe', description: 'Restrict AI edits to plugins/ with backups.' },
      { command: '/aicordia undo', description: 'Roll back the most recent AI file edit.' },
    ],
    interactiveCommands: [
      {
        cmd: '/aicordia status',
        label: 'Estado del túnel',
        lines: [
          '[Aicordia] Túnel WebSocket conectado -> ServerSessionDO',
          'Licencia: aic_lic_prod_88f2 (Plan network · 2/4 servidores)',
          'Modo: safe · PathGuard activo · Latencia edge: 24 ms',
        ],
      },
      {
        cmd: '/aicordia mode safe',
        label: 'Política de seguridad',
        lines: [
          '[Security] Modo cambiado a safe correctamente',
          'Escritura permitida solo dentro de plugins/ con YAML guard OK',
          'Comandos críticos (op, stop, restart) bloqueados sin aprobación',
        ],
      },
      {
        cmd: '/aicordia undo',
        label: 'Rollback instantáneo',
        lines: [
          '[BackupManager] Restaurando snapshot #19 -> config.yml',
          'Validación YAML superada · Archivo restaurado sin pérdida',
          '[DiscordAudit] Evento de reversión registrado en auditoría',
        ],
      },
    ],
    modules: [
      {
        title: 'Cloud Relay en Cloudflare',
        description:
          'Worker Streamable HTTP que autentica clientes MCP y enruta llamadas JSON RPC vía Durable Objects.',
      },
      {
        title: 'PathGuard y YAML guard',
        description:
          'Protege credenciales, bases de datos y archivos .db/.key mientras valida sintaxis YAML antes de escribir.',
      },
      {
        title: 'Aprobaciones en tiempo real',
        description:
          'Solicita confirmación con botones clicables en el chat a operadores antes de ejecutar acciones sensibles.',
      },
      {
        title: 'Licenciamiento comercial D1',
        description:
          'Planes single o network con límite estricto de instancias, resets mensuales y revocación inmediata.',
      },
    ],
    modulesEn: [
      {
        title: 'Cloudflare Cloud Relay',
        description:
          'Streamable HTTP Worker authenticating MCP clients and routing JSON RPC calls through Durable Objects.',
      },
      {
        title: 'PathGuard & YAML Validation',
        description:
          'Protects credentials, databases, and .db/.key files while validating YAML syntax before disk writes.',
      },
      {
        title: 'In Game Live Approvals',
        description:
          'Prompts online operators with clickable chat buttons before running critical commands, deletes, or JAR installs.',
      },
      {
        title: 'Cloudflare D1 Licensing',
        description:
          'Single and network license plans with strict instance limits, monthly resets, and instant revocation.',
      },
    ],
  },
];

export function getPluginBySlug(slug: string): PluginDefinition | undefined {
  return PLUGINS.find((plugin) => plugin.slug === slug);
}
