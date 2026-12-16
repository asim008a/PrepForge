import { forwardRef } from 'react';
import { Input } from '../ui/Input';

export const CUSTOM_ROUND_VALUE = 'Custom';

export const INTERVIEW_ROUND_OPTIONS = [
  { value: 'HR', code: 'HR', label: 'Human Resources' },
  { value: 'TR', code: 'TR', label: 'Technical Round' },
  { value: 'MR', code: 'MR', label: 'Managerial Round' },
  { value: CUSTOM_ROUND_VALUE, code: 'Custom', label: 'User-defined round' },
];

export const RoundSelector = forwardRef(function RoundSelector(
  {
    selectedRounds = [],
    customRoundName = '',
    onToggleRound,
    onCustomRoundChange,
    error = '',
  },
  customInputRef
) {
  const isCustomSelected = selectedRounds.includes(CUSTOM_ROUND_VALUE);

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-ink">
        Interview rounds <span className="text-danger" aria-hidden="true">*</span>
      </legend>
      <p className="text-xs text-ink-secondary">
        Select one or more round types to shape your preparation session.
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {INTERVIEW_ROUND_OPTIONS.map((option) => {
          const isChecked = selectedRounds.includes(option.value);
          return (
            <label
              key={option.value}
              className={[
                'flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors',
                'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1',
                isChecked
                  ? 'border-primary bg-primary-soft text-primary'
                  : 'border-border bg-surface text-ink hover:border-border-strong hover:bg-canvas/50',
              ].join(' ')}
            >
              <input
                type="checkbox"
                name="interview-round-option"
                value={option.value}
                checked={isChecked}
                onChange={() => onToggleRound?.(option.value)}
                className="h-4 w-4 shrink-0 rounded border-border-strong accent-primary focus:outline-none"
              />
              <span className="min-w-0 truncate">
                <span className="font-mono text-xs font-semibold">{option.code}</span>
                <span className="mx-1.5 text-ink-muted" aria-hidden="true">
                  —
                </span>
                <span className={isChecked ? 'font-medium text-primary' : 'text-ink-secondary'}>
                  {option.label}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      {isCustomSelected && (
        <div className="pt-1">
          <Input
            ref={customInputRef}
            id="setup-custom-round"
            label="Custom round name"
            required
            placeholder="e.g., System Design, Bar Raiser, or Portfolio Review"
            value={customRoundName}
            onChange={(e) => onCustomRoundChange?.(e.target.value)}
            error={error}
            hint="Enter at least 2 characters for your custom round."
          />
        </div>
      )}

      {error && !isCustomSelected && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
});
