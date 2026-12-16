export function InterviewProgress({
  questions = [],
  currentIndex = 0,
  answersById = {},
  onSelectQuestion,
  isPaused = false,
}) {
  const totalQuestions = questions.length;
  const answeredCount = questions.filter((q) => Boolean((answersById[q.id]?.text || '').trim())).length;
  const percent = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <section
      aria-labelledby="interview-progress-heading"
      className="rounded-xl border border-booth-border bg-booth-surface p-5 text-booth-ink"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="interview-progress-heading" className="text-sm font-semibold text-booth-ink">
          Interview progress
        </h2>
        <span className="font-mono text-xs text-slate-300 tabular-nums">{percent}%</span>
      </div>

      <div
        role="progressbar"
        aria-label="Interview completion progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-booth-bg"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-b border-booth-border pb-4 text-xs">
        <div>
          <dt className="text-slate-400">Current question</dt>
          <dd className="mt-0.5 font-mono text-sm font-semibold text-booth-ink tabular-nums">
            {totalQuestions > 0 ? `${currentIndex + 1} / ${totalQuestions}` : '0 / 0'}
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">Answered</dt>
          <dd className="mt-0.5 font-mono text-sm font-semibold text-booth-ink tabular-nums">
            {answeredCount} / {totalQuestions}
          </dd>
        </div>
      </dl>

      {totalQuestions > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-xs text-slate-400">Question map</p>
          <div className="grid grid-cols-4 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean((answersById[q.id]?.text || '').trim());

              return (
                <button
                  key={q.id}
                  type="button"
                  disabled={isPaused}
                  aria-label={`Go to question ${idx + 1}${isAnswered ? ' (answered)' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => onSelectQuestion?.(idx)}
                  className={[
                    'flex h-8 items-center justify-center gap-1 rounded-md border font-mono text-xs font-medium tabular-nums transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-booth-surface',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    isCurrent
                      ? 'border-primary bg-primary text-white'
                      : isAnswered
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400'
                      : 'border-booth-border bg-booth-bg text-slate-300 hover:border-slate-500',
                  ].join(' ')}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
