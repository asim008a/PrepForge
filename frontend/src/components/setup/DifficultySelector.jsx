export const DIFFICULTY_OPTIONS = [
  {
    value: 'easy',
    label: 'Easy',
    description: 'Fundamentals and basic concepts.',
  },
  {
    value: 'medium',
    label: 'Medium',
    description: 'Practical application and moderate problem-solving.',
  },
  {
    value: 'hard',
    label: 'Hard',
    description: 'Advanced concepts and deeper reasoning.',
  },
];

export function DifficultySelector({ value = 'medium', onChange, error = '' }) {
  const selectedOption =
    DIFFICULTY_OPTIONS.find((item) => item.value === value) || DIFFICULTY_OPTIONS[1];

  return (
    <fieldset className="space-y-2.5">
      <legend className="text-sm font-medium text-ink">
        Difficulty level <span className="text-danger" aria-hidden="true">*</span>
      </legend>

      <div
        role="radiogroup"
        aria-label="Difficulty level"
        className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-canvas p-1"
      >
        {DIFFICULTY_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          return (
            <label
              key={option.value}
              className={[
                'flex cursor-pointer items-center justify-center rounded-md px-3 py-1.5 text-center text-sm font-medium transition-colors',
                'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1',
                isSelected
                  ? 'bg-surface text-primary shadow-subtle border border-border'
                  : 'border border-transparent text-ink-secondary hover:text-ink',
              ].join(' ')}
            >
              <input
                type="radio"
                name="interview-difficulty-option"
                value={option.value}
                checked={isSelected}
                onChange={() => onChange?.(option.value)}
                className="sr-only"
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>

      <p className="text-xs text-ink-secondary">
        <span className="font-medium text-ink">{selectedOption.label}:</span>{' '}
        {selectedOption.description}
      </p>

      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
