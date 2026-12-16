import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GitBranch, PlayCircle, ChevronDown } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const ICON_BY_ID = {
  'weak-concepts': BookOpen,
  'github-review': GitBranch,
  'new-mock': PlayCircle,
};

export function RecommendedActions({ recommendations = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section aria-labelledby="recommended-actions-heading" className="space-y-3">
      <div>
        <h3 id="recommended-actions-heading" className="text-base font-semibold text-ink">
          Recommended next steps
        </h3>
        <p className="text-xs text-ink-secondary">
          Structured actions to tighten readiness before your next interview.
        </p>
      </div>

      <Card padding="none">
        {recommendations.length === 0 ? (
          <div className="p-5 text-sm text-ink-secondary">
            No recommended next steps available right now.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {recommendations.map((item) => {
            const Icon = ICON_BY_ID[item.id] || BookOpen;
            const isExpanded = expandedId === item.id;

            if (item.actionType === 'route' && item.to) {
              return (
                <li key={item.id} className="bg-canvas/40 p-5">
                  <div className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                      <div className="mt-3.5">
                        <Button
                          as={Link}
                          to={item.to}
                          variant="primary"
                          size="md"
                          className="w-full"
                        >
                          {item.actionLabel || item.title}
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={item.id} className="p-5">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="flex w-full items-start justify-between gap-3 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-secondary" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {item.description}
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

                {isExpanded && item.tip && (
                  <div className="mt-3 rounded-lg border border-border bg-surface-muted/70 px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
                    {item.tip}
                  </div>
                )}
              </li>
            );
          })}
          </ul>
        )}
      </Card>
    </section>
  );
}
