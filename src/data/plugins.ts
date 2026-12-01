export type PluginSlug = 'traderoutes' | 'aicordia';

export interface PluginModuleSummary {
  title: string;
  description: string;
}

export interface InteractiveCommandSample {
  cmd: string;
  label: string;
  lines: string[];
}

export interface PluginDefinition {
  slug: PluginSlug;
  name: string;
  tagline: string;
  summary: string;
  category: 'Economía MMORPG' | 'Automatización IA';
  version: string;
  platform: string;
  javaVersion: string;
  status: string;
  accentBadge: string;
  image: string;
  imageAlt: string;
  wikiEntry: string;
  wikiCountLabel: string;
  metrics: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  requirements: string[];
  softDependencies: string[];
  quickCommands: {
    command: string;
    description: string;
  }[];
  interactiveCommands: InteractiveCommandSample[];
  modules: PluginModuleSummary[];
}

export const PLUGINS: PluginDefinition[] = [
  {
    slug: 'traderoutes',
    name: 'Primexis TradeRoutes',
    tagline: 'Rutas comerciales físicas, escoltas, robos y bolsa dinámica para Paper.',
    summary:
      'Convierte el comercio de tu servidor en expediciones competitivas entre ciudades. Incluye transportes físicos en el mundo, cajas firmadas con HMAC, bolsa comercial en tiempo real, contratos de escolta, mercado negro, empresas comerciales y eventos temporales.',
    category: 'Economía MMORPG',
    version: '1.0.0',
    platform: 'Paper 1.21.4+',
    javaVersion: 'Java 21+',
    status: 'Producción',
    accentBadge: 'Fases 1 a 4 completas',
    image: '/images/traderoutes-logo.jpg',
    imageAlt: 'Ilustración oficial de Primexis TradeRoutes con carreta comercial y rutas luminosas',
    wikiEntry: '/wiki/traderoutes/introduccion',
    wikiCountLabel: '6 guías en wiki',
    metrics: [
      { label: 'Pruebas JUnit 5', value: '23 aprobadas' },
      { label: 'Archivos YAML', value: '16 configurables' },
      { label: 'Idiomas incluidos', value: 'es_ES y en_US' },
      { label: 'Base de datos', value: 'SQLite WAL / MySQL' },
    ],
    highlights: [
      'Cajas físicas con firma HMAC y bloqueo contra duplicación.',
      'Guía visual por partículas, brújula ActionBar y emboscadas por distancia.',
      'Bolsa comercial dinámica y modo de eventos temporales con podio.',
      'Contratos de escolta, robo PvP en rutas disputadas y mercado negro.',
    ],
    requirements: [
      'Servidor Paper 1.21.4 o fork compatible con Paper API 1.21.',
      'Java 21 o superior ejecutando el servidor.',
      'HikariCP 6.2.1 y SQLite JDBC 3.49.1.0 descargados vía plugin.yml.',
    ],
    softDependencies: ['Vault', 'PlaceholderAPI', 'WorldGuard', 'Citizens', 'DecentHolograms'],
    quickCommands: [
      { command: '/tr', description: 'Abre el menú principal comercial.' },
      { command: '/tr market', description: 'Consulta la bolsa de cotizaciones.' },
      { command: '/tr transport', description: 'Invoca o mejora tu transporte.' },
      { command: '/tr admin event start', description: 'Inicia un evento temporal.' },
    ],
    interactiveCommands: [
      {
        cmd: '/tr admin event start',
        label: 'Evento temporal',
        lines: [
          '[TradeEvent] Tema activo: GOLD_RUSH (x1.35 multiplicador)',
          '[BossBar] Tiempo restante: 29m 45s · Podio Top 3 habilitado',
          '[DiscordWebhook] Embed enviado al canal de anuncios',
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
          'Define ciudades comerciales, niveles de peligro y distancia real con trazado de partículas hasta el destino.',
      },
      {
        title: 'Transportes físicos mejorables',
        description:
          'Burros, caravanas de llamas, carretas y barcos mercantes persistidos en SQLite con tienda de velocidad, capacidad y resistencia.',
      },
      {
        title: 'Economía y seguridad HMAC',
        description:
          'Integración con Vault o economía interna, transición atómica de entrega y firmas criptográficas por envío.',
      },
      {
        title: 'Profesiones, empresas y eventos',
        description:
          'Comerciantes, cazadores y ladrones con progresión, sociedades con tesorería compartida y eventos con Discord Webhook.',
      },
    ],
  },
  {
    slug: 'aicordia',
    name: 'Aicordia',
    tagline: 'Conecta tu servidor Minecraft a agentes de IA vía MCP en Cloudflare.',
    summary:
      'Puente profesional entre servidores Paper, Spigot o Folia y agentes de IA mediante conexiones salientes WebSocket y protocolo MCP HTTP. Opera sin abrir puertos ni exponer SFTP, con licencias verificadas en Cloudflare D1 y aprobaciones en el chat.',
    category: 'Automatización IA',
    version: '1.0.0',
    platform: 'Paper 1.21+ / Folia',
    javaVersion: 'Java 21 + Workers',
    status: 'Producción',
    accentBadge: 'Cloudflare D1 + MCP',
    image: '/images/aicordia-logo.jpg',
    imageAlt: 'Ilustración oficial de Aicordia mostrando un puente MCP entre cerebro mecánico, servidor y portal',
    wikiEntry: '/wiki/aicordia/introduccion',
    wikiCountLabel: '4 guías en wiki',
    metrics: [
      { label: 'Herramientas MCP', value: '12 activas' },
      { label: 'Control de licencias', value: 'Cloudflare D1' },
      { label: 'Respaldo de archivos', value: 'Auto undo' },
      { label: 'Puertos abiertos', value: '0 requeridos' },
    ],
    highlights: [
      'Túnel saliente seguro wss:// hacia Cloudflare Durable Objects sin abrir puertos.',
      'Validación automática SnakeYAML y respaldo previo con rollback instantáneo.',
      'Aprobaciones clicables en chat para acciones sensibles y modos de seguridad.',
      'Control anti piratería en Cloudflare D1 con límite de servidores y auditoría Discord.',
    ],
    requirements: [
      'Servidor Paper 1.21+, Spigot o Folia con Java 21.',
      'Relay desplegado en Cloudflare Workers con Durable Objects y base D1.',
      'Clave de licencia activa vinculada mediante comando en el juego.',
    ],
    softDependencies: ['Discord Webhook (auditoría)', 'Cloudflare Workers', 'Cloudflare D1'],
    quickCommands: [
      { command: '/aicordia activate <clave>', description: 'Activa la licencia del servidor.' },
      { command: '/aicordia link', description: 'Enlaza el puente MCP con tu agente.' },
      { command: '/aicordia mode safe', description: 'Activa jaula segura en plugins/.' },
      { command: '/aicordia undo', description: 'Revierte la última edición hecha.' },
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
          'Escritura permitida solo dentro de plugins/ con SnakeYAML OK',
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
          'Worker enrutador que valida licencias en tiempo constante y coordina sesiones mediante Durable Objects.',
      },
      {
        title: 'Jaula de rutas y YAML guard',
        description:
          'Bloquea archivos sensibles de configuración y valida sintaxis YAML antes de sobrescribir archivos reales.',
      },
      {
        title: 'Aprobaciones en tiempo real',
        description:
          'Solicita confirmación con botones clicables en el chat a operadores antes de ejecutar comandos o borrados críticos.',
      },
      {
        title: 'Licenciamiento comercial D1',
        description:
          'Planes single o network con límite estricto de instancias, resets mensuales y revocación inmediata vía WebSocket.',
      },
    ],
  },
];

export function getPluginBySlug(slug: string): PluginDefinition | undefined {
  return PLUGINS.find((plugin) => plugin.slug === slug);
}
