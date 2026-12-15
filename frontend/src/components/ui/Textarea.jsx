import { forwardRef, useId } from 'react';
import { FieldShell, getControlClasses } from './fieldUtils';

export const Textarea = forwardRef(function Textarea(
  {
    id,
    label,
    value,
    onChange,
    placeholder,
    rows = 6,
    maxLength,
    showCount = false,
    monospace = false,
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
  const currentLength =
    typeof value === 'string'
      ? value.length
      : typeof props.defaultValue === 'string'
      ? props.defaultValue.length
      : 0;

  return (
    <FieldShell
      inputId={inputId}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      {(describedBy) => (
        <div>
          <textarea
            ref={ref}
            id={inputId}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            required={required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={getControlClasses({
              hasError: Boolean(error),
              className: [
                'min-h-[140px] p-3 resize-y',
                monospace ? 'font-mono text-sm leading-relaxed' : 'text-[15px] leading-[1.6]',
                className,
              ]
                .filter(Boolean)
                .join(' '),
            })}
            {...props}
          />
          {(showCount || maxLength) && (
            <div className="mt-1 flex justify-end">
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {currentLength}
                {maxLength ? ` / ${maxLength}` : ' chars'}
              </span>
            </div>
          )}
        </div>
      )}
    </FieldShell>
  );
});
