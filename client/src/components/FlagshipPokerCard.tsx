import { useState, type ReactNode } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { TelemetryState } from '../hooks/useTelemetry';
import { useLocale } from '../i18n/LocaleContext';

interface FlagshipPokerCardProps {
  telemetry: TelemetryState;
}

function renderInlineCode(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((segment, index) => {
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      return (
        <code
          key={index}
          className="rounded-[2px] border border-violet-500/35 bg-violet-500/15 px-1.5 py-0.5 font-mono text-[0.85em] text-violet-100"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{segment}</span>;
  });
}

export function FlagshipPokerCard({ telemetry }: FlagshipPokerCardProps) {
  const { t } = useLocale();
  const [showArchNotes, setShowArchNotes] = useState(false);

  const { data, loading } = telemetry;

  const statusKey = data
    ? data.upstreamStatus
    : loading
      ? 'checking'
      : 'offline';

  const statusLabel = t.sidebar.statuses[statusKey];
  const isOnline = statusKey === 'online';
  const isDegraded = statusKey === 'degraded';

  const badgeToneClass = isOnline
    ? 'border-rose-500/60 bg-rose-500/15 text-rose-200 shadow-[0_0_16px_rgba(255,30,66,0.28)]'
    : isDegraded
      ? 'border-violet-400/60 bg-violet-500/15 text-violet-200 shadow-[0_0_14px_rgba(139,92,246,0.25)]'
      : 'border-slate-600/50 bg-slate-800/40 text-slate-400';

  const dotClass = isOnline
    ? 'bg-[#FF1E42]'
    : isDegraded
      ? 'bg-[#8B5CF6]'
      : 'bg-slate-500';

  return (
    <article className="relative overflow-hidden rounded-[2px] border border-violet-500/35 bg-[#100C1D] shadow-[0_0_26px_rgba(139,92,246,0.12)]">
      {/* Top Crimson-to-Violet Signal Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#FF1E42] via-[#8B5CF6] to-transparent"
      />

      <div className="p-4 sm:p-5">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-500/20 pb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
            {t.flagship.badge}
          </span>

          <span
            className={`inline-flex items-center gap-2 rounded-[2px] border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-widest ${badgeToneClass}`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {isOnline && (
                <span className="animate-wired-pulse absolute inline-flex h-full w-full rounded-full bg-[#FF1E42] opacity-80" />
              )}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${dotClass}`} />
            </span>
            <span>{isOnline ? t.flagship.liveTag : statusLabel}</span>
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-4 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono text-base font-bold tracking-tight text-slate-100 sm:text-lg">
              {t.flagship.title}
            </h2>
            <span className="font-mono text-[11px] text-violet-300/75">
              {SITE_CONFIG.nodeProvider}
            </span>
          </div>

          <p className="font-mono text-xs text-rose-400">{t.flagship.subtitle}</p>

          <p className="pt-1 text-sm leading-relaxed text-slate-300/90">
            {t.flagship.description}
          </p>
        </div>

        {/* Live Telemetry Tiles */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-[2px] border border-violet-500/20 bg-[#080611]/90 px-3 py-2.5 font-mono">
            <div className="text-[10px] tracking-[0.16em] text-slate-400">
              {t.flagship.liveMetricStatus}
            </div>
            <div
              className={`mt-1 text-xs font-semibold ${
                isOnline
                  ? 'text-[#FF1E42]'
                  : isDegraded
                    ? 'text-violet-300'
                    : 'text-slate-300'
              }`}
            >
              {statusLabel}
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#080611]/90 px-3 py-2.5 font-mono">
            <div className="text-[10px] tracking-[0.16em] text-slate-400">
              {t.flagship.liveMetricLatency}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.latencyMs !== null && data?.latencyMs !== undefined
                ? `${data.latencyMs} ms`
                : '—'}
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#080611]/90 px-3 py-2.5 font-mono">
            <div className="text-[10px] tracking-[0.16em] text-slate-400">
              {t.flagship.liveMetricRooms}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.activeRooms !== null && data?.activeRooms !== undefined
                ? data.activeRooms
                : '—'}
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#080611]/90 px-3 py-2.5 font-mono">
            <div className="text-[10px] tracking-[0.16em] text-slate-400">
              {t.flagship.liveMetricConnections}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.activeConnections !== null && data?.activeConnections !== undefined
                ? data.activeConnections
                : '—'}
            </div>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {SITE_CONFIG.flagshipStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[2px] border border-violet-500/35 bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] text-violet-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Engineering Highlights */}
        <div className="mt-5 space-y-2.5">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            {t.flagship.highlightsTitle}
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-200/90">
            {t.flagship.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[#FF1E42] shadow-[0_0_8px_rgba(255,30,66,0.75)]"
                  aria-hidden="true"
                />
                <span>{renderInlineCode(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-violet-500/20 pt-4">
          <a
            href={SITE_CONFIG.links.planningPokerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-[2px] border border-[#FF1E42]/80 bg-rose-500/20 px-4 py-2 font-mono text-xs font-semibold tracking-wide text-slate-50 shadow-[0_0_18px_rgba(255,30,66,0.22)] transition-colors hover:bg-rose-500/35 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
          >
            {t.flagship.openLiveCta}
          </a>

          <button
            type="button"
            onClick={() => setShowArchNotes((prev) => !prev)}
            aria-expanded={showArchNotes}
            className={`inline-flex cursor-pointer items-center rounded-[2px] border px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-400 ${
              showArchNotes
                ? 'border-violet-400 bg-violet-500/25 text-slate-50 shadow-[0_0_16px_rgba(139,92,246,0.25)]'
                : 'border-violet-500/45 bg-[#080611]/90 text-slate-200 hover:border-violet-400 hover:bg-violet-500/15'
            }`}
          >
            {showArchNotes
              ? t.flagship.archNotesCloseCta
              : t.flagship.archNotesOpenCta}
          </button>
        </div>

        {/* Expandable Architecture Notes */}
        {showArchNotes && (
          <div className="mt-4 space-y-3 border-t border-violet-500/30 pt-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-300">
              {t.flagship.archSectionTitle}
            </div>
            <div className="space-y-2.5">
              {t.flagship.archNotes.map((note) => (
                <div
                  key={note.heading}
                  className="rounded-[2px] border border-violet-500/20 border-l-2 border-l-[#8B5CF6] bg-[#080611]/90 px-3.5 py-3"
                >
                  <h4 className="font-mono text-xs font-semibold text-slate-100">
                    {note.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                    {renderInlineCode(note.body)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
