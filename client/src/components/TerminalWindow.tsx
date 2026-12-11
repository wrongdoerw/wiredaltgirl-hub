import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { SITE_CONFIG } from '../config/site';
import type { TelemetryState } from '../hooks/useTelemetry';
import { useLocale } from '../i18n/LocaleContext';
import { FlagshipPokerCard } from './FlagshipPokerCard';
import {
  BUILTIN_COMMANDS,
  ClearedView,
  HelpView,
  LabsView,
  ProjectsView,
  UnknownCommandView,
  WhoamiView,
  type BuiltinCommand,
} from './TerminalViews';

export type TerminalEntryKind =
  | 'poker'
  | 'help'
  | 'projects'
  | 'labs'
  | 'whoami'
  | 'cleared'
  | 'unknown';

export interface TerminalEntry {
  id: number;
  kind: TerminalEntryKind;
  rawCommand: string;
}

interface TerminalWindowProps {
  entries: readonly TerminalEntry[];
  commandHistory: readonly string[];
  telemetry: TelemetryState;
  inputRef: RefObject<HTMLInputElement | null>;
  onExecute: (rawInput: string) => void;
}

const COMPACT_ASCII_HEADER = [
  '╔══════════════════════════════════════════════════════════╗',
  '║  W I R E D A L T G I R L . X Y Z   //   W I R E D  O S  ║',
  '╚══════════════════════════════════════════════════════════╝',
].join('\n');

