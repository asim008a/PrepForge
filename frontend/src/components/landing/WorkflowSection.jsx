import { FileText, Target, GitBranch, Mic } from 'lucide-react';

const ICON_MAP = {
  'file-text': FileText,
  target: Target,
  'git-branch': GitBranch,
  mic: Mic,
};

export function WorkflowSection({ steps = [] }) {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="scroll-mt-20 border-t border-border bg-surface py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="workflow-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[28px]"
          >
            A preparation workflow built around you.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Move from uploaded context to structured mock practice in four deliberate steps.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map((item, index) => {
            const Icon = ICON_MAP[item.iconName] || FileText;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={item.step}
                className={[
                  'relative flex flex-col border-l-2 border-border pl-5 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-6',
                  !isLast ? 'lg:pr-6' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-canvas text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                    Step {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
