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
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        stroke="#E11D48"
        strokeWidth="1.25"
      />
      <path
        d="M5 7.5L9.5 16.5L12 11.5L14.5 16.5L19 7.5"
        stroke="#F1F5F9"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="11" y="5" width="2" height="2" fill="#9333EA" />
      <rect x="4" y="18" width="2" height="2" fill="#E11D48" />
      <rect x="18" y="18" width="2" height="2" fill="#7C3AED" />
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
      className="hidden font-mono text-xs tabular-nums text-[#94A3B8] sm:inline-block"
      aria-label="Current UTC time"
    >
      {timeText} <span className="text-[#7C3AED]">UTC</span>
    </time>
  );
}

export function TopNav({ activeTab, onSelectTab }: TopNavProps) {
  const { locale, toggleLocale, t } = useLocale();

  return (
    <header className="w-full border-b border-[#E11D48]/60 bg-[#0D0D12]">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Emblem + Domain + Live Node Status */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('terminal')}
            className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
          >
            <WiredEmblem />
            <span className="font-mono text-sm font-semibold tracking-tight text-[#F1F5F9]">
              {SITE_CONFIG.brand}
            </span>
          </button>

          <span
            className="hidden h-3.5 w-px bg-white/15 sm:inline-block"
            aria-hidden="true"
          />

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#94A3B8]">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#FF1E42]"
              aria-hidden="true"
            />
            <span>{t.meta.onlineBadge}</span>
          </span>
        </div>

        {/* Center: Bracketed Navigation Tabs */}
        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
        >
          {NAV_TABS.map((tabId) => {
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onSelectTab(tabId)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-xs tracking-wide transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42] ${
                  isActive
                    ? 'border-[#E11D48] bg-[#E11D48]/15 text-[#F1F5F9]'
                    : 'border-transparent text-[#94A3B8] hover:border-[#7C3AED]/60 hover:bg-[#7C3AED]/10 hover:text-[#F1F5F9]'
                }`}
              >
                {t.nav[tabId]}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Live Clock */}
        <div className="order-2 flex items-center gap-3 lg:order-3">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch interface language between Russian and English"
            className="cursor-pointer border border-[#7C3AED] bg-[#070709] px-2.5 py-1 font-mono text-xs transition-colors hover:border-[#9333EA] hover:bg-[#7C3AED]/15 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9333EA]"
          >
            <span className="text-[#94A3B8]">[</span>{' '}
            <span
              className={
                locale === 'ru'
                  ? 'font-semibold text-[#FF1E42]'
                  : 'text-[#94A3B8]'
              }
            >
              RU
            </span>{' '}
            <span className="text-[#94A3B8]">/</span>{' '}
            <span
              className={
                locale === 'en'
                  ? 'font-semibold text-[#FF1E42]'
                  : 'text-[#94A3B8]'
              }
            >
              EN
            </span>{' '}
            <span className="text-[#94A3B8]">]</span>
          </button>

          <LiveClock />
        </div>
      </div>
    </header>
  );
}
