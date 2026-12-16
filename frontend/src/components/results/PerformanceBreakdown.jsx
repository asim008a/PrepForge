import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

export function PerformanceBreakdown({ breakdown = [] }) {
  return (
    <Card
      padding="lg"
      header={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">Performance breakdown</h3>
          <Badge tone="neutral" size="sm">
            Illustrative evaluation
          </Badge>
        </div>
      }
    >
      <div className="space-y-4">
        {breakdown.length === 0 ? (
          <p className="text-sm text-ink-secondary">
            No competency breakdown data is available for this session.
          </p>
        ) : (
          breakdown.map((item) => (
            <ProgressBar
              key={item.id}
              label={item.label}
              value={item.score}
              tone={item.tone || 'cobalt'}
              showValue
            />
          ))
        )}
      </div>
    </Card>
  );
}
