export type Locale = 'ru' | 'en';

export type NavTabId = 'terminal' | 'projects' | 'labs' | 'identity';

export type ProjectStatus = 'LIVE' | 'WIP' | 'PLANNED';

export interface ProjectEntry {
  index: string;
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  stack: readonly string[];
  url?: string;
  command?: string;
}

export interface LabEntry {
  id: string;
  title: string;
  status: 'WIP' | 'PLANNED';
  summary: string;
  focus: string;
}

export interface ArchitectureNote {
  heading: string;
  body: string;
}

export interface Dictionary {
  meta: {
    localeLabel: string;
    onlineBadge: string;
    clockLabel: string;
  };
  nav: Record<NavTabId, string>;
  terminal: {
    windowTitle: string;
    manifesto: string;
    inputPlaceholder: string;
    inputAriaLabel: string;
    quickCommandsLabel: string;
    autocompleteHint: string;
    runButtonLabel: string;
    entriesCountLabel: string;
    unknownCommandPrefix: string;
    unknownCommandHint: string;
    clearedNotice: string;
    helpTitle: string;
    commands: {
      help: string;
      poker: string;
      projects: string;
      labs: string;
      whoami: string;
      clear: string;
    };
  };
  flagship: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    highlightsTitle: string;
    highlights: readonly string[];
    openLiveCta: string;
    archNotesOpenCta: string;
    archNotesCloseCta: string;
    archSectionTitle: string;
    archNotes: readonly ArchitectureNote[];
    liveMetricStatus: string;
    liveMetricLatency: string;
    liveMetricRooms: string;
    liveMetricConnections: string;
  };
  projects: {
    header: string;
    subtitle: string;
    openAction: string;
    inspectAction: string;
    items: readonly ProjectEntry[];
  };
  labs: {
    header: string;
    subtitle: string;
    items: readonly LabEntry[];
  };
  identity: {
    header: string;
    role: string;
    bio: readonly string[];
    stackHeader: string;
    stackCategories: {
      backend: string;
      frontend: string;
      infra: string;
    };
    contactsHeader: string;
    githubLabel: string;
    telegramLabel: string;
    nodeLabel: string;
  };
  sidebar: {
    artTitle: string;
    artCaption: string;
    telemetryTitle: string;
    upstreamLabel: string;
    statusLabel: string;
    latencyLabel: string;
    roomsLabel: string;
    connectionsLabel: string;
    nodeBadgeLabel: string;
    lastCheckedLabel: string;
    refreshCta: string;
    quickLinksTitle: string;
    statuses: {
      online: string;
      degraded: string;
      offline: string;
      checking: string;
    };
  };
  phase2Reserved: {
    artPlaceholder: string;
    telemetryPlaceholder: string;
    badge: string;
  };
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  ru: {
    meta: {
      localeLabel: 'RU / EN',
      onlineBadge: 'ONLINE // MSK-1',
      clockLabel: 'UTC',
    },
    nav: {
      terminal: '[ 01 / ТЕРМИНАЛ ]',
      projects: '[ 02 / ПРОЕКТЫ ]',
      labs: '[ 03 / ЛАБА ]',
      identity: '[ 04 / ПРОФИЛЬ ]',
    },
    terminal: {
      windowTitle: '◆ sys // wiredaltgirl.xyz — interactive_shell',
      manifesto:
        'Личный R&D-хаб: реальные веб-сервисы, realtime-архитектура и прикладные эксперименты.',
      inputPlaceholder: 'Введите команду (help, poker, projects, labs, whoami, clear)...',
      inputAriaLabel: 'Командная строка терминала',
      quickCommandsLabel: 'БЫСТРЫЕ КОМАНДЫ:',
      autocompleteHint: 'Tab — автодополнение · ↑↓ — история',
      runButtonLabel: 'ВВОД ↵',
      entriesCountLabel: 'ЗАПИСЕЙ',
      unknownCommandPrefix: 'Неизвестная команда:',
      unknownCommandHint: 'Введите `help`, чтобы увидеть список доступных команд.',
      clearedNotice: 'История терминала очищена. Введите `help` или `poker`.',
      helpTitle: 'ДОСТУПНЫЕ КОМАНДЫ:',
      commands: {
        help: 'Показать список команд и краткую справку',
        poker: 'Флагманский проект: planningpoker.wiredaltgirl.xyz + живая телеметрия',
        projects: 'Реестр запущенных сервисов и текущих разработок',
        labs: 'Экспериментальные R&D-идеи в работе и в очереди',
        whoami: 'Коротко об авторе, рабочем стеке и контактах',
        clear: 'Очистить вывод терминала',
      },
    },
    flagship: {
      badge: 'FLAGSHIP // LIVE SYSTEM',
      title: 'planningpoker.wiredaltgirl.xyz',
      subtitle: 'Realtime Scrum Planning Poker с серверной проверкой состояния',
      description:
        'Инструмент оценки задач в реальном времени без регистрации и лишнего шума. Вся логика раунда, скрытия голосов и таймеров живёт на сервере — клиент получает ровно те данные, которые разрешены на текущем этапе.',
      highlightsTitle: 'КЛЮЧЕВЫЕ ИНЖЕНЕРНЫЕ РЕШЕНИЯ:',
      highlights: [
        'Zero Vote Leakage — до вскрытия карт сервер никогда не отправляет значения голосов в сокет, только флаг `hasVoted`.',
        'Server-Authoritative Auto-Reveal — автоматическое вскрытие и расчёт статистики выполняются строго на бэкенде.',
        'Simulated Demo Bots — локальные боты для одиночного тестирования с гарантированной очисткой таймеров при выходе.',
        'SVG QR Invites — генерация векторного QR-кода приглашения без тяжёлых сторонних зависимостей.',
        'Session Round History — фиксация итогов раундов в рамках сессии с быстрым сбросом на следующий тикет.',
      ],
      openLiveCta: '[ ОТКРЫТЬ ПРИЛОЖЕНИЕ ↗ ]',
      archNotesOpenCta: '[ АРХИТЕКТУРА ]',
      archNotesCloseCta: '[ СКРЫТЬ АРХИТЕКТУРУ ]',
      archSectionTitle: 'ТЕХНИЧЕСКИЙ РАЗБОР // VOTE HIDING & RECONNECT GRACE',
      archNotes: [
        {
          heading: '1. Серверная проекция состояния (Zero Vote Leakage)',
          body: 'Пока раунд находится в фазе голосования, комната хранит реальные карты только в памяти сервера. В событиях Socket.IO рассылается очищенная проекция: клиент видит список участников и булевый статус `hasVoted`, поэтому подсмотреть чужую оценку через DevTools или перехват WebSocket-фреймов невозможно.',
        },
        {
          heading: '2. Grace-период при переподключении (Reconnect Grace)',
          body: 'Краткий обрыв сети на мобильном или перезагрузка вкладки не выкидывают участника мгновенно. Сервер переводит слот в временное состояние ожидания с таймером очистки: если клиент возвращается с тем же токеном сессии в пределах окна, его голос и роль бесшовно восстанавливаются; по истечении таймера слот освобождается, а авто-вскрытие пересчитывается.',
        },
        {
          heading: '3. Контроль жизненного цикла демо-ботов',
          body: 'Каждый имитированный бот привязан к идентификатору комнаты и реестру активных `setTimeout`. При ручном сбросе раунда, отключении ботов или удалении пустой комнаты все отложенные таймеры отменяются, исключая утечки памяти и фантомные события.',
        },
      ],
      liveMetricStatus: 'СТАТУС',
      liveMetricLatency: 'ЗАДЕРЖКА',
      liveMetricRooms: 'КОМНАТЫ',
      liveMetricConnections: 'WS-СЕССИИ',
    },
    projects: {
      header: 'РЕЕСТР ПРОЕКТОВ // INDEX',
      subtitle: 'Рабочие системы в продакшене и активные сборки.',
      openAction: 'ОТКРЫТЬ ↗',
      inspectAction: 'ПОДРОБНЕЕ',
      items: [
        {
          index: '01',
          slug: 'planning-poker',
          title: 'planningpoker.wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'Realtime Planning Poker на Socket.IO и строгом TypeScript: скрытие голосов на уровне сервера, grace-реконнект, демо-боты и QR-инвайты.',
          stack: ['Node.js', 'Express', 'Socket.IO', 'TypeScript', 'React', 'Tailwind', 'Zod'],
          url: 'https://planningpoker.wiredaltgirl.xyz',
          command: 'poker',
        },
        {
          index: '02',
          slug: 'wiredaltgirl-hub',
          title: 'wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'Этот R&D-хаб: гибридный CLI-интерфейс в эстетике Wired OS, двуязычность RU/EN и кэшируемый бэкенд-прокси живой телеметрии.',
          stack: ['Node.js', 'Express 5', 'TypeScript', 'React', 'Vite', 'Tailwind'],
          url: 'https://wiredaltgirl.xyz',
          command: 'whoami',
        },
        {
          index: '03',
          slug: 'next-experiment',
          title: 'next_experiment',
          status: 'WIP',
          summary:
            'Следующий прикладной микросервис в проработке: фокус на наблюдаемости, минимальной задержке и чистом протоколе обмена.',
          stack: ['TypeScript', 'WebSockets', 'Telemetry'],
          command: 'labs',
        },
      ],
    },
    labs: {
      header: 'ЛАБОРАТОРИЯ // R&D PIPELINE',
      subtitle: 'Прототипы и исследовательские заметки без битых ссылок — всё в статусе разработки или планирования.',
      items: [
        {
          id: 'LAB-01',
          title: 'edge-telemetry-probe',
          status: 'WIP',
          summary:
            'Лёгкий демон для сбора p50/p95 задержек по HTTP и WebSocket-эндпоинтам личных сервисов с историей в кольцевом буфере.',
          focus: 'Observability / Low-overhead Node',
        },
        {
          id: 'LAB-02',
          title: 'crdt-scratchpad',
          status: 'PLANNED',
          summary:
            'Минималистичный совместный текстовый буфер для быстрых инженерных заметок с офлайн-слиянием и одноразовыми комнатами.',
          focus: 'CRDT / Conflict-free Sync',
        },
        {
          id: 'LAB-03',
          title: 'wired-svg-synth',
          status: 'PLANNED',
          summary:
            'Процедурный генератор векторных схем, сигнальных сеток и ASCII-диаграмм для технической документации и интерфейсов.',
          focus: 'Procedural SVG / Creative Coding',
        },
      ],
    },
    identity: {
      header: 'ИДЕНТИЧНОСТЬ // WHOAMI',
      role: 'Full-Stack Engineer & Creative Technologist',
      bio: [
        'Проектирую и довожу до продакшена небольшие, быстрые и предсказуемые веб-системы: от протокола на сервере до отзывчивого интерфейса.',
        'Предпочитаю явную серверную авторитативность, строгую типизацию, минимальный вес бандла и интерфейсы, в которых визуальный стиль помогает читать данные, а не мешает им.',
      ],
      stackHeader: 'РАБОЧИЙ СТЕК (БЕЗ ПРОЦЕНТОВ):',
      stackCategories: {
        backend: 'Backend & Realtime',
        frontend: 'Frontend & UI',
        infra: 'Infra & Runtime',
      },
      contactsHeader: 'КАНАЛЫ СВЯЗИ:',
      githubLabel: 'GitHub',
      telegramLabel: 'Telegram',
      nodeLabel: 'Узел деплоя',
    },
    sidebar: {
      artTitle: 'art // wired_node.asc',
      artCaption: 'SIGNAL LAYER // 60FPS VECTOR WIREFRAME',
      telemetryTitle: 'net // live_telemetry',
      upstreamLabel: 'АПСТРИМ',
      statusLabel: 'СОСТОЯНИЕ',
      latencyLabel: 'ПИНГ',
      roomsLabel: 'АКТИВНЫЕ КОМНАТЫ',
      connectionsLabel: 'WS-ПОДКЛЮЧЕНИЯ',
      nodeBadgeLabel: 'УЗЕЛ',
      lastCheckedLabel: 'ПРОВЕРЕНО',
      refreshCta: '[ ОБНОВИТЬ ]',
      quickLinksTitle: 'БЫСТРЫЕ ССЫЛКИ',
      statuses: {
        online: 'ONLINE',
        degraded: 'DEGRADED',
        offline: 'OFFLINE',
        checking: 'ПРОВЕРКА...',
      },
    },
    phase2Reserved: {
      badge: 'PHASE 3 // SLOT RESERVED',
      artPlaceholder: 'Векторная сцена wired_node.asc (60fps) будет подключена в Фазе 3.',
      telemetryPlaceholder: 'Панель live-телеметрии и быстрых ссылок будет подключена в Фазе 3.',
    },
  },

  en: {
    meta: {
      localeLabel: 'RU / EN',
      onlineBadge: 'ONLINE // MSK-1',
      clockLabel: 'UTC',
    },
    nav: {
      terminal: '[ 01 / TERMINAL ]',
      projects: '[ 02 / PROJECTS ]',
      labs: '[ 03 / LABS ]',
      identity: '[ 04 / IDENTITY ]',
    },
    terminal: {
      windowTitle: '◆ sys // wiredaltgirl.xyz — interactive_shell',
      manifesto:
        'Personal R&D hub: live web systems, realtime architecture, and focused engineering experiments.',
      inputPlaceholder: 'Type a command (help, poker, projects, labs, whoami, clear)...',
      inputAriaLabel: 'Interactive terminal command input',
      quickCommandsLabel: 'QUICK COMMANDS:',
      autocompleteHint: 'Tab to autocomplete · ↑↓ history',
      runButtonLabel: 'RUN ↵',
      entriesCountLabel: 'ENTRIES',
      unknownCommandPrefix: 'Unknown command:',
      unknownCommandHint: 'Type `help` to list available commands.',
      clearedNotice: 'Terminal history cleared. Run `help` or `poker`.',
      helpTitle: 'AVAILABLE COMMANDS:',
      commands: {
        help: 'List available commands and usage notes',
        poker: 'Flagship project: planningpoker.wiredaltgirl.xyz + live telemetry',
        projects: 'Index of live deployments and active builds',
        labs: 'Experimental R&D pipeline (WIP and planned)',
        whoami: 'Concise engineering profile, stack, and contact links',
        clear: 'Clear terminal output history',
      },
    },
    flagship: {
      badge: 'FLAGSHIP // LIVE SYSTEM',
      title: 'planningpoker.wiredaltgirl.xyz',
      subtitle: 'Server-authoritative realtime Scrum Planning Poker',
      description:
        'Zero-signup realtime estimation tool built for low-friction engineering sessions. Round state, vote masking, and reveal timers live strictly on the server so clients only ever receive data permitted for the active phase.',
      highlightsTitle: 'KEY ARCHITECTURAL HIGHLIGHTS:',
      highlights: [
        'Zero Vote Leakage — before reveal, raw vote values never leave the server; clients only receive a boolean `hasVoted` marker.',
        'Server-Authoritative Auto-Reveal — consensus reveal and round summaries are computed exclusively on the backend.',
        'Simulated Demo Bots — built-in bots for solo testing with deterministic timer cleanup on room reset or teardown.',
        'SVG QR Invites — crisp inline vector QR invites generated without bloated client dependencies.',
        'Session Round History — in-session log of completed estimation rounds with instant reset for the next ticket.',
      ],
      openLiveCta: '[ OPEN LIVE APP ↗ ]',
      archNotesOpenCta: '[ ARCHITECTURE NOTES ]',
      archNotesCloseCta: '[ HIDE ARCHITECTURE ]',
      archSectionTitle: 'TECHNICAL BREAKDOWN // VOTE HIDING & RECONNECT GRACE',
      archNotes: [
        {
          heading: '1. Server-Side State Projection (Zero Vote Leakage)',
          body: 'During the voting phase, raw selections stay strictly in server memory. Socket.IO broadcasts a sanitized projection containing participant metadata and a boolean `hasVoted` flag—inspecting DevTools or WebSocket frames cannot leak unrevealed votes.',
        },
        {
          heading: '2. Reconnect Grace Periods',
          body: 'Brief mobile network drops or tab reloads do not evict a participant immediately. The server marks the seat as temporarily disconnected with a bounded grace timer: returning with the same session token restores the seat and vote seamlessly, while expiry cleans up the seat and re-evaluates auto-reveal.',
        },
        {
          heading: '3. Deterministic Demo Bot Timer Cleanup',
          body: 'Every simulated bot tracks its scheduled `setTimeout` handles per room. Manual round resets, bot toggles, or empty-room garbage collection cancel all pending timers immediately, preventing memory leaks and phantom state transitions.',
        },
      ],
      liveMetricStatus: 'STATUS',
      liveMetricLatency: 'LATENCY',
      liveMetricRooms: 'ROOMS',
      liveMetricConnections: 'WS CONNS',
    },
    projects: {
      header: 'PROJECT INDEX // DEPLOYMENTS',
      subtitle: 'Live production systems and active engineering work.',
      openAction: 'OPEN ↗',
      inspectAction: 'INSPECT',
      items: [
        {
          index: '01',
          slug: 'planning-poker',
          title: 'planningpoker.wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'Realtime Planning Poker built with Socket.IO and strict TypeScript: server-side vote hiding, reconnect grace periods, demo bots, and SVG QR invites.',
          stack: ['Node.js', 'Express', 'Socket.IO', 'TypeScript', 'React', 'Tailwind', 'Zod'],
          url: 'https://planningpoker.wiredaltgirl.xyz',
          command: 'poker',
        },
        {
          index: '02',
          slug: 'wiredaltgirl-hub',
          title: 'wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'This R&D hub: Wired OS hybrid CLI interface, full RU/EN bilingual support, and a cached Express 5 live telemetry proxy.',
          stack: ['Node.js', 'Express 5', 'TypeScript', 'React', 'Vite', 'Tailwind'],
          url: 'https://wiredaltgirl.xyz',
          command: 'whoami',
        },
        {
          index: '03',
          slug: 'next-experiment',
          title: 'next_experiment',
          status: 'WIP',
          summary:
            'Next focused microservice currently in design: centered on observability, low latency, and clean wire protocols.',
          stack: ['TypeScript', 'WebSockets', 'Telemetry'],
          command: 'labs',
        },
      ],
    },
    labs: {
      header: 'LABS // R&D PIPELINE',
      subtitle: 'Active prototypes and scoped ideas—no dead links, only honest build statuses.',
      items: [
        {
          id: 'LAB-01',
          title: 'edge-telemetry-probe',
          status: 'WIP',
          summary:
            'Lightweight probe collecting p50/p95 HTTP and WebSocket latency metrics for personal nodes inside a fixed-size ring buffer.',
          focus: 'Observability / Low-overhead Node',
        },
        {
          id: 'LAB-02',
          title: 'crdt-scratchpad',
          status: 'PLANNED',
          summary:
            'Minimal collaborative engineering scratchpad with offline merge semantics and ephemeral room lifecycles.',
          focus: 'CRDT / Conflict-free Sync',
        },
        {
          id: 'LAB-03',
          title: 'wired-svg-synth',
          status: 'PLANNED',
          summary:
            'Procedural generator for wireframe topology diagrams, signal waves, and technical SVG illustrations.',
          focus: 'Procedural SVG / Creative Coding',
        },
      ],
    },
    identity: {
      header: 'IDENTITY // WHOAMI',
      role: 'Full-Stack Engineer & Creative Technologist',
      bio: [
        'I design and ship compact, reliable web systems end to end—from server-authoritative realtime protocols to crisp, responsive frontends.',
        'I care about strict types, predictable failure modes, lean bundles, and distinctive interfaces where visual direction supports readability rather than getting in the way.',
      ],
      stackHeader: 'WORKING STACK (NO FAKE PERCENTAGES):',
      stackCategories: {
        backend: 'Backend & Realtime',
        frontend: 'Frontend & UI',
        infra: 'Infra & Runtime',
      },
      contactsHeader: 'DIRECT LINKS:',
      githubLabel: 'GitHub',
      telegramLabel: 'Telegram',
      nodeLabel: 'Deployment Node',
    },
    sidebar: {
      artTitle: 'art // wired_node.asc',
      artCaption: 'SIGNAL LAYER // 60FPS VECTOR WIREFRAME',
      telemetryTitle: 'net // live_telemetry',
      upstreamLabel: 'UPSTREAM',
      statusLabel: 'STATE',
      latencyLabel: 'LATENCY',
      roomsLabel: 'ACTIVE ROOMS',
      connectionsLabel: 'WS CONNECTIONS',
      nodeBadgeLabel: 'NODE',
      lastCheckedLabel: 'CHECKED',
      refreshCta: '[ REFRESH ]',
      quickLinksTitle: 'QUICK LINKS',
      statuses: {
        online: 'ONLINE',
        degraded: 'DEGRADED',
        offline: 'OFFLINE',
        checking: 'CHECKING...',
      },
    },
    phase2Reserved: {
      badge: 'PHASE 3 // SLOT RESERVED',
      artPlaceholder: 'Animated 60fps vector wireframe wired_node.asc lands in Phase 3.',
      telemetryPlaceholder: 'Live telemetry widget & quick links panel lands in Phase 3.',
    },
  },
};
