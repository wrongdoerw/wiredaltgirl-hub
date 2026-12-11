/**
 * Centralized site configuration, URLs, and social handles.
 * Update the placeholder social handles below with your real links.
 */
export const SITE_CONFIG = {
  brand: 'wiredaltgirl.xyz',
  terminalPrompt: 'guest@wiredaltgirl:~$',
  nodeCode: 'LAYER-07',
  nodeProvider: 'NODE // 01',
  telemetryEndpoint: '/api/telemetry',
  telemetryPollIntervalMs: 15_000,
  localeStorageKey: 'wiredaltgirl.locale',

  links: {
    siteUrl: 'https://wiredaltgirl.xyz',
    planningPokerUrl: 'https://planningpoker.wiredaltgirl.xyz',
    githubUrl: 'https://github.com/wrongdoerw',
    githubHandle: '@wrongdoerw',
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
} as const;
