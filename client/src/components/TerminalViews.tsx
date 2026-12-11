import type { ReactNode } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';

export type BuiltinCommand =
  | 'help'
  | 'poker'
  | 'projects'
  | 'labs'
  | 'whoami'
  | 'clear';

export const BUILTIN_COMMANDS: readonly BuiltinCommand[] = [
  'help',
  'poker',
  'projects',
  'labs',
  'whoami',
  'clear',
];

function renderBackticks(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded-[2px] border border-violet-500/35 bg-violet-500/15 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-100"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function HelpView({
  onRunCommand,
}: {
  onRunCommand: (cmd: BuiltinCommand) => void;
}) {
  const { t } = useLocale();

  return (
    <div className="rounded-[2px] border border-violet-500/35 bg-[#100C1D] p-4 sm:p-5">
      <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
        {t.terminal.helpTitle}
      </div>
      <div className="space-y-2 font-mono text-xs">
        {BUILTIN_COMMANDS.map((cmd) => (
          <div
            key={cmd}
            className="flex flex-col gap-1 border-b border-violet-500/15 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onRunCommand(cmd)}
              className="w-fit cursor-pointer font-semibold text-[#FF1E42] underline-offset-4 hover:underline sm:w-24 sm:shrink-0 sm:text-left"
            >
              {cmd}
            </button>
            <span className="font-sans text-sm text-slate-300/90">
              {t.terminal.commands[cmd]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsView({
  onRunCommand,
}: {
  onRunCommand: (cmd: BuiltinCommand) => void;
}) {
  const { t } = useLocale();

  return (
    <div className="space-y-3 rounded-[2px] border border-violet-500/35 bg-[#100C1D] p-4 sm:p-5">
      <div className="space-y-1 border-b border-violet-500/20 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
          {t.projects.header}
        </div>
        <p className="text-sm text-slate-400">{t.projects.subtitle}</p>
      </div>

      <div className="space-y-3">
        {t.projects.items.map((project) => {
          const isLive = project.status === 'LIVE';
          const linkedCommand = project.command as BuiltinCommand | undefined;

          return (
            <div
              key={project.slug}
              className="rounded-[2px] border border-violet-500/20 bg-[#080611]/90 p-3.5 transition-colors hover:border-rose-500/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                  <span className="text-violet-400/80">{project.index} //</span>
                  <span className="font-semibold text-slate-100">
                    {project.title}
                  </span>
                </div>

                <span
                  className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${
                    isLive
                      ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                      : 'border-violet-500/50 bg-violet-500/15 text-violet-200'
                  }`}
                >
                  [{project.status}]
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                {project.summary}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-[2px] border border-violet-500/20 bg-[#100C1D] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {linkedCommand && (
                    <button
                      type="button"
                      onClick={() => onRunCommand(linkedCommand)}
                      className="cursor-pointer rounded-[2px] border border-violet-500/45 px-2.5 py-1 font-mono text-[11px] text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/20"
                    >
                      [ {t.projects.inspectAction} ]
                    </button>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[2px] border border-rose-500/60 px-2.5 py-1 font-mono text-[11px] text-slate-100 transition-colors hover:bg-rose-500/20"
                    >
                      [ {t.projects.openAction} ]
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LabsView() {
  const { t } = useLocale();

  return (
    <div className="space-y-3 rounded-[2px] border border-violet-500/35 bg-[#100C1D] p-4 sm:p-5">
      <div className="space-y-1 border-b border-violet-500/20 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
          {t.labs.header}
        </div>
        <p className="text-sm text-slate-400">{t.labs.subtitle}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {t.labs.items.map((lab) => (
          <div
            key={lab.id}
            className="flex flex-col justify-between rounded-[2px] border border-violet-500/20 bg-[#080611]/90 p-3.5 transition-colors hover:border-violet-400/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-slate-400">{lab.id}</span>
                <span
                  className={`rounded-[2px] border px-1.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                    lab.status === 'WIP'
                      ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                      : 'border-violet-500/50 bg-violet-500/15 text-violet-200'
                  }`}
                >
                  [{lab.status}]
                </span>
              </div>
              <h3 className="mt-2 font-mono text-sm font-semibold text-slate-100">
                {lab.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                {lab.summary}
              </p>
            </div>

            <div className="mt-3 border-t border-violet-500/15 pt-2 font-mono text-[11px] text-violet-300">
              {lab.focus}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WhoamiView() {
  const { t } = useLocale();

  const stackRows = [
    {
      label: t.identity.stackCategories.backend,
      items: SITE_CONFIG.coreStackGroups.backend,
    },
    {
      label: t.identity.stackCategories.frontend,
      items: SITE_CONFIG.coreStackGroups.frontend,
    },
    {
      label: t.identity.stackCategories.infra,
      items: SITE_CONFIG.coreStackGroups.infra,
    },
  ] as const;

  return (
    <div className="space-y-4 rounded-[2px] border border-violet-500/35 bg-[#100C1D] p-4 sm:p-5">
      <div className="border-b border-violet-500/20 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
          {t.identity.header}
        </div>
        <div className="mt-1 font-mono text-sm font-semibold text-slate-100">
          wiredaltgirl — <span className="text-rose-400">{t.identity.role}</span>
        </div>
      </div>

      <div className="space-y-2.5 text-sm leading-relaxed text-slate-200/90">
        {t.identity.bio.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Grouped Stack (No fake percentage bars) */}
      <div className="space-y-2.5 border-t border-violet-500/20 pt-3">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          {t.identity.stackHeader}
        </div>
        <div className="space-y-2">
          {stackRows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
            >
              <span className="w-40 shrink-0 font-mono text-xs text-slate-400">
                {row.label}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {row.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] border border-violet-500/35 bg-[#080611] px-2 py-0.5 font-mono text-[11px] text-violet-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Channels */}
      <div className="space-y-2 border-t border-violet-500/20 pt-3 font-mono text-xs">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          {t.identity.contactsHeader}
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={SITE_CONFIG.links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-violet-500/35 bg-[#080611] px-3 py-1.5 text-slate-100 transition-colors hover:border-rose-500/70 hover:text-rose-200"
          >
            {t.identity.githubLabel}: {SITE_CONFIG.links.githubHandle} ↗
          </a>
          <a
            href={SITE_CONFIG.links.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-violet-500/35 bg-[#080611] px-3 py-1.5 text-slate-100 transition-colors hover:border-violet-400 hover:text-violet-200"
          >
            {t.identity.telegramLabel}: {SITE_CONFIG.links.telegramHandle} ↗
          </a>
          <span className="rounded-[2px] border border-violet-500/20 bg-[#080611] px-3 py-1.5 text-slate-400">
            {t.identity.nodeLabel}: {SITE_CONFIG.nodeProvider}
          </span>
        </div>
      </div>
    </div>
  );
}

export function UnknownCommandView({
  rawCommand,
  onRunHelp,
}: {
  rawCommand: string;
  onRunHelp: () => void;
}) {
  const { t } = useLocale();

  return (
    <div className="rounded-[2px] border border-rose-500/50 bg-rose-500/10 px-4 py-3 font-mono text-xs">
      <div className="text-[#FF1E42]">
        {t.terminal.unknownCommandPrefix}{' '}
        <span className="font-semibold text-slate-100">{rawCommand}</span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-slate-300">
        <span>{renderBackticks(t.terminal.unknownCommandHint)}</span>
        <button
          type="button"
          onClick={onRunHelp}
          className="cursor-pointer rounded-[2px] border border-rose-500/60 bg-[#080611] px-2 py-0.5 text-[11px] text-slate-100 hover:border-[#FF1E42] hover:bg-rose-500/20"
        >
          [ help ]
        </button>
      </div>
    </div>
  );
}

export function ClearedView() {
  const { t } = useLocale();
  return (
    <div className="rounded-[2px] border border-violet-500/25 bg-[#100C1D] px-4 py-3 font-mono text-xs text-slate-300">
      {renderBackticks(t.terminal.clearedNotice)}
    </div>
  );
}
