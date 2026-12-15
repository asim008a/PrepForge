import { forwardRef, useId } from 'react';
import { FieldShell, getControlClasses } from './fieldUtils';

export const Input = forwardRef(function Input(
  {
    id,
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    error = '',
    hint = '',
    required = false,
    rightElement = null,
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
          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={getControlClasses({
              hasError: Boolean(error),
              className: ['h-10 px-3', rightElement ? 'pr-10' : '', className]
                .filter(Boolean)
                .join(' '),
            })}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-2 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
      )}
    </FieldShell>
  );
});
