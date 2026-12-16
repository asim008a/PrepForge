import { CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function StrengthsSection({ strengths = [] }) {
  return (
    <Card
      padding="none"
      header={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">Strengths</h3>
          <Badge tone="neutral" size="sm">
            Illustrative evaluation
          </Badge>
        </div>
      }
    >
      {strengths.length === 0 ? (
        <div className="p-5 text-sm text-ink-secondary">
          No strengths were recorded for this illustrative session report.
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {strengths.map((item) => (
            <li key={item.id} className="p-5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {item.explanation}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
