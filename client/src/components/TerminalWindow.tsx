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

const BANNER_WIRED = [
  '██╗    ██╗██╗██████╗ ███████╗██████╗ ',
  '██║    ██║██║██╔══██╗██╔════╝██╔══██╗',
  '██║ █╗ ██║██║██████╔╝█████╗  ██║  ██║',
  '██║███╗██║██║██╔══██╗██╔══╝  ██║  ██║',
  '╚███╔███╔╝██║██║  ██║███████╗██████╔╝',
  ' ╚══╝╚══╝ ╚═╝╚═╝  ╚═╝╚══════╝╚═════╝ ',
].join('\n');

const BANNER_ALT_GIRL = [
  ' █████╗ ██╗    ████████╗    ██████╗ ██╗██████╗ ██╗    ',
  '██╔══██╗██║    ╚══██╔══╝   ██╔════╝ ██║██╔══██╗██║    ',
  '███████║██║       ██║      ██║  ███╗██║██████╔╝██║    ',
  '██╔══██║██║       ██║      ██║   ██║██║██╔══██╗██║    ',
  '██║  ██║██████╗   ██║      ╚██████╔╝██║██║  ██║██████╗',
  '╚═╝  ╚═╝╚═════╝   ╚═╝       ╚═════╝ ╚═╝╚═╝  ╚═╝╚═════╝',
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

  // Scroll latest command output into view after user-triggered updates (not initial load).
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
      className="wired-pane flex min-w-0 flex-col border border-rose-500/40 shadow-[0_0_30px_rgba(225,29,72,0.12)]"
    >
      {/* Window Manager Title Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-rose-500/25 bg-[#080611]/95 px-4 py-2.5 font-mono text-xs">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="truncate text-slate-100">
            <span className="text-[#FF1E42]">◆</span>{' '}
            {t.terminal.windowTitle.replace(/^◆\s*/, '')}
          </span>
          <span className="hidden rounded-[2px] border border-violet-500/35 bg-violet-500/10 px-1.5 py-0.5 text-[10px] text-violet-300 sm:inline-block">
            {t.terminal.ttyTag}
          </span>
        </div>

        {/* Minimal Wired WM Window Indicators */}
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-slate-600/70" />
          <span className="h-2.5 w-2.5 border border-violet-400/75" />
          <span className="h-2.5 w-2.5 border border-[#FF1E42] bg-[#FF1E42]/45 shadow-[0_0_8px_rgba(255,30,66,0.5)]" />
        </div>
      </div>

      {/* Main Terminal Body */}
      <div className="space-y-5 p-5 sm:p-6">
        {/* Multi-Line ASCII Block-Pixel Banner + Crimson/Violet Signal Rules + Tagline */}
        <div className="space-y-4 border-b border-violet-500/20 pb-5">
          <div className="space-y-2.5">
            {/* Top Signal Line */}
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-[1px] w-8 bg-[#FF1E42]" />
              <span className="h-[1px] flex-1 bg-gradient-to-r from-[#8B5CF6]/70 via-rose-500/30 to-transparent" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-violet-300/60">
                0x2F71
              </span>
            </div>

            {/* Block-Pixel Banner: 1 row on wide screens, 2 clean stacked rows on narrow screens */}
            <div
              role="img"
              aria-label="WIRED ALT GIRL"
              className="flex flex-col gap-2 overflow-hidden py-1 xl:flex-row xl:items-center xl:gap-4"
            >
              <pre
                aria-hidden="true"
                className="font-mono text-[7px] leading-[1.08] text-[#FF1E42] drop-shadow-[0_0_10px_rgba(255,30,66,0.35)] sm:text-[8.5px] md:text-[9.5px] xl:text-[8.5px] 2xl:text-[9.5px]"
              >
                {BANNER_WIRED}
              </pre>
              <pre
                aria-hidden="true"
                className="font-mono text-[6px] leading-[1.08] text-violet-300 drop-shadow-[0_0_10px_rgba(139,92,246,0.32)] sm:text-[8px] md:text-[9px] xl:text-[8.5px] 2xl:text-[9.5px]"
              >
                {BANNER_ALT_GIRL}
              </pre>
            </div>

            {/* Bottom Signal Line */}
            <div
              aria-hidden="true"
              className="h-[1px] w-full bg-gradient-to-r from-[#FF1E42]/65 via-[#8B5CF6]/55 to-transparent"
            />
          </div>

          {/* Sharp Underground 1-Line Manifesto */}
          <p className="text-sm leading-relaxed text-slate-300">
            {t.terminal.manifesto}
          </p>

          {/* Tactile Clickable Quick-Command Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
              {t.terminal.quickCommandsLabel}
            </span>
            {BUILTIN_COMMANDS.map((cmd) => {
              const isCurrent = latestKind === cmd;
              return (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => handleChipClick(cmd)}
                  className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42] ${
                    isCurrent
                      ? 'border-rose-500/75 bg-rose-500/20 text-slate-50 shadow-[0_0_14px_rgba(255,30,66,0.2)]'
                      : 'border-violet-500/30 bg-[#080611]/90 text-slate-300 hover:border-violet-400/70 hover:bg-violet-500/15 hover:text-slate-50'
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
                <span className="shrink-0 text-[#FF1E42]">
                  {SITE_CONFIG.terminalPrompt}
                </span>
                <span className="break-all font-medium text-slate-100">
                  {entry.rawCommand}
                </span>
              </div>

              {/* Structured Output */}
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

        {/* Interactive Prompt Input Bar */}
        <div className="border-t border-violet-500/20 pt-5">
          <form
            onSubmit={handleSubmit}
            onClick={() => inputRef.current?.focus()}
            className="flex cursor-text flex-wrap items-center gap-2 rounded-[2px] border border-violet-500/45 bg-[#06050B]/95 px-3.5 py-2.5 transition-colors focus-within:border-[#FF1E42]/80 focus-within:shadow-[0_0_18px_rgba(255,30,66,0.16)]"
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
                className="w-full bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-sm"
              />

              {inlineSuggestion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 font-mono text-xs text-violet-300/45 sm:text-sm"
                >
                  <span className="invisible">{inputValue}</span>
                  {inlineSuggestion}
                </span>
              )}
            </div>

            <button
              type="submit"
              aria-label={t.terminal.runButtonLabel}
              className="shrink-0 cursor-pointer rounded-[2px] border border-rose-500/60 bg-rose-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-100 transition-colors hover:border-[#FF1E42] hover:bg-rose-500/35 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF1E42]"
            >
              {t.terminal.runButtonLabel}
            </button>
          </form>

          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400/80">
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
