import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';

interface AmbientSynthNodes {
  ctx: AudioContext;
  analyser: AnalyserNode;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
}

const BAR_COUNT = 28;

export function SignalSpectrumPanel() {
  const { t } = useLocale();
  const [synthOn, setSynthOn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 310;
      filter.Q.value = 3.2;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.45);

      // Subtle Lain-inspired dark ambient power-line hum (55Hz fundamental + slow harmonic beating).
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

      // Slow filter LFO for living electric hum motion.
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
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      baseOsc.start();
      harmonicOsc.start();
      fifthOsc.start();
      lfo.start();

      synthRef.current = {
        ctx,
        analyser,
        masterGain,
        oscillators: [baseOsc, harmonicOsc, fifthOsc, lfo],
      };
      synthOnRef.current = true;
      setSynthOn(true);
    } catch {
      stopSynth();
    }
  }, [stopSynth]);

  // Ensure Web Audio resources are cleaned up on unmount.
  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, [stopSynth]);

  // 60fps Crimson-to-Violet Spectrum Canvas Visualizer.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const peaks = new Float32Array(BAR_COUNT);
    const smoothed = new Float32Array(BAR_COUNT);
    let freqBuffer: Uint8Array<ArrayBuffer> | null = null;
    let width = 300;
    let height = 84;
    let rafId = 0;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(200, Math.floor(rect.width));
      height = 84;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height);

      // Faint horizontal reference rules
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.35);
      ctx.lineTo(width, height * 0.35);
      ctx.moveTo(0, height * 0.7);
      ctx.lineTo(width, height * 0.7);
      ctx.stroke();

      const tSec = timestamp * 0.001;
      const activeSynth = synthRef.current;

      if (activeSynth) {
        if (!freqBuffer || freqBuffer.length !== activeSynth.analyser.frequencyBinCount) {
          freqBuffer = new Uint8Array(activeSynth.analyser.frequencyBinCount);
        }
        activeSynth.analyser.getByteFrequencyData(freqBuffer);
      }

      const gap = 3;
      const barWidth = Math.max(3, (width - gap * (BAR_COUNT - 1)) / BAR_COUNT);
      const maxBarHeight = height - 10;

      for (let i = 0; i < BAR_COUNT; i++) {
        const norm = i / (BAR_COUNT - 1);
        let target: number;

        if (activeSynth && freqBuffer) {
          const binIndex = Math.min(
            freqBuffer.length - 1,
            Math.floor(norm * (freqBuffer.length * 0.55)),
          );
          const rawVal = (freqBuffer[binIndex] ?? 0) / 255;
          const organicRipple =
            0.12 + 0.08 * Math.sin(tSec * 3.1 + i * 0.45);
          target = Math.min(1, Math.max(0.08, rawVal * 1.15 + organicRipple));
        } else {
          // Smooth organic procedural spectrum (60fps visual mode)
          const waveA = Math.sin(tSec * 2.1 + i * 0.36);
          const waveB = Math.cos(tSec * 1.35 - i * 0.22);
          const carrier = Math.sin(tSec * 4.4 + i * 0.85) * 0.16;
          const envelope = 0.85 - Math.abs(norm - 0.38) * 0.65;
          target = Math.min(
            0.96,
            Math.max(0.1, (0.42 + waveA * 0.22 + waveB * 0.16 + carrier) * envelope),
          );
        }

        const prev = smoothed[i] ?? target;
        const level = reducedMotion ? target : prev + (target - prev) * 0.22;
        smoothed[i] = level;

        const prevPeak = peaks[i] ?? level;
        const nextPeak = Math.max(level, prevPeak - 0.012);
        peaks[i] = nextPeak;

        const x = i * (barWidth + gap);
        const barH = Math.max(4, level * maxBarHeight);
        const y = height - barH;

        // Crimson-to-Violet vertical gradient per bar
        const grad = ctx.createLinearGradient(0, height, 0, y);
        grad.addColorStop(0, '#FF1E42');
        grad.addColorStop(0.58, '#C026D3');
        grad.addColorStop(1, '#8B5CF6');

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barH);

        // Crisp floating peak-hold pixel cap
        const peakY = Math.max(2, height - nextPeak * maxBarHeight - 3);
        ctx.fillStyle = i % 3 === 0 ? '#FF1E42' : '#A78BFA';
        ctx.fillRect(x, peakY, barWidth, 2);
      }
    };

    const loop = (ts: number) => {
      if (!document.hidden) {
        drawFrame(ts);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    syncSize();
    if (reducedMotion) {
      drawFrame(1200);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reducedMotion) {
        drawFrame(1200);
      }
    });
    resizeObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      aria-label="Signal spectrum visualizer and direct links"
      className="wired-pane overflow-hidden border border-violet-500/35 shadow-[0_0_26px_rgba(139,92,246,0.12)]"
    >
      {/* Panel Title Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-violet-500/25 bg-[#080611]/95 px-3.5 py-2 font-mono text-xs">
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
              ? 'border-[#FF1E42] bg-rose-500/25 text-rose-100 shadow-[0_0_12px_rgba(255,30,66,0.35)]'
              : 'border-violet-500/45 bg-[#06050B] text-slate-300 hover:border-violet-400 hover:text-slate-100'
          }`}
        >
          {synthOn ? t.sidebar.synthOnCta : t.sidebar.synthOffCta}
        </button>
      </div>

      <div className="space-y-3.5 p-4">
        {/* Spectrum Canvas */}
        <div className="rounded-[2px] border border-violet-500/25 bg-[#06050B] px-3 pt-3 pb-2">
          <canvas
            ref={canvasRef}
            className="block h-[84px] w-full"
            aria-hidden="true"
          />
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
              className="flex items-center justify-between rounded-[2px] border border-violet-500/30 bg-[#100C1D]/90 px-3 py-2 text-slate-200 transition-colors hover:border-rose-500/60 hover:bg-rose-500/10 hover:text-slate-50"
            >
              <span>GitHub</span>
              <span className="text-[#FF1E42]">↗</span>
            </a>

            <a
              href={SITE_CONFIG.links.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[2px] border border-violet-500/30 bg-[#100C1D]/90 px-3 py-2 text-slate-200 transition-colors hover:border-violet-400 hover:bg-violet-500/15 hover:text-slate-50"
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
