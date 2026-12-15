const TONE_BAR_CLASSES = {
  cobalt: 'bg-primary',
  emerald: 'bg-success',
  amber: 'bg-warning',
  crimson: 'bg-danger',
};

export function ProgressBar({
  value = 0,
  label = '',
  tone = 'cobalt',
  showValue = false,
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div className={['space-y-1.5', className].filter(Boolean).join(' ')}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label && <span className="font-medium text-ink-secondary">{label}</span>}
          {showValue && (
            <span className="font-mono font-medium text-ink tabular-nums">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        className="h-2 w-full overflow-hidden rounded-full bg-surface-muted"
      >
        <div
          className={[
            'h-full rounded-full transition-[width] duration-300 ease-out',
            TONE_BAR_CLASSES[tone] || TONE_BAR_CLASSES.cobalt,
          ].join(' ')}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
