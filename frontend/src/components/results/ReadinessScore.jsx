import { Info } from 'lucide-react';
import { getReadinessBand } from '../../utils/formatters';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

export function ReadinessScore({ readiness }) {
  const score = Number(readiness?.score) || 0;
  const band = getReadinessBand(score);

  return (
    <Card
      padding="lg"
      header={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">Overall readiness score</h3>
          <Badge tone="cobalt" size="sm">
            Illustrative evaluation
          </Badge>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
              {score}
            </span>
            <span className="font-mono text-sm text-ink-muted">/ 100</span>
          </div>

          <Badge tone={band.tone} size="md">
            {band.label}
          </Badge>
        </div>

        <ProgressBar value={score} label="Overall readiness score" tone={band.tone} />

        <p className="text-sm leading-relaxed text-ink-secondary">
          {readiness?.interpretation}
        </p>

        <div className="flex items-start gap-2 rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-xs text-ink-secondary">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{readiness?.disclaimer}</span>
        </div>
      </div>
    </Card>
  );
}
