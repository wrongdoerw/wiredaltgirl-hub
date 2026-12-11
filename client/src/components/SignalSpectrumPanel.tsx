import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';

interface AmbientSynthNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
}

interface SpectrumBarSpec {
  id: number;
  variant: 'a' | 'b' | 'c';
  durationSec: number;
  delaySec: number;
  maxHeightPct: number;
}

// Precomputed deterministic 28-bar spectrum profile driven purely by GPU CSS transform: scaleY().
const SPECTRUM_BARS: readonly SpectrumBarSpec[] = Array.from(
  { length: 28 },
  (_, i) => {
    const norm = i / 27;
    const arch = 1 - Math.abs(norm - 0.38) * 0.58;
    const ripple = 0.85 + Math.sin(i * 1.15) * 0.15;
    const variant: 'a' | 'b' | 'c' = i % 3 === 0 ? 'a' : i % 3 === 1 ? 'b' : 'c';
    const durationSec = Number((1.05 + ((i * 37) % 11) * 0.085).toFixed(2));
    const delaySec = Number((-((i * 19) % 13) * 0.14).toFixed(2));
    const maxHeightPct = Math.round(Math.max(36, Math.min(100, arch * ripple * 100)));

    return {
      id: i,
      variant,
      durationSec,
      delaySec,
      maxHeightPct,
    };
  },
);

export function SignalSpectrumPanel() {
  const { t } = useLocale();
  const [synthOn, setSynthOn] = useState(false);

  const synthRef = useRef<AmbientSynthNodes | null>(null);
  const synthOnRef = useRef<boolean>(false);

  const stopSynth = useCallback(() => {
    const active = synthRef.current;
    synthRef.current = null;
    synthOnRef.current = false;
    setSynthOn(false);

    if (!active) {
      return;
    }

    const { ctx, masterGain, oscillators } = active;
    try {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.16);
      window.setTimeout(() => {
        for (const osc of oscillators) {
          try {
            osc.stop();
          } catch {
            // Oscillator may already be stopped.
          }
        }
        void ctx.close();
      }, 200);
    } catch {
      void ctx.close();
    }
  }, []);

  const toggleSynth = useCallback(() => {
    if (synthOnRef.current) {
      stopSynth();
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      return;
    }

    try {
      const ctx = new AudioCtx();

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 310;
      filter.Q.value = 3.2;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.45);

      // Subtle Lain-inspired ambient 55Hz power-line hum + slow harmonic beating.
      const baseOsc = ctx.createOscillator();
      baseOsc.type = 'sine';
      baseOsc.frequency.value = 55;

      const harmonicOsc = ctx.createOscillator();
      harmonicOsc.type = 'triangle';
      harmonicOsc.frequency.value = 110.35;

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.value = 0.28;

      const fifthOsc = ctx.createOscillator();
      fifthOsc.type = 'sine';
      fifthOsc.frequency.value = 164.8;

      const fifthGain = ctx.createGain();
      fifthGain.gain.value = 0.14;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.18;

      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 75;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      baseOsc.connect(filter);
      harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(filter);
      fifthOsc.connect(fifthGain);
      fifthGain.connect(filter);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      baseOsc.start();
      harmonicOsc.start();
      fifthOsc.start();
      lfo.start();

      synthRef.current = {
        ctx,
        masterGain,
        oscillators: [baseOsc, harmonicOsc, fifthOsc, lfo],
      };
      synthOnRef.current = true;
      setSynthOn(true);
    } catch {
      stopSynth();
    }
  }, [stopSynth]);

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, [stopSynth]);

  return (
    <section
      aria-label="Signal spectrum visualizer and direct links"
      className="wired-pane overflow-hidden border border-violet-500/35"
    >
      {/* Panel Title Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-violet-500/25 bg-[#080611] px-3.5 py-2 font-mono text-xs">
        <span className="truncate text-slate-200">
          <span className="text-[#8B5CF6]">◆</span>{' '}
          {t.sidebar.dspTitle.replace(/^◆\s*/, '')}
        </span>

        <button
          type="button"
          onClick={toggleSynth}
          aria-pressed={synthOn}
          className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42] ${
            synthOn
              ? 'border-[#FF1E42] bg-rose-500/25 text-rose-100'
              : 'border-violet-500/45 bg-[#06050B] text-slate-300 hover:border-violet-400 hover:text-slate-100'
          }`}
        >
          {synthOn ? t.sidebar.synthOnCta : t.sidebar.synthOffCta}
        </button>
      </div>

      <div className="space-y-3.5 p-4">
        {/* Pure GPU-Composited CSS Transform Spectrum Visualizer */}
        <div className="rounded-[2px] border border-violet-500/25 bg-[#06050B] px-3 pt-3 pb-2">
          <div
            aria-hidden="true"
            className="relative flex h-[84px] w-full items-end gap-[3px] overflow-hidden"
          >
            {/* Subtle Horizontal Reference Gridlines */}
            <span className="pointer-events-none absolute inset-x-0 top-[33%] h-px bg-violet-500/15" />
            <span className="pointer-events-none absolute inset-x-0 top-[66%] h-px bg-violet-500/15" />

            {SPECTRUM_BARS.map((bar) => (
              <div
                key={bar.id}
                className="flex h-full flex-1 items-end"
                style={{ height: `${bar.maxHeightPct}%` }}
              >
                <span
                  className={`wired-spectrum-bar wired-spectrum-bar-${bar.variant} block h-full w-full rounded-t-[1px] bg-gradient-to-t from-[#FF1E42] via-[#C026D3] to-[#8B5CF6]`}
                  style={{
                    animationDuration: `${
                      synthOn
                        ? (bar.durationSec * 0.72).toFixed(2)
                        : bar.durationSec
                    }s`,
                    animationDelay: `${bar.delaySec}s`,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-violet-500/15 pt-1.5 font-mono text-[10px]">
            <span className={synthOn ? 'text-rose-300' : 'text-violet-300/80'}>
              {synthOn ? t.sidebar.dspModeAudio : t.sidebar.dspModeIdle}
            </span>
            <span className="text-slate-500">55Hz–16kHz</span>
          </div>
        </div>

        {/* Direct Links from SITE_CONFIG */}
        <div className="space-y-2">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            {t.sidebar.quickLinksTitle}
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            <a
              href={SITE_CONFIG.links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[2px] border border-violet-500/30 bg-[#100C1D] px-3 py-2 text-slate-200 transition-colors hover:border-rose-500/60 hover:bg-rose-500/10 hover:text-slate-50"
            >
              <span>GitHub</span>
              <span className="text-[#FF1E42]">↗</span>
            </a>

            <a
              href={SITE_CONFIG.links.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[2px] border border-violet-500/30 bg-[#100C1D] px-3 py-2 text-slate-200 transition-colors hover:border-violet-400 hover:bg-violet-500/15 hover:text-slate-50"
            >
              <span>Telegram</span>
              <span className="text-[#8B5CF6]">↗</span>
            </a>
          </div>

          <a
            href={SITE_CONFIG.links.planningPokerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-[2px] border border-rose-500/35 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-100 transition-colors hover:border-[#FF1E42] hover:bg-rose-500/20"
          >
            <span className="truncate">planningpoker.wiredaltgirl.xyz</span>
            <span className="shrink-0 pl-2 text-[#FF1E42]">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
