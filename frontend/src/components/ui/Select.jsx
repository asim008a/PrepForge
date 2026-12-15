import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { FieldShell, getControlClasses } from './fieldUtils';

export const Select = forwardRef(function Select(
  {
    id,
    label,
    value,
    onChange,
    options = [],
    placeholder,
    error = '',
    hint = '',
    required = false,
    className = '',
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <FieldShell
      inputId={inputId}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      {(describedBy) => (
        <div className="relative">
          <select
            ref={ref}
            id={inputId}
            value={value}
            onChange={onChange}
            required={required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={getControlClasses({
              hasError: Boolean(error),
              className: ['h-10 appearance-none pl-3 pr-9', className].filter(Boolean).join(' '),
            })}
            {...props}
          >
            {placeholder && (
              <option value="" disabled={required}>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
        </div>
      )}
    </FieldShell>
  );
});
