const DIFFICULTY_STYLES = {
  easy: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
  medium: 'border-blue-500/40 bg-blue-500/15 text-blue-200',
  hard: 'border-amber-500/40 bg-amber-500/15 text-amber-200',
};

export function QuestionPanel({ question, currentIndex = 0, totalQuestions = 0 }) {
  if (!question) return null;

  const difficultyKey = (question.difficulty || 'medium').toLowerCase();
  const difficultyLabel = difficultyKey.charAt(0).toUpperCase() + difficultyKey.slice(1);

  return (
    <section
      aria-labelledby="active-question-heading"
      className="rounded-xl border border-booth-border bg-booth-surface p-6 text-booth-ink sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-booth-border pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-medium text-slate-300 tabular-nums">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="text-booth-border" aria-hidden="true">
            /
          </span>
          <span className="text-xs font-medium text-blue-300">{question.category}</span>
        </div>

        <span
          className={[
            'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
            DIFFICULTY_STYLES[difficultyKey] || DIFFICULTY_STYLES.medium,
          ].join(' ')}
        >
          {difficultyLabel}
        </span>
      </div>

      <h1
        id="active-question-heading"
        className="mt-5 max-w-[68ch] text-lg font-semibold leading-[1.45] tracking-[-0.01em] text-booth-ink sm:text-xl"
      >
        {question.question}
      </h1>

      {question.context && (
        <div className="mt-5 rounded-lg border border-booth-border bg-booth-bg p-4">
          <p className="mb-1.5 font-mono text-[11px] font-medium text-slate-400">
            Context
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
            {question.context}
          </pre>
        </div>
      )}
    </section>
  );
}
