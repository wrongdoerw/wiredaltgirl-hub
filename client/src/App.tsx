import { useCallback, useEffect, useRef, useState } from 'react';
import { LiveTelemetryPanel } from './components/LiveTelemetryPanel';
import { NetworkBackground } from './components/NetworkBackground';
import { SignalSpectrumPanel } from './components/SignalSpectrumPanel';
import {
  TerminalWindow,
  type TerminalEntry,
  type TerminalEntryKind,
} from './components/TerminalWindow';
import { TopNav } from './components/TopNav';
import { WiredWireframePanel } from './components/WiredWireframePanel';
import { useTelemetry } from './hooks/useTelemetry';
import type { NavTabId } from './i18n/translations';

function resolveCommandKind(normalized: string): TerminalEntryKind | 'clear' {
  switch (normalized) {
    case 'help':
    case 'poker':
    case 'projects':
    case 'labs':
    case 'whoami':
    case 'clear':
      return normalized;
    default:
      return 'unknown';
  }
}

function tabForCommandKind(kind: TerminalEntryKind): NavTabId | null {
  switch (kind) {
    case 'poker':
    case 'help':
    case 'cleared':
      return 'terminal';
    case 'projects':
      return 'projects';
    case 'labs':
      return 'labs';
    case 'whoami':
      return 'identity';
    default:
      return null;
  }
}

export function App() {
  const telemetry = useTelemetry();

  const [activeTab, setActiveTab] = useState<NavTabId>('terminal');
  const [activeEntry, setActiveEntry] = useState<TerminalEntry>({
    id: 1,
    kind: 'poker',
    rawCommand: 'poker',
  });
  const [commandHistory, setCommandHistory] = useState<string[]>(['poker']);

  const nextIdRef = useRef<number>(2);
  const cliInputRef = useRef<HTMLInputElement | null>(null);

  // Always start cleanly at the top of the viewport on initial load / refresh.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const executeCommand = useCallback((rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return;
    }

    const normalized = trimmed.toLowerCase();
    const resolved = resolveCommandKind(normalized);
    const id = nextIdRef.current++;

    setCommandHistory((prev) =>
      prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed],
    );

    if (resolved === 'clear') {
      setActiveEntry({ id, kind: 'cleared', rawCommand: trimmed });
      setActiveTab('terminal');
      return;
    }

    setActiveEntry({ id, kind: resolved, rawCommand: trimmed });

    const syncedTab = tabForCommandKind(resolved);
    if (syncedTab) {
      setActiveTab(syncedTab);
    }
  }, []);

  const handleSelectTab = useCallback(
    (tab: NavTabId) => {
      setActiveTab(tab);

      const targetCommand =
        tab === 'terminal'
          ? 'poker'
          : tab === 'projects'
            ? 'projects'
            : tab === 'labs'
              ? 'labs'
              : 'whoami';

      if (activeEntry.kind !== targetCommand) {
        executeCommand(targetCommand);
      }

      // If user clicked the sticky top nav while scrolled down, smoothly bring them to the selected view.
      if (window.scrollY > 140) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      if (tab === 'terminal') {
        cliInputRef.current?.focus({ preventScroll: true });
      }
    },
    [activeEntry.kind, executeCommand],
  );

  return (
    <div className="wired-backdrop relative flex min-h-screen w-full flex-col text-slate-100">
      {/* Isolated Full-Viewport 60fps Network Node Constellation Canvas */}
      <NetworkBackground />

      {/* Permanently Sticky Opaque Wired OS Top Navigation Bar */}
      <TopNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Wired OS Desktop Grid (~65% Left Terminal / ~35% Right 3 Live Panels) */}
      <main className="relative z-10 w-full flex-1 px-3 py-5 sm:px-6 lg:px-8 lg:py-6">
        <div className="grid w-full grid-cols-1 items-start gap-5 xl:gap-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
          {/* Main Left Window (~65% desktop) */}
          <TerminalWindow
            activeEntry={activeEntry}
            commandHistory={commandHistory}
            telemetry={telemetry}
            inputRef={cliInputRef}
            onExecute={executeCommand}
          />

          {/* Right Sidebar (~35% desktop) — 3 Live Wired OS Panels */}
          <aside
            aria-label="Wired OS telemetry and visual panels"
            className="flex min-w-0 flex-col gap-5 xl:gap-6"
          >
            <WiredWireframePanel />
            <LiveTelemetryPanel telemetry={telemetry} />
            <SignalSpectrumPanel />
          </aside>
        </div>
      </main>
    </div>
  );
}
