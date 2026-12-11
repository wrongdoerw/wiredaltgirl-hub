import { useState, type ReactNode } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import type { TelemetryState } from '../hooks/useTelemetry';

interface FlagshipPokerCardProps {
  telemetry: TelemetryState;
}

function renderInlineCode(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((segment, index) => {
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      return (
        <code
          key={index}
          className="border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-1 py-0.5 font-mono text-[0.85em] text-[#F1F5F9]"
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

  const statusToneClass =
    statusKey === 'online'
      ? 'border-[#E11D48] text-[#FF1E42]'
      : statusKey === 'degraded'
        ? 'border-[#9333EA] text-[#9333EA]'
        : 'border-white/20 text-[#94A3B8]';

  const dotClass =
    statusKey === 'online'
      ? 'bg-[#FF1E42]'
      : statusKey === 'degraded'
        ? 'bg-[#9333EA]'
        : 'bg-[#94A3B8]';

  return (
    <article className="border border-[#E11D48]/70 bg-[#070709] p-4 sm:p-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#9333EA]">
          {t.flagship.badge}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[11px] tracking-wider ${statusToneClass}`}
        >
          <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
          <span>{statusLabel}</span>
        </span>
      </div>

      {/* Title & Description */}
      <div className="mt-4 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-mono text-base font-bold tracking-tight text-[#F1F5F9] sm:text-lg">
            {t.flagship.title}
          </h2>
          <span className="font-mono text-xs text-[#94A3B8]">
            {SITE_CONFIG.nodeProvider}
          </span>
        </div>

        <p className="font-mono text-xs text-[#E11D48]">{t.flagship.subtitle}</p>

        <p className="pt-1 text-sm leading-relaxed text-[#94A3B8]">
          {t.flagship.description}
        </p>
      </div>

      {/* Live Telemetry Strip */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="border border-white/10 bg-[#0D0D12] px-3 py-2 font-mono">
          <div className="text-[10px] tracking-wider text-[#94A3B8]">
            {t.flagship.liveMetricStatus}
          </div>
          <div className="mt-1 text-xs font-semibold text-[#F1F5F9]">
            {statusLabel}
          </div>
        </div>

        <div className="border border-white/10 bg-[#0D0D12] px-3 py-2 font-mono">
          <div className="text-[10px] tracking-wider text-[#94A3B8]">
            {t.flagship.liveMetricLatency}
          </div>
          <div className="mt-1 text-xs font-semibold tabular-nums text-[#F1F5F9]">
            {data?.latencyMs !== null && data?.latencyMs !== undefined
              ? `${data.latencyMs} ms`
              : '—'}
          </div>
        </div>

        <div className="border border-white/10 bg-[#0D0D12] px-3 py-2 font-mono">
          <div className="text-[10px] tracking-wider text-[#94A3B8]">
            {t.flagship.liveMetricRooms}
          </div>
          <div className="mt-1 text-xs font-semibold tabular-nums text-[#F1F5F9]">
            {data?.activeRooms !== null && data?.activeRooms !== undefined
              ? data.activeRooms
              : '—'}
          </div>
        </div>

        <div className="border border-white/10 bg-[#0D0D12] px-3 py-2 font-mono">
          <div className="text-[10px] tracking-wider text-[#94A3B8]">
            {t.flagship.liveMetricConnections}
          </div>
          <div className="mt-1 text-xs font-semibold tabular-nums text-[#F1F5F9]">
            {data?.activeConnections !== null && data?.activeConnections !== undefined
              ? data.activeConnections
              : '—'}
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {SITE_CONFIG.flagshipStack.map((tech) => (
          <span
            key={tech}
            className="border border-[#7C3AED]/50 bg-[#7C3AED]/10 px-2 py-0.5 font-mono text-[11px] text-[#F1F5F9]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Architectural Highlights */}
      <div className="mt-5 space-y-2">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
          {t.flagship.highlightsTitle}
        </h3>
        <ul className="space-y-2 text-sm leading-relaxed text-[#F1F5F9]/90">
          {t.flagship.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[#E11D48]"
                aria-hidden="true"
              />
              <span>{renderInlineCode(item)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
        <a
          href={SITE_CONFIG.links.planningPokerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center border border-[#FF1E42] bg-[#E11D48]/20 px-3.5 py-2 font-mono text-xs font-semibold tracking-wide text-[#F1F5F9] transition-colors hover:bg-[#E11D48]/35 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
        >
          {t.flagship.openLiveCta}
        </a>

        <button
          type="button"
          onClick={() => setShowArchNotes((prev) => !prev)}
          aria-expanded={showArchNotes}
          className={`inline-flex cursor-pointer items-center border px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9333EA] ${
            showArchNotes
              ? 'border-[#9333EA] bg-[#7C3AED]/25 text-[#F1F5F9]'
              : 'border-[#7C3AED]/70 bg-[#0D0D12] text-[#F1F5F9] hover:border-[#9333EA] hover:bg-[#7C3AED]/15'
          }`}
        >
          {showArchNotes
            ? t.flagship.archNotesCloseCta
            : t.flagship.archNotesOpenCta}
        </button>
      </div>

      {/* Expandable Architecture Notes */}
      {showArchNotes && (
        <div className="mt-4 space-y-3 border-t border-[#7C3AED]/40 pt-4">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#9333EA]">
            {t.flagship.archSectionTitle}
          </div>
          <div className="space-y-3">
            {t.flagship.archNotes.map((note) => (
              <div
                key={note.heading}
                className="border-l-2 border-[#7C3AED] bg-[#0D0D12] px-3.5 py-3"
              >
                <h4 className="font-mono text-xs font-semibold text-[#F1F5F9]">
                  {note.heading}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  {renderInlineCode(note.body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
