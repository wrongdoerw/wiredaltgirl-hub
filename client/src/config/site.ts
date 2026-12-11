/**
 * Centralized site configuration, URLs, and social handles.
 * Update the placeholder social handles below with your real links.
 */
export const SITE_CONFIG = {
  brand: 'wiredaltgirl.xyz',
  terminalPrompt: 'guest@wiredaltgirl:~$',
  nodeCode: 'MSK-1',
  nodeProvider: 'Amvera Moscow-1',
  telemetryEndpoint: '/api/telemetry',
  telemetryPollIntervalMs: 15_000,
  localeStorageKey: 'wiredaltgirl.locale',

  links: {
    siteUrl: 'https://wiredaltgirl.xyz',
    planningPokerUrl: 'https://planningpoker.wiredaltgirl.xyz',
    // Replace these placeholders with your actual handles.
    githubUrl: 'https://github.com/wiredaltgirl',
    githubHandle: '@wiredaltgirl',
    telegramUrl: 'https://t.me/wiredaltgirl',
    telegramHandle: '@wiredaltgirl',
  },

  flagshipStack: [
    'Node.js',
    'Express',
    'Socket.IO',
    'TypeScript',
    'React',
    'Tailwind',
    'Zod',
  ] as const,

  coreStackGroups: {
    backend: ['Node.js', 'TypeScript', 'Express 5', 'Socket.IO', 'Zod', 'PostgreSQL'],
    frontend: ['React', 'Vite', 'Tailwind CSS', 'SVG / Canvas', 'Strict TS'],
    infra: ['Linux', 'Docker', 'Amvera MSK-1', 'Reverse Proxy', 'CI/CD'],
  } as const,
} as const;
