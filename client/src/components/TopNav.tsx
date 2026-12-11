import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import type { NavTabId } from '../i18n/translations';

interface TopNavProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
}

const NAV_TABS: readonly NavTabId[] = ['terminal', 'projects', 'labs', 'identity'];

function WiredEmblem() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_0_8px_rgba(255,30,66,0.45)]"
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        stroke="#FF1E42"
        strokeOpacity="0.85"
        strokeWidth="1.2"
      />
      <path
        d="M5 7.5L9.2 16.5L12 11.2L14.8 16.5L19 7.5"
        stroke="#F1F5F9"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="11" y="4.5" width="2" height="2" fill="#8B5CF6" />
      <rect x="4" y="18" width="2" height="2" fill="#FF1E42" />
      <rect x="18" y="18" width="2" height="2" fill="#8B5CF6" />
    </svg>
  );
}

function formatUtcClock(date: Date): string {
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function LiveClock() {
  const [timeText, setTimeText] = useState<string>(() => formatUtcClock(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeText(formatUtcClock(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <time
      className="hidden font-mono text-xs tabular-nums text-slate-400 sm:inline-block"
      aria-label="Current UTC time"
    >
      {timeText} <span className="text-violet-400">UTC</span>
    </time>
  );
}

export function TopNav({ activeTab, onSelectTab }: TopNavProps) {
  const { locale, toggleLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-rose-500/25 bg-[#090712]/90 backdrop-blur-sm">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-2.5 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Left: Emblem + Domain + Glowing Wired Status Pill */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('terminal')}
            className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
          >
            <WiredEmblem />
            <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
              {SITE_CONFIG.brand}
            </span>
          </button>

          <span
            className="hidden h-3.5 w-px bg-violet-500/30 sm:inline-block"
            aria-hidden="true"
          />

          <span className="inline-flex items-center gap-2 rounded-[2px] border border-rose-500/35 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-rose-200 shadow-[0_0_14px_rgba(255,30,66,0.18)] sm:text-[11px]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-wired-pulse absolute inline-flex h-full w-full rounded-full bg-[#FF1E42] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF1E42]" />
            </span>
            <span className="truncate">{t.meta.onlineBadge}</span>
          </span>
        </div>

        {/* Center: Bracketed Workspace Tabs */}
        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full flex-wrap items-center gap-1.5 border-t border-violet-500/20 pt-2.5 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
        >
          {NAV_TABS.map((tabId) => {
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onSelectTab(tabId)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-xs tracking-wide transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42] ${
                  isActive
                    ? 'border-rose-500/70 bg-rose-500/15 text-slate-100 shadow-[0_0_16px_rgba(225,29,72,0.18)]'
                    : 'border-transparent text-slate-400 hover:border-violet-500/45 hover:bg-violet-500/10 hover:text-slate-100'
                }`}
              >
                {t.nav[tabId]}
              </button>
            );
          })}
        </nav>

        {/* Right: Instant RU / EN Toggle + Live Clock */}
        <div className="order-2 flex items-center gap-3 lg:order-3">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch interface language between Russian and English"
            className="cursor-pointer rounded-[2px] border border-violet-500/45 bg-[#06050B]/90 px-2.5 py-1 font-mono text-xs transition-colors hover:border-violet-400 hover:bg-violet-500/15 focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-400"
          >
            <span className="text-slate-500">[</span>{' '}
            <span
              className={
                locale === 'ru'
                  ? 'font-semibold text-[#FF1E42]'
                  : 'text-slate-400'
              }
            >
              RU
            </span>{' '}
            <span className="text-slate-500">/</span>{' '}
            <span
              className={
                locale === 'en'
                  ? 'font-semibold text-[#FF1E42]'
                  : 'text-slate-400'
              }
            >
              EN
            </span>{' '}
            <span className="text-slate-500">]</span>
          </button>

          <LiveClock />
        </div>
      </div>
    </header>
  );
}
