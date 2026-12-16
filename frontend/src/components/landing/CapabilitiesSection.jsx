import { FileSearch, GitCompareArrows, GitBranch, MessageSquareCode, LineChart, Crosshair } from 'lucide-react';
import { Card } from '../ui/Card';

export function CapabilitiesSection({ data }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="border-t border-border bg-canvas py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="capabilities-heading"
            className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[28px]"
          >
            More than generic interview questions.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Every session combines your resume background, role expectations, and project context
            into structured evaluation signals.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Left column: Unified Resume + JD dossier + Dark GitHub technical panel */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Card padding="none" className="divide-y divide-border">
              <div className="p-6">
                <div className="flex items-center gap-2.5">
                  <FileSearch className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink">
                    {data.contextPillars[0].title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {data.contextPillars[0].description}
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2.5">
                  <GitCompareArrows className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink">
                    {data.contextPillars[1].title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {data.contextPillars[1].description}
                </p>
              </div>
            </Card>

            <Card variant="booth" padding="md" className="flex-1">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <h3 className="text-base font-semibold text-booth-ink">
                  {data.githubPillar.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {data.githubPillar.description}
              </p>
              <p className="mt-4 border-t border-booth-border pt-3 font-mono text-xs text-slate-400">
                {data.githubPillar.meta}
              </p>
            </Card>
          </div>

          {/* Right column: Wide AI Mock Interview panel + 2-column insights & focus */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Card padding="lg" className="flex-1">
              <div className="flex items-center gap-2.5">
                <MessageSquareCode className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">
                  {data.practicePillar.title}
                </h3>
              </div>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-secondary">
                {data.practicePillar.description}
              </p>
              <div className="mt-5 rounded-lg border border-border bg-canvas px-4 py-3 text-xs text-ink-secondary">
                {data.practicePillar.detail}
              </div>
            </Card>

            <div className="grid gap-5 sm:grid-cols-2">
              <Card variant="default" padding="md">
                <div className="flex items-center gap-2.5">
                  <LineChart className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink">
                    {data.insightPillars[0].title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {data.insightPillars[0].description}
                </p>
              </Card>

              <Card variant="muted" padding="md">
                <div className="flex items-center gap-2.5">
                  <Crosshair className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-ink">
                    {data.insightPillars[1].title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {data.insightPillars[1].description}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