export function TerminalWindow({
  entries,
  commandHistory,
  telemetry,
  inputRef,
  onExecute,
}: TerminalWindowProps) {
  const { t } = useLocale();
  const [inputValue, setInputValue] = useState('');
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [draftBeforeHistory, setDraftBeforeHistory] = useState('');
  const [tabCycleIndex, setTabCycleIndex] = useState<number>(0);

  const bottomAnchorRef = useRef<HTMLDivElement | null>(null);
  const didMountRef = useRef(false);

  const latestKind = entries[entries.length - 1]?.kind ?? null;

  // Scroll latest command output into view after user-triggered updates (not initial page load).
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    bottomAnchorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [entries]);

  const matchingCommands = useMemo(() => {
    const trimmed = inputValue.trim().toLowerCase();
    if (!trimmed) {
      return [];
    }
    return BUILTIN_COMMANDS.filter((cmd) => cmd.startsWith(trimmed));
  }, [inputValue]);

  const inlineSuggestion =
    !/^\s/.test(inputValue) &&
    matchingCommands.length === 1 &&
    matchingCommands[0] &&
    matchingCommands[0] !== inputValue.trim().toLowerCase()
      ? matchingCommands[0].slice(inputValue.trim().length)
      : '';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }
    onExecute(trimmed);
    setInputValue('');
    setHistoryCursor(-1);
    setDraftBeforeHistory('');
    setTabCycleIndex(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      if (commandHistory.length === 0) {
        return;
      }
      event.preventDefault();
      if (historyCursor === -1) {
        setDraftBeforeHistory(inputValue);
        const nextIndex = commandHistory.length - 1;
        setHistoryCursor(nextIndex);
        setInputValue(commandHistory[nextIndex] ?? '');
      } else if (historyCursor > 0) {
        const nextIndex = historyCursor - 1;
        setHistoryCursor(nextIndex);
        setInputValue(commandHistory[nextIndex] ?? '');
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      if (historyCursor === -1) {
        return;
      }
      event.preventDefault();
      if (historyCursor < commandHistory.length - 1) {
        const nextIndex = historyCursor + 1;
        setHistoryCursor(nextIndex);
        setInputValue(commandHistory[nextIndex] ?? '');
      } else {
        setHistoryCursor(-1);
        setInputValue(draftBeforeHistory);
      }
      return;
    }

    if (event.key === 'Tab') {
      const trimmed = inputValue.trim().toLowerCase();
      if (!trimmed) {
        return;
      }
      const matches = BUILTIN_COMMANDS.filter((cmd) => cmd.startsWith(trimmed));
      if (matches.length === 0) {
        return;
      }
      event.preventDefault();
      const chosen = matches[tabCycleIndex % matches.length] ?? matches[0];
      if (chosen) {
        setInputValue(chosen);
        setTabCycleIndex((prev) => prev + 1);
      }
    }
  };

  const handleChipClick = (cmd: BuiltinCommand) => {
    onExecute(cmd);
    setInputValue('');
    setHistoryCursor(-1);
    setTabCycleIndex(0);
    inputRef.current?.focus();
  };

  return (
    <section
      aria-label="Interactive hybrid terminal"
      className="flex min-w-0 flex-col border border-[#E11D48] bg-[#0D0D12]"
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E11D48]/50 bg-[#0A0A0F] px-4 py-2.5 font-mono text-xs">
        <span className="truncate text-[#F1F5F9]">
          <span className="text-[#FF1E42]">◆</span>{' '}
          {t.terminal.windowTitle.replace(/^◆\s*/, '')}
        </span>

        {/* Minimal Wired OS Window Indicators */}
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-white/25" />
          <span className="h-2.5 w-2.5 border border-[#7C3AED]" />
          <span className="h-2.5 w-2.5 border border-[#E11D48] bg-[#E11D48]/40" />
        </div>
      </div>

      {/* Main Terminal Body */}
      <div className="space-y-5 p-5 sm:p-6">
        {/* Compact ASCII / Wireframe Header & 1-line Manifesto */}
        <div className="space-y-3 border-b border-white/10 pb-5">
          <div className="overflow-x-auto">
            <pre
              aria-hidden="true"
              className="hidden font-mono text-[11px] leading-tight text-[#E11D48] sm:block"
            >
              {COMPACT_ASCII_HEADER}
            </pre>
            <div className="border border-[#E11D48]/70 bg-[#070709] px-3 py-2 font-mono text-xs font-semibold tracking-widest text-[#FF1E42] sm:hidden">
              WIREDALTGIRL.XYZ // WIRED OS
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#94A3B8]">
            {t.terminal.manifesto}
          </p>

          {/* Clickable Quick-Command Chips (Mobile & Mouse friendly) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono text-[10px] tracking-widest text-[#94A3B8]">
              {t.terminal.quickCommandsLabel}
            </span>
            {BUILTIN_COMMANDS.map((cmd) => {
              const isCurrent = latestKind === cmd;
              return (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => handleChipClick(cmd)}
                  className={`cursor-pointer border px-2.5 py-1 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42] ${
                    isCurrent
                      ? 'border-[#E11D48] bg-[#E11D48]/20 text-[#F1F5F9]'
                      : 'border-white/15 bg-[#070709] text-[#94A3B8] hover:border-[#7C3AED] hover:bg-[#7C3AED]/15 hover:text-[#F1F5F9]'
                  }`}
                >
                  {cmd}
                </button>
              );
            })}
          </div>
        </div>

        {/* Terminal Command Output Feed */}
        <div className="space-y-5" role="log" aria-live="polite">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-2.5">
              {/* Echoed Command Line */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="shrink-0 text-[#E11D48]">
                  {SITE_CONFIG.terminalPrompt}
                </span>
                <span className="break-all font-medium text-[#F1F5F9]">
                  {entry.rawCommand}
                </span>
              </div>

              {/* Structured Command Output */}
              <div>
                {entry.kind === 'poker' && (
                  <FlagshipPokerCard telemetry={telemetry} />
                )}
                {entry.kind === 'help' && (
                  <HelpView onRunCommand={handleChipClick} />
                )}
                {entry.kind === 'projects' && (
                  <ProjectsView onRunCommand={handleChipClick} />
                )}
                {entry.kind === 'labs' && <LabsView />}
                {entry.kind === 'whoami' && <WhoamiView />}
                {entry.kind === 'cleared' && <ClearedView />}
                {entry.kind === 'unknown' && (
                  <UnknownCommandView
                    rawCommand={entry.rawCommand}
                    onRunHelp={() => handleChipClick('help')}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Prompt Bar */}
        <div className="border-t border-white/10 pt-5">
          <form
            onSubmit={handleSubmit}
            onClick={() => inputRef.current?.focus()}
            className="flex cursor-text flex-wrap items-center gap-2 border border-[#7C3AED]/60 bg-[#070709] px-3.5 py-2.5 transition-colors focus-within:border-[#FF1E42]"
          >
            <label
              htmlFor="wired-cli-input"
              className="shrink-0 font-mono text-xs font-semibold text-[#FF1E42]"
            >
              {SITE_CONFIG.terminalPrompt}
            </label>

            <div className="relative flex min-w-[160px] flex-1 items-center">
              <input
                ref={inputRef}
                id="wired-cli-input"
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setHistoryCursor(-1);
                  setTabCycleIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.terminal.inputPlaceholder}
                aria-label={t.terminal.inputAriaLabel}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                className="w-full bg-transparent font-mono text-xs text-[#F1F5F9] placeholder:text-[#94A3B8]/55 focus:outline-none sm:text-sm"
              />

              {inlineSuggestion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 font-mono text-xs text-[#94A3B8]/40 sm:text-sm"
                >
                  <span className="invisible">{inputValue}</span>
                  {inlineSuggestion}
                </span>
              )}
            </div>

            <button
              type="submit"
              aria-label={t.terminal.runButtonLabel}
              className="shrink-0 cursor-pointer border border-[#E11D48]/60 bg-[#E11D48]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F1F5F9] transition-colors hover:border-[#FF1E42] hover:bg-[#E11D48]/30 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
            >
              {t.terminal.runButtonLabel}
            </button>
          </form>

          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#94A3B8]/80">
            <span>{t.terminal.autocompleteHint}</span>
            <span className="hidden tabular-nums sm:inline">
              {t.terminal.entriesCountLabel}: {entries.length}
            </span>
          </div>
          <div ref={bottomAnchorRef} />
        </div>
      </div>
    </section>
  );
}
