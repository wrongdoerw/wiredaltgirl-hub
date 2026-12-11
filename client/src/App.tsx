import { useCallback, useRef, useState } from 'react';
import { TopNav } from './components/TopNav';
import {
  TerminalWindow,
  type TerminalEntry,
  type TerminalEntryKind,
} from './components/TerminalWindow';
import { useTelemetry } from './hooks/useTelemetry';
import { useLocale } from './i18n/LocaleContext';
import type { NavTabId } from './i18n/translations';

const MAX_TERMINAL_ENTRIES = 24;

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
  const { t } = useLocale();
  const telemetry = useTelemetry();

  const [activeTab, setActiveTab] = useState<NavTabId>('terminal');
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { id: 1, kind: 'poker', rawCommand: 'poker' },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>(['poker']);

  const nextIdRef = useRef<number>(2);
  const cliInputRef = useRef<HTMLInputElement | null>(null);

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
      setEntries([{ id, kind: 'cleared', rawCommand: trimmed }]);
      setActiveTab('terminal');
      return;
    }

    setEntries((prev) => {
      const next = [...prev, { id, kind: resolved, rawCommand: trimmed }];
      return next.length > MAX_TERMINAL_ENTRIES
        ? next.slice(next.length - MAX_TERMINAL_ENTRIES)
        : next;
    });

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

      const latestKind = entries[entries.length - 1]?.kind;
      if (latestKind !== targetCommand) {
        executeCommand(targetCommand);
      }

      if (tab === 'terminal') {
        cliInputRef.current?.focus();
      }
    },
    [entries, executeCommand],
  );

  return (
    <div className="wired-canvas-bg flex min-h-screen w-full flex-col text-[#F1F5F9]">
      {/* Full-Width Top Navigation Bar */}
      <TopNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Wired OS 2-Column Workspace (~68% Main Terminal / ~32% Reserved Right Sidebar) */}
      <main className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)]">
          {/* Left Main Window (~68% desktop) */}
          <TerminalWindow
            entries={entries}
            commandHistory={commandHistory}
            telemetry={telemetry}
            inputRef={cliInputRef}
            onExecute={executeCommand}
          />

          {/* Right Sidebar Slot (~32% desktop) — Reserved for Phase 3 */}
          <aside
            aria-label="Right sidebar slot reserved for Phase 3"
            className="flex min-w-0 flex-col gap-6"
          >
            <div className="border border-[#7C3AED]/45 bg-[#0D0D12]">
              <div className="flex items-center justify-between border-b border-[#7C3AED]/35 bg-[#0A0A0F] px-4 py-2.5 font-mono text-xs text-[#94A3B8]">
                <span>{t.sidebar.artTitle}</span>
                <span className="text-[10px] text-[#9333EA]">
                  {t.phase2Reserved.badge}
                </span>
              </div>
              <div className="flex min-h-[220px] items-center justify-center p-5 text-center font-mono text-xs leading-relaxed text-[#94A3B8]/80">
                {t.phase2Reserved.artPlaceholder}
              </div>
            </div>

            <div className="border border-[#7C3AED]/45 bg-[#0D0D12]">
              <div className="flex items-center justify-between border-b border-[#7C3AED]/35 bg-[#0A0A0F] px-4 py-2.5 font-mono text-xs text-[#94A3B8]">
                <span>{t.sidebar.telemetryTitle}</span>
                <span className="text-[10px] text-[#9333EA]">
                  {t.phase2Reserved.badge}
                </span>
              </div>
              <div className="flex min-h-[180px] items-center justify-center p-5 text-center font-mono text-xs leading-relaxed text-[#94A3B8]/80">
                {t.phase2Reserved.telemetryPlaceholder}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
