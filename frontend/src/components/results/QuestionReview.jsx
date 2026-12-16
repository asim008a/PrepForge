import { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AccordionItem } from '../ui/AccordionItem';

const DIFFICULTY_TONE = {
  easy: 'emerald',
  medium: 'cobalt',
  hard: 'amber',
};

export function QuestionReview({ questionReviews = [] }) {
  const [openIds, setOpenIds] = useState(() =>
    questionReviews[0]?.id ? [questionReviews[0].id] : []
  );

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section aria-labelledby="question-review-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id="question-review-heading" className="text-base font-semibold text-ink">
            Question-by-question review
          </h3>
          <p className="text-xs text-ink-secondary">
            Inspect each original prompt, your saved response, and illustrative sample feedback.
          </p>
        </div>
        <Badge tone="cobalt" size="sm">
          Sample feedback
        </Badge>
      </div>

      <Card padding="none">
        {questionReviews.length === 0 ? (
          <div className="p-6 text-sm text-ink-secondary">
            No questions were recorded for this interview session.
          </div>
        ) : (
          questionReviews.map((item) => {
          const difficultyKey = (item.difficulty || 'medium').toLowerCase();
          const difficultyLabel =
            difficultyKey.charAt(0).toUpperCase() + difficultyKey.slice(1);

          return (
            <AccordionItem
              key={item.id}
              isOpen={openIds.includes(item.id)}
              onToggle={() => toggleItem(item.id)}
              title={
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                    Q{item.questionNumber}
                  </span>
                  <span className="font-medium text-ink">{item.category}</span>
                </div>
              }
              meta={
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={DIFFICULTY_TONE[difficultyKey] || 'cobalt'} size="sm">
                    {difficultyLabel}
                  </Badge>
                  <Badge tone={item.isAnswered ? 'emerald' : 'neutral'} size="sm">
                    {item.isAnswered ? 'Answered' : 'Not answered'}
                  </Badge>
                </div>
              }
            >
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-ink-muted">Original question</p>
                  <p className="mt-1 max-w-prose text-sm font-medium text-ink">
                    {item.question}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-ink-muted">Your saved answer</p>
                  {item.isAnswered ? (
                    <div className="mt-1.5 rounded-lg border border-border bg-surface p-3.5 text-sm leading-relaxed text-ink whitespace-pre-wrap">
                      {item.savedAnswer}
                    </div>
                  ) : (
                    <div className="mt-1.5 rounded-lg border border-dashed border-border-strong bg-surface px-3.5 py-3 text-sm italic text-ink-muted">
                      Not answered
                    </div>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-surface p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-ink">Illustrative feedback</p>
                      <Badge tone="neutral" size="sm">
                        Sample feedback
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {item.sampleFeedback}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-surface p-3.5">
                    <p className="text-xs font-semibold text-ink">Suggested improvement</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {item.suggestedImprovement}
                    </p>
                  </div>
                </div>
              </div>
            </AccordionItem>
          );
          })
        )}
      </Card>
    </section>
  );
}
