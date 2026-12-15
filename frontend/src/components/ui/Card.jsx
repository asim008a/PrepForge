const VARIANT_CLASSES = {
  default: 'bg-surface border-border text-ink',
  muted: 'bg-surface-muted border-border text-ink',
  booth: 'bg-booth-bg border-booth-border text-booth-ink',
};

const PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  variant = 'default',
  padding = 'md',
  header = null,
  footer = null,
  className = '',
  children,
  ...props
}) {
  const isBooth = variant === 'booth';
  const dividerClass = isBooth ? 'border-booth-border' : 'border-border';
  const paddingClass = PADDING_CLASSES[padding] || PADDING_CLASSES.md;

  if (header || footer) {
    return (
      <div
        className={[
          'overflow-hidden rounded-xl border',
          VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {header && (
          <div className={`border-b ${dividerClass} px-6 py-4`}>{header}</div>
        )}
        <div className={paddingClass}>{children}</div>
        {footer && (
          <div
            className={[
              'border-t px-6 py-3.5',
              dividerClass,
              isBooth ? 'bg-booth-surface/60' : 'bg-canvas/50',
            ].join(' ')}
          >
            {footer}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={[
        'rounded-xl border',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        paddingClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
