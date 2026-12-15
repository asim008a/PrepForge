const TONE_CLASSES = {
  neutral: 'bg-surface-muted text-ink-secondary border-border',
  cobalt: 'bg-primary-soft text-primary border-primary/20',
  emerald: 'bg-success-soft text-success border-success/20',
  amber: 'bg-warning-soft text-warning border-warning/20',
  crimson: 'bg-danger-soft text-danger border-danger/20',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs',
};

export function Badge({
  tone = 'neutral',
  size = 'sm',
  className = '',
  children,
  ...props
}) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border font-medium leading-tight whitespace-nowrap',
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        SIZE_CLASSES[size] || SIZE_CLASSES.sm,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  );
}
