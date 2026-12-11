import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { TelemetryState } from '../hooks/useTelemetry';
import { useLocale } from '../i18n/LocaleContext';

interface LiveTelemetryPanelProps {
  telemetry: TelemetryState;
}

type TopologyNodeId = 'client' | 'edge' | 'poker' | 'rooms' | 'ws';

function formatCheckedTime(iso: string | undefined): string {
  if (!iso) {
    return '—';
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '—';
  }
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function LiveTelemetryPanel({ telemetry }: LiveTelemetryPanelProps) {
  const { t } = useLocale();
  const [hoveredNode, setHoveredNode] = useState<TopologyNodeId | null>(null);

  const { data, loading, refresh } = telemetry;

  const statusKey = data
    ? data.upstreamStatus
    : loading
      ? 'checking'
      : 'offline';

  const statusLabel = t.sidebar.statuses[statusKey];
  const isOnline = statusKey === 'online';
  const isDegraded = statusKey === 'degraded';

  const hubColor = isOnline ? '#FF1E42' : isDegraded ? '#8B5CF6' : '#64748B';
  const edgeActive = isOnline || isDegraded;

  const hoverSummary = (() => {
    switch (hoveredNode) {
      case 'client':
        return 'browser -> /api/telemetry';
      case 'edge':
        return `${SITE_CONFIG.nodeProvider} (10s cache)`;
      case 'poker':
        return `planningpoker.wiredaltgirl.xyz · ${
          data?.latencyMs != null ? `${data.latencyMs}ms` : statusLabel
        }`;
      case 'rooms':
        return `${t.sidebar.roomsLabel}: ${data?.activeRooms ?? '—'}`;
      case 'ws':
        return `${t.sidebar.connectionsLabel}: ${data?.activeConnections ?? '—'}`;
      default:
        return `${t.sidebar.upstreamLabel}: planningpoker.wiredaltgirl.xyz`;
    }
  })();

  return (
    <section
      aria-label="Live node telemetry"
      className="wired-pane overflow-hidden border border-violet-500/35 shadow-[0_0_26px_rgba(139,92,246,0.12)]"
    >
      {/* Panel Title Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-violet-500/25 bg-[#080611]/95 px-3.5 py-2 font-mono text-xs">
        <span className="truncate text-slate-200">
          <span className="text-[#FF1E42]">◆</span>{' '}
          {t.sidebar.telemetryTitle.replace(/^◆\s*/, '')}
        </span>

        <button
          type="button"
          onClick={refresh}
          className="cursor-pointer rounded-[2px] border border-violet-500/40 bg-[#06050B] px-2 py-0.5 text-[10px] tracking-wider text-slate-300 transition-colors hover:border-rose-500/70 hover:text-rose-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
        >
          {t.sidebar.refreshCta}
        </button>
      </div>

      <div className="space-y-3.5 p-4">
        {/* Interactive Mini Network Topology SVG */}
        <div className="rounded-[2px] border border-violet-500/25 bg-[#06050B] p-2.5">
          <svg
            viewBox="0 0 360 112"
            role="img"
            aria-label="Live network topology from client through Moscow edge node to Planning Poker"
            className="block h-auto w-full"
          >
            <defs>
              <filter id="topoGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle Grid Dots Inside Topology Box */}
            <g fill="#8B5CF6" fillOpacity="0.16">
              <circle cx="24" cy="18" r="1" />
              <circle cx="96" cy="18" r="1" />
              <circle cx="180" cy="18" r="1" />
              <circle cx="264" cy="18" r="1" />
              <circle cx="336" cy="18" r="1" />
              <circle cx="24" cy="96" r="1" />
              <circle cx="96" cy="96" r="1" />
              <circle cx="180" cy="96" r="1" />
              <circle cx="264" cy="96" r="1" />
              <circle cx="336" cy="96" r="1" />
            </g>

            {/* Static Base Links */}
            <g stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="1.2" fill="none">
              <line x1="48" y1="56" x2="122" y2="56" />
              <line x1="122" y1="56" x2="214" y2="56" />
              <path d="M 214 56 C 254 56 266 32 308 32" />
              <path d="M 214 56 C 254 56 266 80 308 80" />
            </g>

            {/* Animated Packet Flow Links when Upstream is Reachable */}
            {edgeActive && (
              <g fill="none" strokeWidth="1.4" strokeDasharray="5 13" className="animate-wired-flow">
                <line x1="48" y1="56" x2="122" y2="56" stroke="#8B5CF6" />
                <line x1="122" y1="56" x2="214" y2="56" stroke={hubColor} />
                <path d="M 214 56 C 254 56 266 32 308 32" stroke="#FF1E42" strokeOpacity="0.85" />
                <path d="M 214 56 C 254 56 266 80 308 80" stroke="#8B5CF6" strokeOpacity="0.85" />
              </g>
            )}

            {/* Node 1: CLI Client */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode('client')}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle
                cx="48"
                cy="56"
                r="11"
                fill="#0B0914"
                stroke={hoveredNode === 'client' ? '#FF1E42' : '#8B5CF6'}
                strokeWidth="1.3"
              />
              <circle cx="48" cy="56" r="3" fill="#8B5CF6" />
              <text
                x="48"
                y="82"
                textAnchor="middle"
                fill="#94A3B8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
              >
                {t.sidebar.topologyLabels.client}
              </text>
            </g>

            {/* Node 2: Amvera MSK-1 Edge Proxy */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode('edge')}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <rect
                x="110"
                y="44"
                width="24"
                height="24"
                rx="2"
                fill="#0B0914"
                stroke={hoveredNode === 'edge' ? '#FF1E42' : '#8B5CF6'}
                strokeWidth="1.3"
              />
              <circle cx="122" cy="56" r="3.5" fill="#8B5CF6" />
              <text
                x="122"
                y="82"
                textAnchor="middle"
                fill="#94A3B8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
              >
                {t.sidebar.topologyLabels.edge}
              </text>
            </g>

            {/* Node 3: Central Pulsing Crimson Hub (Planning Poker Upstream) */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode('poker')}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {isOnline && (
                <circle
                  cx="214"
                  cy="56"
                  r="19"
                  fill="none"
                  stroke="#FF1E42"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  className="animate-wired-pulse"
                  style={{ transformOrigin: '214px 56px' }}
                />
              )}
              <circle
                cx="214"
                cy="56"
                r="14"
                fill="#100C1D"
                stroke={hubColor}
                strokeWidth="1.6"
                filter="url(#topoGlow)"
              />
              <circle cx="214" cy="56" r="5" fill={hubColor} filter="url(#topoGlow)" />
              <text
                x="214"
                y="85"
                textAnchor="middle"
                fill="#F1F5F9"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
              >
                {t.sidebar.topologyLabels.poker}
              </text>
            </g>

            {/* Node 4a: Active Rooms Leaf */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode('rooms')}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle
                cx="308"
                cy="32"
                r="10"
                fill="#0B0914"
                stroke={hoveredNode === 'rooms' ? '#FF1E42' : '#8B5CF6'}
                strokeWidth="1.2"
              />
              <text
                x="308"
                y="35"
                textAnchor="middle"
                fill="#F1F5F9"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
              >
                {data?.activeRooms ?? '—'}
              </text>
              <text
                x="336"
                y="35"
                textAnchor="middle"
                fill="#94A3B8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="7.5"
              >
                RM
              </text>
            </g>

            {/* Node 4b: WebSocket Connections Leaf */}
            <g
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode('ws')}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <circle
                cx="308"
                cy="80"
                r="10"
                fill="#0B0914"
                stroke={hoveredNode === 'ws' ? '#FF1E42' : '#8B5CF6'}
                strokeWidth="1.2"
              />
              <text
                x="308"
                y="83"
                textAnchor="middle"
                fill="#F1F5F9"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
              >
                {data?.activeConnections ?? '—'}
              </text>
              <text
                x="336"
                y="83"
                textAnchor="middle"
                fill="#94A3B8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="7.5"
              >
                {t.sidebar.topologyLabels.sockets}
              </text>
            </g>
          </svg>

          {/* Interactive Node Inspection Strip */}
          <div className="mt-1.5 truncate border-t border-violet-500/15 pt-1.5 font-mono text-[10px] text-violet-300/85">
            &gt; {hoverSummary}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 font-mono">
          <div className="rounded-[2px] border border-violet-500/20 bg-[#100C1D]/90 px-3 py-2">
            <div className="text-[10px] tracking-[0.14em] text-slate-400">
              {t.sidebar.statusLabel}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  isOnline
                    ? 'bg-[#FF1E42] shadow-[0_0_8px_#FF1E42]'
                    : isDegraded
                      ? 'bg-[#8B5CF6]'
                      : 'bg-slate-500'
                }`}
                aria-hidden="true"
              />
              <span
                className={
                  isOnline
                    ? 'text-[#FF1E42]'
                    : isDegraded
                      ? 'text-violet-300'
                      : 'text-slate-300'
                }
              >
                {statusLabel}
              </span>
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#100C1D]/90 px-3 py-2">
            <div className="text-[10px] tracking-[0.14em] text-slate-400">
              {t.sidebar.latencyLabel}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.latencyMs !== null && data?.latencyMs !== undefined
                ? `${data.latencyMs} ms`
                : '—'}
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#100C1D]/90 px-3 py-2">
            <div className="text-[10px] tracking-[0.14em] text-slate-400">
              {t.sidebar.roomsLabel}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.activeRooms !== null && data?.activeRooms !== undefined
                ? data.activeRooms
                : '—'}
            </div>
          </div>

          <div className="rounded-[2px] border border-violet-500/20 bg-[#100C1D]/90 px-3 py-2">
            <div className="text-[10px] tracking-[0.14em] text-slate-400">
              {t.sidebar.connectionsLabel}
            </div>
            <div className="mt-1 text-xs font-semibold tabular-nums text-slate-100">
              {data?.activeConnections !== null &&
              data?.activeConnections !== undefined
                ? data.activeConnections
                : '—'}
            </div>
          </div>
        </div>

        {/* Footer Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-violet-500/20 pt-2.5 font-mono text-[10px] text-slate-400">
          <span>
            {t.sidebar.nodeBadgeLabel}:{' '}
            <span className="text-violet-300">{SITE_CONFIG.nodeProvider}</span>
          </span>
          <span className="tabular-nums">
            {t.sidebar.lastCheckedLabel}: {formatCheckedTime(data?.checkedAt)}
          </span>
        </div>
      </div>
    </section>
  );
}
