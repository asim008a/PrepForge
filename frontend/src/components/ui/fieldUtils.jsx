/**
 * Internal shared form field chrome (label, hint, error) and base input classes
 * so Input, Textarea, and Select stay DRY and visually uniform.
 */

export function getControlClasses({ hasError = false, className = '' }) {
  return [
    'w-full rounded-md border bg-surface text-sm text-ink placeholder:text-ink-muted',
    'transition-colors focus:outline-none',
    hasError
      ? 'border-danger focus:border-danger focus:ring-2 focus:ring-danger/15'
      : 'border-border hover:border-border-strong focus:border-primary focus:shadow-[var(--focus-ring-soft)]',
    'disabled:bg-surface-muted disabled:text-ink-muted disabled:cursor-not-allowed',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function FieldShell({
  inputId,
  label,
  required = false,
  hint = '',
  error = '',
  children,
}) {
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-ink"
        >
          {label}
          {required ? (
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      )}
      {children(describedBy)}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
