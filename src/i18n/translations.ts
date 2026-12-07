export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  es: {
    // Navbar
    'nav.home': 'Inicio',
    'nav.plugins': 'Plugins',
    'nav.about': 'Estudio',
    'nav.wikis': 'Wikis',
    'nav.search': 'Buscar',
    'nav.searchAria': 'Abrir buscador rápido de plugins y wikis',
    'nav.openMenu': 'Abrir menú de navegación',
    'nav.themeDark': 'Oscuro',
    'nav.themeLight': 'Claro',
    'nav.themeAria': 'Cambiar apariencia visual entre tema oscuro y claro',
    'nav.langAria': 'Cambiar idioma entre español e inglés',
    'nav.skip': 'Saltar al contenido principal',

    // Section 1: Studio Hero
    'hero.badge': 'Estudio de desarrollo para Minecraft',
    'hero.title': 'Primexis Studios',
    'hero.subtitle':
      'Creamos plugins elegantes, rápidos y claros que moldean tu servidor de Minecraft sin caos.',
    'hero.ctaCatalog': 'Explorar plugins',
    'hero.ctaWikis': 'Ver documentación',
    'hero.scrollCue': 'Desliza para descubrir',

    // Section 2: Catalogo de Productos
    'catalog.eyebrow': 'Nuestros productos',
    'catalog.heading': 'Nuestros plugins',
    'catalog.lead':
      'Haz clic en cualquier producto para abrir su wiki oficial y empezar en minutos.',
    'catalog.allLink': 'Ver catálogo completo',
    'catalog.openWiki': 'Ir a la wiki',
    'catalog.viewDetails': 'Ver ficha',

    // Section 3: Informacion sobre Primexis
    'about.eyebrow': 'Sobre Primexis Studios',
    'about.heading': 'Construimos con el orden de una colonia',
    'about.lead':
      'Como las hormigas que nos representan, diseñamos y moldeamos cada pieza con precisión y calma. Creamos plugins fiables, ligeros y fáciles de usar para comunidades de Minecraft en Paper, Spigot, Purpur y Folia, sin menús confusos ni desorden.',
    'about.p1Title': 'Sencillez para tu comunidad',
    'about.p1Desc':
      'Menús intuitivos, mensajes bilingües nativos en español e inglés y comandos limpios para administradores y jugadores.',
    'about.p2Title': 'Rendimiento real',
    'about.p2Desc':
      'Consultas asíncronas sobre SQLite WAL, MySQL o Cloudflare D1 para proteger los TPS de tu servidor en todo momento.',
    'about.p3Title': 'Guías y soporte directo',
    'about.p3Desc':
      'Cada plugin cuenta con su propia wiki paso a paso, alertas configurables en Discord y ayuda directa del estudio.',
    'about.stat1Value': '3 Plugins',
    'about.stat1Label': 'En producción',
    'about.stat2Value': '1.21+',
    'about.stat2Label': 'Compatibilidad Minecraft',
    'about.stat3Value': 'ES · EN',
    'about.stat3Label': 'Idiomas nativos',
    'about.stat4Value': 'Discord',
    'about.stat4Label': 'Soporte directo',
    'about.ctaContact': 'Contactar al estudio',
    'about.ctaDiscord': 'Soporte en Discord',

    // Footer & Discord
    'footer.tagline':
      'Estudio de ingeniería y plugins modulares para comunidades y servidores de Minecraft.',
    'footer.plugins': 'Plugins',
    'footer.catalogAll': 'Catálogo completo',
    'footer.docs': 'Documentación',
    'footer.docsCenter': 'Centro de wikis',
    'footer.legal': 'Estudio y legal',
    'footer.contact': 'Contacto técnico',
    'footer.privacy': 'Política de privacidad',
    'footer.terms': 'Términos de licencia',
    'footer.rights': 'Primexis Studios. Todos los derechos reservados.',
    'footer.updated': 'Compatible con Paper, Spigot, Purpur y Folia',
    'discord.label': 'Soporte Discord',
    'discord.aria': 'Unirse al servidor de Discord de soporte de Primexis Studios',

    // Contact Drawer
    'drawer.heading': 'Hablemos',
    'drawer.sub': 'Cuéntanos sobre tu servidor, plugin o integración.',
    'drawer.name': 'Nombre',
    'drawer.namePlaceholder': 'Tu nombre o nick',
    'drawer.email': 'Correo',
    'drawer.message': 'Mensaje',
    'drawer.messagePlaceholder': '¿En qué podemos ayudarte?',
    'drawer.submit': 'Enviar mensaje',
    'drawer.discordJoin': 'Entrar al Discord oficial',
    'drawer.successTitle': 'Mensaje listo para enviarse.',
    'drawer.successDesc':
      'Abre tu cliente de correo con los datos precargados para enviarlo directo al equipo del estudio.',
    'drawer.openMail': 'Abrir en correo',
    'drawer.writeAnother': 'Escribir otro mensaje',

    // Command Palette
    'command.placeholder': 'Buscar EnterpriseCore, TradeRoutes, Aicordia, comandos o YAML...',
    'command.emptyTitle': 'Sin resultados para esa búsqueda',
    'command.emptyDesc': 'Prueba buscar EnterpriseCore, TradeRoutes, Aicordia, YAML o Cloudflare D1.',
    'command.navHint': 'Navega con flechas y Enter',
    'command.closeAria': 'Cerrar buscador',

    // Plugins & Wiki Pages
    'plugins.eyebrow': 'Catálogo del estudio',
    'plugins.heading': 'Plugins para servidores de Minecraft',
    'plugins.lead':
      'Selecciona cualquier plugin para explorar sus sistemas o abrir directamente su wiki.',
    'plugins.searchPlaceholder': 'Buscar por nombre o función...',
    'plugins.allCategory': 'Todos',
    'plugins.emptyTitle': 'Sin coincidencias en el catálogo',
    'plugins.emptyDesc':
      'Ningún plugin coincide con el filtro o texto buscado. Restablece la vista para explorar todos los módulos disponibles.',
    'plugins.resetFilters': 'Mostrar todos los plugins',
    'plugins.mainCommands': 'Comandos principales',
    'plugins.requirements': 'Requisitos e integraciones',
    'plugins.compatible': 'Integraciones compatibles',
    'plugins.wikiChapters': 'Capítulos de la wiki',
    'plugins.wikiIndex': 'Índice de esta wiki',
    'plugins.readGuide': 'Leer guía',

    'wiki.eyebrow': 'Documentación oficial',
    'wiki.heading': 'Wikis técnicas por plugin',
    'wiki.lead': 'Guías paso a paso para usuarios, administradores y desarrolladores.',
    'wiki.searchPlaceholder': 'Buscar artículos por tema, comando o YAML (pulsa /)...',
    'wiki.updatedLabel': 'Actualizado',
    'wiki.prevChapter': 'Capítulo anterior',
    'wiki.nextChapter': 'Siguiente capítulo',
    'wiki.onThisPage': 'En esta página',
    'wiki.noSubsections': 'Artículo directo sin subsecciones adicionales.',
    'wiki.techSheet': 'Ficha técnica',
    'wiki.readChapter': 'Leer capítulo',
    'wiki.openChapter': 'Abrir capítulo',
    'wiki.startReading': 'Comenzar lectura',
    'wiki.emptyTitle': 'Sin artículos coincidentes',
    'wiki.emptyDesc': 'Prueba con otro término como instalación, comandos, YAML, SQLite o Cloudflare.',
    'wiki.resetSearch': 'Ver todas las guías',
    'wiki.backHome': 'Volver al inicio',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.plugins': 'Plugins',
    'nav.about': 'Studio',
    'nav.wikis': 'Wikis',
    'nav.search': 'Search',
    'nav.searchAria': 'Open quick search for plugins and wikis',
    'nav.openMenu': 'Open navigation menu',
    'nav.themeDark': 'Dark',
    'nav.themeLight': 'Light',
    'nav.themeAria': 'Switch visual theme between dark and light',
    'nav.langAria': 'Switch language between Spanish and English',
    'nav.skip': 'Skip to main content',

    // Section 1: Studio Hero
    'hero.badge': 'Minecraft Development Studio',
    'hero.title': 'Primexis Studios',
    'hero.subtitle':
      'We craft elegant, fast, and clear plugins that shape your Minecraft server without chaos.',
    'hero.ctaCatalog': 'Explore plugins',
    'hero.ctaWikis': 'Read wikis',
    'hero.scrollCue': 'Scroll to explore',

    // Section 2: Product Catalog
    'catalog.eyebrow': 'Our products',
    'catalog.heading': 'Our plugins',
    'catalog.lead':
      'Select any product to open its official wiki and get started in minutes.',
    'catalog.allLink': 'View full catalog',
    'catalog.openWiki': 'Open wiki',
    'catalog.viewDetails': 'Details',

    // Section 3: About Primexis
    'about.eyebrow': 'About Primexis Studios',
    'about.heading': 'Built with the order of a colony',
    'about.lead':
      'Like the ants that represent us, we design and assemble every feature with quiet precision. We craft reliable, lightweight, and approachable plugins for Minecraft communities on Paper, Spigot, Purpur, and Folia without clutter or chaos.',
    'about.p1Title': 'Simplicity for players',
    'about.p1Desc':
      'Intuitive menus, native Spanish and English localization, and clean commands built for everyday server owners.',
    'about.p2Title': 'Real performance',
    'about.p2Desc':
      'Asynchronous SQLite WAL, MySQL, and Cloudflare D1 workflows designed to protect server TPS at scale.',
    'about.p3Title': 'Guides & direct support',
    'about.p3Desc':
      'Every plugin includes a dedicated step by step wiki, Discord webhook alerts, and direct support from our team.',
    'about.stat1Value': '3 Plugins',
    'about.stat1Label': 'Production ready',
    'about.stat2Value': '1.21+',
    'about.stat2Label': 'Minecraft support',
    'about.stat3Value': 'ES · EN',
    'about.stat3Label': 'Native locales',
    'about.stat4Value': 'Discord',
    'about.stat4Label': 'Direct support',
    'about.ctaContact': 'Contact studio',
    'about.ctaDiscord': 'Discord support',

    // Footer & Discord
    'footer.tagline':
      'Software studio building modular systems and clear tools for Minecraft servers.',
    'footer.plugins': 'Plugins',
    'footer.catalogAll': 'Full catalog',
    'footer.docs': 'Documentation',
    'footer.docsCenter': 'Wiki hub',
    'footer.legal': 'Studio & legal',
    'footer.contact': 'Technical support',
    'footer.privacy': 'Privacy policy',
    'footer.terms': 'License terms',
    'footer.rights': 'Primexis Studios. All rights reserved.',
    'footer.updated': 'Compatible with Paper, Spigot, Purpur, and Folia',
    'discord.label': 'Discord Support',
    'discord.aria': 'Join the official Primexis Studios Discord support server',

    // Contact Drawer
    'drawer.heading': 'Let us talk',
    'drawer.sub': 'Tell us about your Minecraft server, plugin needs, or custom integration.',
    'drawer.name': 'Name',
    'drawer.namePlaceholder': 'Your name or handle',
    'drawer.email': 'Email',
    'drawer.message': 'Message',
    'drawer.messagePlaceholder': 'How can we help?',
    'drawer.submit': 'Send message',
    'drawer.discordJoin': 'Join official Discord',
    'drawer.successTitle': 'Message ready to send.',
    'drawer.successDesc':
      'Open your email client with prefilled details to deliver your message straight to our studio team.',
    'drawer.openMail': 'Open in mail app',
    'drawer.writeAnother': 'Write another message',

    // Command Palette
    'command.placeholder': 'Search EnterpriseCore, TradeRoutes, Aicordia, commands, or YAML...',
    'command.emptyTitle': 'No matching results',
    'command.emptyDesc': 'Try searching EnterpriseCore, TradeRoutes, Aicordia, YAML, or Cloudflare D1.',
    'command.navHint': 'Navigate with arrow keys and Enter',
    'command.closeAria': 'Close search',

    // Plugins & Wiki Pages
    'plugins.eyebrow': 'Studio catalog',
    'plugins.heading': 'Plugins for Minecraft servers',
    'plugins.lead': 'Select any plugin to inspect its features or jump straight into its official wiki.',
    'plugins.searchPlaceholder': 'Filter by name or capability...',
    'plugins.allCategory': 'All',
    'plugins.emptyTitle': 'No catalog matches',
    'plugins.emptyDesc':
      'No plugin matches the active category or query. Reset filters to view all modules.',
    'plugins.resetFilters': 'Show all plugins',
    'plugins.mainCommands': 'Main commands',
    'plugins.requirements': 'Requirements & integrations',
    'plugins.compatible': 'Compatible integrations',
    'plugins.wikiChapters': 'Wiki chapters',
    'plugins.wikiIndex': 'Wiki index',
    'plugins.readGuide': 'Read guide',

    'wiki.eyebrow': 'Official documentation',
    'wiki.heading': 'Technical wikis by plugin',
    'wiki.lead': 'Step by step guides for players, server admins, and plugin developers.',
    'wiki.searchPlaceholder': 'Search chapters by topic, command, or YAML (press /)...',
    'wiki.updatedLabel': 'Updated',
    'wiki.prevChapter': 'Previous chapter',
    'wiki.nextChapter': 'Next chapter',
    'wiki.onThisPage': 'On this page',
    'wiki.noSubsections': 'Direct article without additional subsections.',
    'wiki.techSheet': 'Tech specs',
    'wiki.readChapter': 'Read chapter',
    'wiki.openChapter': 'Open chapter',
    'wiki.startReading': 'Start reading',
    'wiki.emptyTitle': 'No matching articles',
    'wiki.emptyDesc': 'Try another keyword like installation, commands, YAML, SQLite, or Cloudflare.',
    'wiki.resetSearch': 'Show all guides',
    'wiki.backHome': 'Back to home',
  },
};
