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
          className="border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-1 py-0.5 font-mono text-[0.9em] text-[#F1F5F9]"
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
    <div className="border border-[#7C3AED]/50 bg-[#070709] p-4 sm:p-5">
      <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#9333EA]">
        {t.terminal.helpTitle}
      </div>
      <div className="space-y-2 font-mono text-xs">
        {BUILTIN_COMMANDS.map((cmd) => (
          <div
            key={cmd}
            className="flex flex-col gap-1 border-b border-white/5 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onRunCommand(cmd)}
              className="w-fit cursor-pointer font-semibold text-[#FF1E42] underline-offset-4 hover:underline sm:w-24 sm:shrink-0 sm:text-left"
            >
              {cmd}
            </button>
            <span className="font-sans text-sm text-[#94A3B8]">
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
    <div className="space-y-3 border border-[#7C3AED]/50 bg-[#070709] p-4 sm:p-5">
      <div className="space-y-1 border-b border-white/10 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9333EA]">
          {t.projects.header}
        </div>
        <p className="text-sm text-[#94A3B8]">{t.projects.subtitle}</p>
      </div>

      <div className="space-y-3">
        {t.projects.items.map((project) => {
          const isLive = project.status === 'LIVE';
          const linkedCommand = project.command as BuiltinCommand | undefined;

          return (
            <div
              key={project.slug}
              className="border border-white/10 bg-[#0D0D12] p-3.5 transition-colors hover:border-[#7C3AED]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                  <span className="text-[#94A3B8]">{project.index} //</span>
                  <span className="font-semibold text-[#F1F5F9]">
                    {project.title}
                  </span>
                </div>

                <span
                  className={`border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest ${
                    isLive
                      ? 'border-[#E11D48] bg-[#E11D48]/15 text-[#FF1E42]'
                      : 'border-[#7C3AED] bg-[#7C3AED]/15 text-[#9333EA]'
                  }`}
                >
                  [{project.status}]
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {project.summary}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="border border-white/10 bg-[#070709] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]"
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
                      className="cursor-pointer border border-[#7C3AED]/60 px-2.5 py-1 font-mono text-[11px] text-[#F1F5F9] transition-colors hover:border-[#9333EA] hover:bg-[#7C3AED]/15"
                    >
                      [ {t.projects.inspectAction} ]
                    </button>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#E11D48]/70 px-2.5 py-1 font-mono text-[11px] text-[#F1F5F9] transition-colors hover:bg-[#E11D48]/20"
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
    <div className="space-y-3 border border-[#7C3AED]/50 bg-[#070709] p-4 sm:p-5">
      <div className="space-y-1 border-b border-white/10 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9333EA]">
          {t.labs.header}
        </div>
        <p className="text-sm text-[#94A3B8]">{t.labs.subtitle}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {t.labs.items.map((lab) => (
          <div
            key={lab.id}
            className="flex flex-col justify-between border border-white/10 bg-[#0D0D12] p-3.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[#94A3B8]">{lab.id}</span>
                <span
                  className={`border px-1.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                    lab.status === 'WIP'
                      ? 'border-[#E11D48]/70 text-[#FF1E42]'
                      : 'border-[#7C3AED]/70 text-[#9333EA]'
                  }`}
                >
                  [{lab.status}]
                </span>
              </div>
              <h3 className="mt-2 font-mono text-sm font-semibold text-[#F1F5F9]">
                {lab.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                {lab.summary}
              </p>
            </div>

            <div className="mt-3 border-t border-white/10 pt-2 font-mono text-[11px] text-[#9333EA]">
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
    <div className="space-y-4 border border-[#7C3AED]/50 bg-[#070709] p-4 sm:p-5">
      <div className="border-b border-white/10 pb-3">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9333EA]">
          {t.identity.header}
        </div>
        <div className="mt-1 font-mono text-sm font-semibold text-[#F1F5F9]">
          wiredaltgirl — <span className="text-[#E11D48]">{t.identity.role}</span>
        </div>
      </div>

      <div className="space-y-2.5 text-sm leading-relaxed text-[#F1F5F9]/90">
        {t.identity.bio.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Grouped Stack (No fake percentage bars) */}
      <div className="space-y-2.5 border-t border-white/10 pt-3">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
          {t.identity.stackHeader}
        </div>
        <div className="space-y-2">
          {stackRows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
            >
              <span className="w-40 shrink-0 font-mono text-xs text-[#94A3B8]">
                {row.label}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {row.items.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#7C3AED]/45 bg-[#0D0D12] px-2 py-0.5 font-mono text-[11px] text-[#F1F5F9]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Contacts */}
      <div className="space-y-2 border-t border-white/10 pt-3 font-mono text-xs">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
          {t.identity.contactsHeader}
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={SITE_CONFIG.links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 bg-[#0D0D12] px-3 py-1.5 text-[#F1F5F9] transition-colors hover:border-[#E11D48] hover:text-[#FF1E42]"
          >
            {t.identity.githubLabel}: {SITE_CONFIG.links.githubHandle} ↗
          </a>
          <a
            href={SITE_CONFIG.links.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 bg-[#0D0D12] px-3 py-1.5 text-[#F1F5F9] transition-colors hover:border-[#9333EA] hover:text-[#9333EA]"
          >
            {t.identity.telegramLabel}: {SITE_CONFIG.links.telegramHandle} ↗
          </a>
          <span className="border border-white/10 bg-[#0D0D12] px-3 py-1.5 text-[#94A3B8]">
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
    <div className="border border-[#E11D48]/60 bg-[#E11D48]/10 px-4 py-3 font-mono text-xs">
      <div className="text-[#FF1E42]">
        {t.terminal.unknownCommandPrefix}{' '}
        <span className="font-semibold text-[#F1F5F9]">{rawCommand}</span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[#94A3B8]">
        <span>{renderBackticks(t.terminal.unknownCommandHint)}</span>
        <button
          type="button"
          onClick={onRunHelp}
          className="cursor-pointer border border-[#E11D48]/60 bg-[#070709] px-2 py-0.5 text-[11px] text-[#F1F5F9] hover:border-[#FF1E42] hover:bg-[#E11D48]/20"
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
    <div className="border border-white/10 bg-[#070709] px-4 py-3 font-mono text-xs text-[#94A3B8]">
      {renderBackticks(t.terminal.clearedNotice)}
    </div>
  );
}
