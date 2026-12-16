import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronDown, ListChecks, PlayCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const ICON_MAP = {
  'review-weak': BookOpen,
  'practice-questions': ListChecks,
  'another-interview': PlayCircle,
};

export function NextSteps({ steps = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <Card
      padding="none"
      header={
        <div>
          <h3 className="text-base font-semibold text-ink">Recommended next steps</h3>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Turn this review into a concrete preparation focus.
          </p>
        </div>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button as={Link} to="/dashboard" variant="secondary" size="md">
            Back to dashboard
          </Button>
          <Button as={Link} to="/setup" variant="primary" size="md">
            Start another interview
          </Button>
        </div>
      }
    >
      <ul className="divide-y divide-border">
        {steps.map((step) => {
          const Icon = ICON_MAP[step.id] || BookOpen;
          const isExpanded = expandedId === step.id;

          if (step.type === 'route' && step.to) {
            return (
              <li
                key={step.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>
                <Button as={Link} to={step.to} variant="secondary" size="sm" className="shrink-0">
                  Start another interview
                </Button>
              </li>
            );
          }

          return (
            <li key={step.id} className="p-5">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedId(isExpanded ? null : step.id)}
                className="flex w-full items-start justify-between gap-3 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-secondary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={[
                    'mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 motion-reduce:transition-none',
                    isExpanded ? 'rotate-180 text-ink' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-hidden="true"
                />
              </button>

              {isExpanded && step.tip && (
                <div className="mt-3 rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
                  {step.tip}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
