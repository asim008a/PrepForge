import { forwardRef } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';

export const CURATED_TARGET_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full-Stack Developer',
  'Software Engineer',
  'Data Analyst',
];

export const CUSTOM_ROLE_OPTION = 'Custom role';

export const TargetRoleSelector = forwardRef(function TargetRoleSelector(
  {
    selectedOption = '',
    customRole = '',
    onSelectOption,
    onCustomRoleChange,
    error = '',
  },
  customInputRef
) {
  const options = [...CURATED_TARGET_ROLES, CUSTOM_ROLE_OPTION];
  const isCustom = selectedOption === CUSTOM_ROLE_OPTION;

  return (
    <Card padding="md">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-ink">Target role</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Select the role you are preparing for, or enter a custom title.
          </p>
        </div>
        <Badge tone="cobalt" size="sm">
          Required
        </Badge>
      </div>

      <fieldset className="space-y-3">
        <legend className="sr-only">Target role</legend>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((option) => {
            const isSelected = selectedOption === option;
            return (
              <label
                key={option}
                className={[
                  'flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors',
                  'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1',
                  isSelected
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border bg-surface text-ink hover:border-border-strong hover:bg-canvas/50',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name="target-role-option"
                  value={option}
                  checked={isSelected}
                  onChange={() => onSelectOption?.(option)}
                  className="h-4 w-4 shrink-0 accent-primary focus:outline-none"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>

        {isCustom && (
          <div className="pt-2">
            <Input
              ref={customInputRef}
              id="setup-custom-role"
              label="Custom role title"
              required
              placeholder="e.g., Site Reliability Engineer"
              value={customRole}
              onChange={(e) => onCustomRoleChange?.(e.target.value)}
              error={error}
              hint="Enter at least 2 characters."
            />
          </div>
        )}

        {error && !isCustom && (
          <p role="alert" className="text-xs font-medium text-danger">
            {error}
          </p>
        )}
      </fieldset>
    </Card>
  );
});
