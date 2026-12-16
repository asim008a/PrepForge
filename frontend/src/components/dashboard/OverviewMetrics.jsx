import { CheckCircle2, Gauge, Clock, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';

export function OverviewMetrics({ metrics }) {
  const items = [
    {
      label: 'Interviews completed',
      value: String(metrics?.interviewsCompleted ?? 0),
      context: 'Sample practice loops finished',
      icon: CheckCircle2,
    },
    {
      label: 'Average readiness score',
      value: metrics?.averageReadinessScore ? `${metrics.averageReadinessScore} / 100` : '—',
      context: 'Illustrative rubric average',
      icon: Gauge,
    },
    {
      label: 'Preparation hours',
      value: `${metrics?.preparationHours ?? 0} hrs`,
      context: 'Focused review & rehearsal',
      icon: Clock,
    },
    {
      label: 'Skills requiring improvement',
      value: String(metrics?.skillsRequiringImprovement ?? 0),
      context: 'Flagged for targeted practice',
      icon: AlertCircle,
    },
  ];

  return (
    <section aria-labelledby="overview-metrics-heading" className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="overview-metrics-heading" className="text-sm font-semibold text-ink">
          Preparation overview
        </h3>
        <span className="text-xs text-ink-muted">Sample metrics for workspace preview</span>
      </div>

      <Card padding="none">
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={[
                  'p-5',
                  idx >= 2 ? 'sm:border-t sm:border-border lg:border-t-0' : '',
                  idx % 2 === 1 ? 'sm:border-l sm:border-border lg:border-l-0' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ink-secondary">{item.label}</span>
                  <Icon className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                </div>
                <p className="mt-2.5 font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{item.context}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
