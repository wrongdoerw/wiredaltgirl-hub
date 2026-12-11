import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

export function WiredWireframePanel() {
  const { t } = useLocale();
  const [hovered, setHovered] = useState(false);

  return (
    <section
      aria-label="Wired wireframe illustration"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="wired-pane group overflow-hidden border border-violet-500/35 shadow-[0_0_26px_rgba(139,92,246,0.12)] transition-colors hover:border-rose-500/50"
    >
      {/* Panel Title Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-violet-500/25 bg-[#080611]/95 px-3.5 py-2 font-mono text-xs">
        <span className="truncate text-slate-200">
          <span className="text-[#8B5CF6]">◆</span>{' '}
          {t.sidebar.artTitle.replace(/^◆\s*/, '')}
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] text-rose-400/80">
          SVG // 07
        </span>
      </div>

      {/* Lain-Inspired Perspective Grid + Power Poles & Overhead Wires */}
      <div className="relative bg-[#06050B] p-3">
        <div className="relative overflow-hidden rounded-[2px] border border-violet-500/25 bg-[#06050B]">
          <svg
            viewBox="0 0 400 228"
            role="img"
            aria-label="Wireframe utility power poles and overhead lines over a perspective grid"
            className="block h-auto w-full"
          >
            <defs>
              <radialGradient id="wiredHorizonGlow" cx="50%" cy="61%" r="55%">
                <stop
                  offset="0%"
                  stopColor={hovered ? '#FF1E42' : '#8B5CF6'}
                  stopOpacity={hovered ? '0.32' : '0.24'}
                />
                <stop offset="48%" stopColor="#8B5CF6" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#06050B" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="wiredGridFade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF1E42" stopOpacity="0.7" />
                <stop offset="35%" stopColor="#8B5CF6" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.18" />
              </linearGradient>

              <filter id="wiredSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation={hovered ? '2.2' : '1.4'} result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Sky Void + Horizon Glow */}
            <rect width="400" height="228" fill="#06050B" />
            <rect width="400" height="228" fill="url(#wiredHorizonGlow)" />

            {/* Subtle Star/Signal Dust in Upper Sky */}
            <g fill="#8B5CF6" fillOpacity="0.45">
              <circle cx="38" cy="24" r="1" />
              <circle cx="118" cy="18" r="0.9" />
              <circle cx="246" cy="22" r="1.1" fill="#FF1E42" fillOpacity="0.55" />
              <circle cx="352" cy="30" r="1" />
              <circle cx="192" cy="38" r="0.8" />
              <circle cx="320" cy="54" r="0.9" fill="#FF1E42" fillOpacity="0.45" />
            </g>

            {/* Horizon Line & Central Vanishing Beacon */}
            <line
              x1="0"
              y1="138"
              x2="400"
              y2="138"
              stroke={hovered ? '#FF1E42' : '#8B5CF6'}
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <circle
              cx="200"
              cy="138"
              r={hovered ? '4.5' : '3'}
              fill="#FF1E42"
              filter="url(#wiredSoftGlow)"
            />

            {/* Perspective Wireframe Ground Grid */}
            <g stroke="url(#wiredGridFade)" strokeWidth="0.85">
              {/* Radiating Meridian Lines */}
              <line x1="200" y1="138" x2="-40" y2="228" />
              <line x1="200" y1="138" x2="20" y2="228" />
              <line x1="200" y1="138" x2="80" y2="228" />
              <line x1="200" y1="138" x2="140" y2="228" />
              <line x1="200" y1="138" x2="200" y2="228" />
              <line x1="200" y1="138" x2="260" y2="228" />
              <line x1="200" y1="138" x2="320" y2="228" />
              <line x1="200" y1="138" x2="380" y2="228" />
              <line x1="200" y1="138" x2="440" y2="228" />

              {/* Exponentially Spaced Horizon Depth Lines */}
              <line x1="0" y1="143" x2="400" y2="143" strokeOpacity="0.45" />
              <line x1="0" y1="150" x2="400" y2="150" strokeOpacity="0.52" />
              <line x1="0" y1="159" x2="400" y2="159" strokeOpacity="0.58" />
              <line x1="0" y1="171" x2="400" y2="171" strokeOpacity="0.62" />
              <line x1="0" y1="187" x2="400" y2="187" strokeOpacity="0.65" />
              <line x1="0" y1="207" x2="400" y2="207" strokeOpacity="0.7" />
            </g>

            {/* Distant Utility Pole (Back Left-Center) */}
            <g stroke="#8B5CF6" strokeOpacity="0.65" strokeWidth="1">
              <line x1="166" y1="90" x2="166" y2="144" />
              <line x1="154" y1="98" x2="178" y2="98" />
              <line x1="157" y1="108" x2="175" y2="108" />
            </g>

            {/* Distant Utility Pole (Back Right-Center) */}
            <g stroke="#8B5CF6" strokeOpacity="0.52" strokeWidth="0.9">
              <line x1="238" y1="100" x2="238" y2="142" />
              <line x1="229" y1="107" x2="247" y2="107" />
            </g>

            {/* Midground Power Pole (Right) */}
            <g
              stroke="#8B5CF6"
              strokeWidth="1.25"
              filter="url(#wiredSoftGlow)"
            >
              <line x1="306" y1="48" x2="306" y2="178" />
              <line x1="282" y1="62" x2="330" y2="62" />
              <line x1="286" y1="78" x2="326" y2="78" />
              <line x1="294" y1="94" x2="318" y2="94" stroke="#FF1E42" strokeOpacity="0.8" />
              {/* Diagonal Support Braces */}
              <line x1="306" y1="71" x2="292" y2="62" strokeWidth="0.85" />
              <line x1="306" y1="71" x2="320" y2="62" strokeWidth="0.85" />
              {/* Transformer Box */}
              <rect
                x="298"
                y="102"
                width="10"
                height="16"
                fill="#06050B"
                stroke="#8B5CF6"
                strokeWidth="1"
              />
              {/* Insulator Nodes */}
              <circle cx="284" cy="60" r="1.6" fill="#FF1E42" stroke="none" />
              <circle cx="328" cy="60" r="1.6" fill="#FF1E42" stroke="none" />
            </g>

            {/* Foreground Hero Power Pole (Left) */}
            <g
              stroke="#FF1E42"
              strokeWidth="1.45"
              filter="url(#wiredSoftGlow)"
            >
              <line x1="84" y1="22" x2="84" y2="212" />
              <line x1="88" y1="22" x2="88" y2="212" stroke="#8B5CF6" strokeWidth="0.8" strokeOpacity="0.7" />
              {/* Crossarms */}
              <line x1="48" y1="40" x2="122" y2="40" />
              <line x1="54" y1="60" x2="116" y2="60" stroke="#8B5CF6" />
              <line x1="62" y1="80" x2="108" y2="80" />
              {/* Support Braces */}
              <line x1="84" y1="52" x2="64" y2="40" strokeWidth="0.9" />
              <line x1="84" y1="52" x2="106" y2="40" strokeWidth="0.9" />
              <line x1="84" y1="72" x2="66" y2="60" stroke="#8B5CF6" strokeWidth="0.85" />
              <line x1="84" y1="72" x2="104" y2="60" stroke="#8B5CF6" strokeWidth="0.85" />
              {/* Transformer Cylinder Wireframe */}
              <rect
                x="90"
                y="90"
                width="14"
                height="24"
                fill="#06050B"
                stroke="#FF1E42"
                strokeWidth="1.1"
              />
              <line x1="90" y1="98" x2="104" y2="98" stroke="#8B5CF6" strokeWidth="0.8" />
              <line x1="90" y1="106" x2="104" y2="106" stroke="#8B5CF6" strokeWidth="0.8" />
              {/* Glowing Insulator Pins */}
              <circle cx="52" cy="38" r="2" fill="#FF1E42" stroke="none" />
              <circle cx="118" cy="38" r="2" fill="#FF1E42" stroke="none" />
              <circle cx="58" cy="58" r="1.7" fill="#8B5CF6" stroke="none" />
              <circle cx="112" cy="58" r="1.7" fill="#8B5CF6" stroke="none" />
            </g>

            {/* Catenary Overhead Power Wires (Glowing Crimson & Violet) */}
            <g fill="none" filter="url(#wiredSoftGlow)">
              {/* Foreground Left -> Midground Right Primary Crimson Lines */}
              <path
                d="M 52 38 Q 168 92 284 60"
                stroke="#FF1E42"
                strokeOpacity={hovered ? '0.95' : '0.78'}
                strokeWidth="1.15"
              />
              <path
                d="M 118 38 Q 222 86 328 60"
                stroke="#FF1E42"
                strokeOpacity={hovered ? '0.9' : '0.7'}
                strokeWidth="1.05"
              />

              {/* Animated Signal Pulse along Primary Crimson Overhead Line */}
              <path
                d="M 52 38 Q 168 92 284 60"
                stroke="#F1F5F9"
                strokeOpacity="0.8"
                strokeWidth="1.2"
                strokeDasharray="6 30"
                className="animate-wired-flow"
              />

              {/* Violet Secondary Catenary Lines */}
              <path
                d="M 58 58 Q 172 104 286 78"
                stroke="#8B5CF6"
                strokeOpacity="0.72"
                strokeWidth="1"
              />
              <path
                d="M 112 58 Q 220 100 326 78"
                stroke="#8B5CF6"
                strokeOpacity="0.65"
                strokeWidth="0.95"
              />
              <path
                d="M 62 80 Q 178 118 294 94"
                stroke="#8B5CF6"
                strokeOpacity="0.52"
                strokeWidth="0.85"
              />

              {/* Perspective Receding Lines from Left Pole -> Distant Pole -> Horizon */}
              <path
                d="M 0 28 Q 26 42 52 38"
                stroke="#FF1E42"
                strokeOpacity="0.65"
                strokeWidth="1"
              />
              <path
                d="M 0 50 Q 30 62 58 58"
                stroke="#8B5CF6"
                strokeOpacity="0.6"
                strokeWidth="0.95"
              />
              <path
                d="M 118 38 Q 144 74 156 98"
                stroke="#8B5CF6"
                strokeOpacity="0.55"
                strokeWidth="0.85"
              />
              <path
                d="M 176 98 Q 190 120 200 138"
                stroke="#FF1E42"
                strokeOpacity="0.5"
                strokeWidth="0.8"
              />

              {/* Right Pole -> Viewport Edge */}
              <path
                d="M 328 60 Q 364 74 400 54"
                stroke="#FF1E42"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
              <path
                d="M 326 78 Q 364 90 400 72"
                stroke="#8B5CF6"
                strokeOpacity="0.6"
                strokeWidth="0.9"
              />
              <path
                d="M 284 60 Q 262 88 246 107"
                stroke="#8B5CF6"
                strokeOpacity="0.48"
                strokeWidth="0.8"
              />
            </g>

            {/* Minimal HUD Coordinate Overlay Inside Frame */}
            <g fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              <text x="10" y="16" fill="#8B5CF6" fillOpacity="0.65">
                WIREFRAME_07
              </text>
              <text
                x="390"
                y="16"
                textAnchor="end"
                fill={hovered ? '#FF1E42' : '#94A3B8'}
                fillOpacity={hovered ? '0.95' : '0.55'}
              >
                {hovered ? 'SIGNAL: LOCKED' : '55.75N // 37.61E'}
              </text>
            </g>
          </svg>
        </div>

        {/* Caption Bar */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 font-mono">
          <span className="text-[11px] font-semibold tracking-[0.16em] text-rose-300">
            {t.sidebar.artCaption}
          </span>
          <span className="text-[10px] tracking-[0.12em] text-slate-400">
            {t.sidebar.artSubcaption}
          </span>
        </div>
      </div>
    </section>
  );
}
