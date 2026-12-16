import { ArrowDown, CheckCircle2, FileText, GitBranch, Layers, Target } from 'lucide-react';

const ICON_MAP = {
  'file-text': FileText,
  target: Target,
  'git-branch': GitBranch,
};

export function ConnectedPreparationSection({ data }) {
  return (
    <section
      aria-labelledby="connected-prep-heading"
      className="w-full border-t border-booth-border bg-booth-bg py-16 text-booth-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="connected-prep-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-booth-ink sm:text-3xl lg:text-[34px]"
          >
            {data.heading}
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-slate-300 sm:text-base">
            {data.description}
          </p>
        </div>

        {/* Three connected input signals */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {data.inputs.map((item, index) => {
            const Icon = ICON_MAP[item.iconName] || FileText;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-booth-border bg-booth-surface p-6 transition-colors hover:border-slate-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/15 text-blue-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      Input 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-booth-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>

                <p className="mt-5 border-t border-booth-border pt-3 font-mono text-xs text-slate-400">
                  {item.signals}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop convergence bus */}
        <div aria-hidden="true" className="hidden lg:block">
          <div className="grid grid-cols-3 gap-5">
            <div className="flex justify-center">
              <div className="flex flex-col items-center">
                <span className="h-2 w-2 rounded-full border border-blue-400 bg-booth-bg" />
                <span className="h-6 w-px bg-booth-border" />
              </div>
            </div>
            <div className="flex justify-center">
              <div className="flex flex-col items-center">
                <span className="h-2 w-2 rounded-full border border-blue-400 bg-booth-bg" />
                <span className="h-6 w-px bg-booth-border" />
              </div>
            </div>
            <div className="flex justify-center">
              <div className="flex flex-col items-center">
                <span className="h-2 w-2 rounded-full border border-blue-400 bg-booth-bg" />
                <span className="h-6 w-px bg-booth-border" />
              </div>
            </div>
          </div>

          <div className="mx-auto w-[calc(66.666%+10px)] border-t border-booth-border" />

          <div className="flex flex-col items-center">
            <span className="h-6 w-px bg-primary/70" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/50 bg-primary/20 text-blue-300">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span className="h-3 w-px bg-primary/70" />
          </div>
        </div>

        {/* Mobile convergence stem */}
        <div aria-hidden="true" className="flex flex-col items-center py-3 lg:hidden">
          <span className="h-4 w-px bg-booth-border" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/50 bg-primary/20 text-blue-300">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          <span className="h-4 w-px bg-booth-border" />
        </div>

        {/* Converged output panel */}
        <div className="rounded-xl border border-primary/40 bg-booth-surface p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-medium text-blue-200">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{data.output.badge}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-booth-ink sm:text-xl">
                {data.output.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {data.output.description}
              </p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:min-w-[260px]">
              {data.output.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2.5 rounded-lg border border-booth-border bg-booth-bg/80 px-3.5 py-2.5 text-sm text-booth-ink"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
