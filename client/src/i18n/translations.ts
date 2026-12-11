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
    ttyTag: string;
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
    liveTag: string;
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
    stackGroups: readonly {
      label: string;
      items: readonly string[];
    }[];
    contactsHeader: string;
    githubLabel: string;
    telegramLabel: string;
    nodeLabel: string;
  };
  sidebar: {
    artTitle: string;
    artCaption: string;
    artSubcaption: string;
    telemetryTitle: string;
    upstreamLabel: string;
    statusLabel: string;
    latencyLabel: string;
    roomsLabel: string;
    connectionsLabel: string;
    nodeBadgeLabel: string;
    lastCheckedLabel: string;
    refreshCta: string;
    topologyLabels: {
      client: string;
      edge: string;
      poker: string;
      sockets: string;
    };
    dspTitle: string;
    synthOffCta: string;
    synthOnCta: string;
    dspModeIdle: string;
    dspModeAudio: string;
    quickLinksTitle: string;
    statuses: {
      online: string;
      degraded: string;
      offline: string;
      checking: string;
    };
  };
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  ru: {
    meta: {
      localeLabel: 'RU / EN',
      onlineBadge: 'SYNCED // LAYER-07',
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
      ttyTag: 'TTY-07',
      manifesto:
        'Ночные эксперименты на стыке real-time систем и эстетики ранней Сети.',
      inputPlaceholder: 'введите команду (help, poker, projects, labs, whoami, clear)...',
      inputAriaLabel: 'Командная строка терминала',
      quickCommandsLabel: 'КОМАНДЫ:',
      autocompleteHint: 'Tab — дополнить · ↑↓ — история',
      runButtonLabel: 'ВВОД ↵',
      entriesCountLabel: 'ИСТОРИЯ',
      unknownCommandPrefix: 'Команда не найдена:',
      unknownCommandHint: 'Наберите `help`, чтобы открыть индекс доступных команд.',
      clearedNotice: 'Буфер оболочки очищен. Наберите `poker` или `help`.',
      helpTitle: 'ИНДЕКС КОМАНД ОБОЛОЧКИ:',
      commands: {
        help: 'Справка и список команд текущей сессии',
        poker: 'Активный узел: planningpoker.wiredaltgirl.xyz + живая телеметрия',
        projects: 'Реестр развёрнутых узлов и активных сборок',
        labs: 'Незавершённые прототипы и ночные R&D-наброски',
        whoami: 'Кто за консолью, рабочий инструментарий и прямые каналы связи',
        clear: 'Сбросить буфер вывода терминала',
      },
    },
    flagship: {
      badge: 'УЗЕЛ 01 // АКТИВНАЯ СИСТЕМА',
      liveTag: 'LIVE',
      title: 'planningpoker.wiredaltgirl.xyz',
      subtitle: 'Real-time Scrum Planning Poker с серверной авторитативностью',
      description:
        'Комнаты для командной оценки без регистраций, трекеров и лишних экранов. Вся машина состояний раунда, скрытие карт и таймеры живут на сервере — браузер получает только очищенную проекцию.',
      highlightsTitle: 'ИНЖЕНЕРНЫЕ ДЕТАЛИ:',
      highlights: [
        'Zero Vote Leakage — до вскрытия сервер физически не шлёт значения голосов в сокет, только булевый маркер `hasVoted`.',
        'Server-Authoritative Auto-Reveal — авто-вскрытие и статистика раунда считаются строго на бэкенде.',
        'Simulated Demo Bots — локальные боты для одиночной обкатки с гарантированной зачисткой таймеров.',
        'SVG QR Invites — векторный QR-инвайт на лету без тяжёлых клиентских библиотек.',
        'Session Round History — лента завершённых раундов в рамках сессии с мгновенным сбросом на следующую задачу.',
      ],
      openLiveCta: '[ ОТКРЫТЬ ПРИЛОЖЕНИЕ ↗ ]',
      archNotesOpenCta: '[ АРХИТЕКТУРА ]',
      archNotesCloseCta: '[ СКРЫТЬ АРХИТЕКТУРУ ]',
      archSectionTitle: 'ЗАМЕТКИ ПО ПРОТОКОЛУ // VOTE HIDING & RECONNECT GRACE',
      archNotes: [
        {
          heading: '1. Серверная проекция (Zero Vote Leakage)',
          body: 'Пока раунд открыт, выбранные карты хранятся исключительно в памяти сервера. В события Socket.IO уходит очищенная проекция: список участников и флаг `hasVoted`. Ни DevTools, ни перехват WebSocket-фреймов не покажут чужую оценку до официального вскрытия.',
        },
        {
          heading: '2. Grace-период при переподключении (Reconnect Grace)',
          body: 'Мобильный дроп сети или F5 не выкидывают участника из комнаты мгновенно. Сервер переводит слот в режим ожидания с ограниченным таймером: при возврате с тем же токеном сессии голос и роль восстанавливаются без швов, а по истечении окна слот освобождается и авто-вскрытие пересчитывается.',
        },
        {
          heading: '3. Детерминированная очистка таймеров демо-ботов',
          body: 'Каждый имитированный бот привязан к реестру активных `setTimeout` своей комнаты. При сбросе раунда, отключении ботов или удалении пустой комнаты все отложенные таймеры немедленно отменяются — никаких утечек и фантомных голосов.',
        },
      ],
      liveMetricStatus: 'СТАТУС',
      liveMetricLatency: 'ПИНГ',
      liveMetricRooms: 'КОМНАТЫ',
      liveMetricConnections: 'СОКЕТЫ',
    },
    projects: {
      header: 'ИНДЕКС УЗЛОВ // DEPLOYMENTS',
      subtitle: 'Живые системы в сети и сборки в активной работе.',
      openAction: 'ОТКРЫТЬ ↗',
      inspectAction: 'РАЗВЕРНУТЬ',
      items: [
        {
          index: '01',
          slug: 'planning-poker',
          title: 'planningpoker.wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'Real-time Planning Poker на Socket.IO и строгом TypeScript: скрытие голосов на сервере, reconnect grace, демо-боты и SVG QR-инвайты.',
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
            'Эта консоль: оболочка Wired OS с гибридным CLI, процедурной сетевой графикой, Web Audio синтезом и кэшируемым прокси телеметрии.',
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
            'Следующий сетевой микросервис на стадии проектирования: минимальный оверхед, чистый бинарный/JSON-протокол и живая телеметрия.',
          stack: ['TypeScript', 'WebSockets', 'Telemetry'],
          command: 'labs',
        },
      ],
    },
    labs: {
      header: 'ЛАБОРАТОРИЯ // R&D PIPELINE',
      subtitle: 'Ночные прототипы и идеи в очереди — без мёртвых ссылок, только честные статусы.',
      items: [
        {
          id: 'LAB-01',
          title: 'edge-telemetry-probe',
          status: 'WIP',
          summary:
            'Компактный демон для замера p50/p95 задержек HTTP и WebSocket на личных узлах с хранением истории в кольцевом буфере.',
          focus: 'Observability / Low-overhead Node',
        },
        {
          id: 'LAB-02',
          title: 'crdt-scratchpad',
          status: 'PLANNED',
          summary:
            'Эфемерный совместный текстовый буфер для быстрых инженерных черновиков с офлайн-слиянием и автоудалением комнат.',
          focus: 'CRDT / Conflict-free Sync',
        },
        {
          id: 'LAB-03',
          title: 'wired-svg-synth',
          status: 'PLANNED',
          summary:
            'Процедурный генератор векторных топологий, линий электропередач и осциллограмм для веба и технической документации.',
          focus: 'Procedural SVG / Creative Coding',
        },
      ],
    },
    identity: {
      header: 'ИДЕНТИЧНОСТЬ // WHOAMI',
      role: 'Веб-разработка и real-time эксперименты',
      bio: [
        'В начале пути в веб-разработке. Сейчас погружаюсь в бэкенд, пробую нейронки в реальной разработке и собираю живые real-time пет-проекты.',
        'Этот сайт — моя цифровая песочница и точка сборки для всего, что я делаю.',
      ],
      stackHeader: 'ИНСТРУМЕНТАРИЙ (БЕЗ ФЕЙКОВЫХ ПРОЦЕНТОВ):',
      stackGroups: [
        {
          label: 'База и универ',
          items: ['Python', 'C++', 'Java', 'Go (база)', 'SQL', 'Arch Linux', 'Git'],
        },
        {
          label: 'Пет-проекты (с AI-агентами)',
          items: ['TypeScript', 'Node.js', 'Express', 'Socket.IO', 'React', 'Tailwind CSS'],
        },
      ],
      contactsHeader: 'ПРЯМЫЕ КАНАЛЫ:',
      githubLabel: 'GitHub',
      telegramLabel: 'Telegram',
      nodeLabel: 'Узел',
    },
    sidebar: {
      artTitle: '◆ art // wired_wireframe.asc',
      artCaption: 'CLOSE THE WORLD // OPEN THE NEXT',
      artSubcaption: 'СЛОЙ 07 · ЛИНИИ ЭЛЕКТРОПЕРЕДАЧ',
      telemetryTitle: '◆ net // live_telemetry',
      upstreamLabel: 'АПСТРИМ',
      statusLabel: 'СТАТУС',
      latencyLabel: 'ПИНГ',
      roomsLabel: 'КОМНАТЫ',
      connectionsLabel: 'СОКЕТЫ',
      nodeBadgeLabel: 'УЗЕЛ',
      lastCheckedLabel: 'ПРОВЕРЕНО',
      refreshCta: '[ ОБНОВИТЬ ]',
      topologyLabels: {
        client: 'CLI',
        edge: 'LAYER-07',
        poker: 'POKER',
        sockets: 'WS',
      },
      dspTitle: '◆ dsp // signal_freq.bin',
      synthOffCta: '[ СИНТ: ВЫКЛ ]',
      synthOnCta: '[ СИНТ: ВКЛ ]',
      dspModeIdle: 'НЕСУЩАЯ // GPU СПЕКТР 60FPS',
      dspModeAudio: 'WEB AUDIO // 55HZ HUM ACTIVE',
      quickLinksTitle: 'ПРЯМЫЕ УЗЛЫ',
      statuses: {
        online: 'ONLINE',
        degraded: 'DEGRADED',
        offline: 'OFFLINE',
        checking: 'СИНХРО...',
      },
    },
  },

  en: {
    meta: {
      localeLabel: 'RU / EN',
      onlineBadge: 'SYNCED // LAYER-07',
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
      ttyTag: 'TTY-07',
      manifesto:
        'Late-night experiments at the intersection of real-time systems and early Net aesthetics.',
      inputPlaceholder: 'type a command (help, poker, projects, labs, whoami, clear)...',
      inputAriaLabel: 'Interactive terminal command input',
      quickCommandsLabel: 'COMMANDS:',
      autocompleteHint: 'Tab to autocomplete · ↑↓ history',
      runButtonLabel: 'RUN ↵',
      entriesCountLabel: 'HISTORY',
      unknownCommandPrefix: 'Command not found:',
      unknownCommandHint: 'Run `help` to inspect the command index.',
      clearedNotice: 'Shell buffer cleared. Run `poker` or `help`.',
      helpTitle: 'SHELL COMMAND INDEX:',
      commands: {
        help: 'Display session command index and shortcuts',
        poker: 'Active node: planningpoker.wiredaltgirl.xyz + live telemetry',
        projects: 'Registry of deployed systems and active builds',
        labs: 'Unfinished prototypes and late-night R&D sketches',
        whoami: 'Operator notes, working toolchain, and direct channels',
        clear: 'Clear terminal output buffer',
      },
    },
    flagship: {
      badge: 'NODE 01 // ACTIVE SYSTEM',
      liveTag: 'LIVE',
      title: 'planningpoker.wiredaltgirl.xyz',
      subtitle: 'Server-authoritative real-time Scrum Planning Poker',
      description:
        'Zero-signup estimation rooms stripped of bloat and tracking noise. Round state machines, vote masking, and reveal timers run exclusively on the server—browsers only ever receive sanitized projections.',
      highlightsTitle: 'ENGINEERING NOTES:',
      highlights: [
        'Zero Vote Leakage — unrevealed vote values never leave server memory; sockets only emit a boolean `hasVoted` signal.',
        'Server-Authoritative Auto-Reveal — consensus reveal and round statistics are calculated strictly on the backend.',
        'Simulated Demo Bots — built-in bots for solo testing with deterministic timer cleanup on room reset or teardown.',
        'SVG QR Invites — inline vector QR codes generated on the fly with zero bloated client libraries.',
        'Session Round History — live in-session round log with instant reset for the next ticket.',
      ],
      openLiveCta: '[ OPEN LIVE APP ↗ ]',
      archNotesOpenCta: '[ ARCHITECTURE NOTES ]',
      archNotesCloseCta: '[ HIDE ARCHITECTURE ]',
      archSectionTitle: 'PROTOCOL BREAKDOWN // VOTE HIDING & RECONNECT GRACE',
      archNotes: [
        {
          heading: '1. Server-Side Projection (Zero Vote Leakage)',
          body: 'While voting is open, raw cards remain strictly in server memory. Socket.IO broadcasts a sanitized view containing participant metadata and a boolean `hasVoted` flag—neither DevTools nor WebSocket frame inspection can leak unrevealed votes.',
        },
        {
          heading: '2. Reconnect Grace Periods',
          body: 'Transient mobile dropouts or tab reloads do not evict a seat immediately. The server places the seat into a bounded grace window: reconnecting with the same session token restores vote and role seamlessly, while timeout expiry frees the seat and re-evaluates auto-reveal.',
        },
        {
          heading: '3. Deterministic Demo Bot Timer Cleanup',
          body: 'Each simulated bot registers its pending `setTimeout` handles against its room. Manual resets, bot toggles, or empty-room garbage collection cancel all active timers immediately—no memory leaks or phantom state transitions.',
        },
      ],
      liveMetricStatus: 'STATUS',
      liveMetricLatency: 'LATENCY',
      liveMetricRooms: 'ROOMS',
      liveMetricConnections: 'SOCKETS',
    },
    projects: {
      header: 'NODE REGISTRY // DEPLOYMENTS',
      subtitle: 'Live systems on the wire and builds in progress.',
      openAction: 'OPEN ↗',
      inspectAction: 'INSPECT',
      items: [
        {
          index: '01',
          slug: 'planning-poker',
          title: 'planningpoker.wiredaltgirl.xyz',
          status: 'LIVE',
          summary:
            'Real-time Planning Poker built with Socket.IO and strict TypeScript: server-side vote hiding, reconnect grace, demo bots, and SVG QR invites.',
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
            'This console: Wired OS window shell with hybrid CLI, procedural network graphics, Web Audio ambient synth, and cached live telemetry.',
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
            'Next focused networked service on the workbench: low overhead, clean wire protocol, and first-class observability.',
          stack: ['TypeScript', 'WebSockets', 'Telemetry'],
          command: 'labs',
        },
      ],
    },
    labs: {
      header: 'LABS // R&D PIPELINE',
      subtitle: 'Late-night prototypes and scoped ideas—zero dead links, only honest statuses.',
      items: [
        {
          id: 'LAB-01',
          title: 'edge-telemetry-probe',
          status: 'WIP',
          summary:
            'Minimal daemon sampling p50/p95 HTTP and WebSocket latencies across personal nodes inside a fixed-size ring buffer.',
          focus: 'Observability / Low-overhead Node',
        },
        {
          id: 'LAB-02',
          title: 'crdt-scratchpad',
          status: 'PLANNED',
          summary:
            'Ephemeral collaborative engineering scratchpad with offline conflict-free merges and self-expiring rooms.',
          focus: 'CRDT / Conflict-free Sync',
        },
        {
          id: 'LAB-03',
          title: 'wired-svg-synth',
          status: 'PLANNED',
          summary:
            'Procedural vector generator for network topologies, power-line grids, and oscillograms for web interfaces.',
          focus: 'Procedural SVG / Creative Coding',
        },
      ],
    },
    identity: {
      header: 'IDENTITY // WHOAMI',
      role: 'Web Dev & Real-Time Experiments',
      bio: [
        'Early in my web development journey. Currently diving into backend development, experimenting with AI workflows in practice, and building live real-time pet projects.',
        'This site is my digital sandbox and home base for everything I ship.',
      ],
      stackHeader: 'TOOLCHAIN (NO FAKE PERCENTAGES):',
      stackGroups: [
        {
          label: 'Core & University',
          items: ['Python', 'C++', 'Java', 'Go (basics)', 'SQL', 'Arch Linux', 'Git'],
        },
        {
          label: 'Pet Projects (with AI)',
          items: ['TypeScript', 'Node.js', 'Express', 'Socket.IO', 'React', 'Tailwind CSS'],
        },
      ],
      contactsHeader: 'DIRECT CHANNELS:',
      githubLabel: 'GitHub',
      telegramLabel: 'Telegram',
      nodeLabel: 'Node',
    },
    sidebar: {
      artTitle: '◆ art // wired_wireframe.asc',
      artCaption: 'CLOSE THE WORLD // OPEN THE NEXT',
      artSubcaption: 'LAYER 07 · OVERHEAD POWER GRID',
      telemetryTitle: '◆ net // live_telemetry',
      upstreamLabel: 'UPSTREAM',
      statusLabel: 'STATUS',
      latencyLabel: 'LATENCY',
      roomsLabel: 'ROOMS',
      connectionsLabel: 'SOCKETS',
      nodeBadgeLabel: 'NODE',
      lastCheckedLabel: 'CHECKED',
      refreshCta: '[ REFRESH ]',
      topologyLabels: {
        client: 'CLI',
        edge: 'LAYER-07',
        poker: 'POKER',
        sockets: 'WS',
      },
      dspTitle: '◆ dsp // signal_freq.bin',
      synthOffCta: '[ SYNTH: OFF ]',
      synthOnCta: '[ SYNTH: ON ]',
      dspModeIdle: 'CARRIER // GPU SPECTRUM 60FPS',
      dspModeAudio: 'WEB AUDIO // 55HZ HUM ACTIVE',
      quickLinksTitle: 'DIRECT NODES',
      statuses: {
        online: 'ONLINE',
        degraded: 'DEGRADED',
        offline: 'OFFLINE',
        checking: 'SYNCING...',
      },
    },
  },
};
