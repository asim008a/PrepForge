import { AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function ImprovementAreas({ areas = [] }) {
  return (
    <Card
      padding="none"
      header={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">Areas to improve</h3>
          <Badge tone="neutral" size="sm">
            Illustrative evaluation
          </Badge>
        </div>
      }
    >
      {areas.length === 0 ? (
        <div className="p-5 text-sm text-ink-secondary">
          No improvement priorities were flagged for this illustrative session report.
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {areas.map((item) => (
            <li key={item.id} className="space-y-2 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                </div>
                <Badge tone={item.tone || 'amber'} size="sm">
                  {item.priority}
                </Badge>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">{item.explanation}</p>
              <p className="rounded-md border border-border bg-canvas px-3 py-2 text-xs text-ink-secondary">
                <span className="font-semibold text-ink">Suggested action: </span>
                {item.suggestedAction}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
