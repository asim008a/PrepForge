import { Link } from 'react-router-dom';

export function BrandMark({
  to = '/',
  variant = 'light',
  compact = false,
  showTagline = false,
  className = '',
}) {
  const isDark = variant === 'dark';

  return (
    <Link
      to={to}
      className={[
        'inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border',
          isDark
            ? 'border-booth-border bg-booth-surface text-booth-ink'
            : 'border-primary/20 bg-primary text-white',
        ].join(' ')}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3H12.5V5.5H5.5V7.25H10.5V9.5H5.5V13H3V3Z"
            fill="currentColor"
          />
          <rect x="10.5" y="10.5" width="2.5" height="2.5" rx="0.5" fill="currentColor" opacity="0.7" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={[
              'font-sans text-[15px] font-semibold tracking-[-0.02em]',
              isDark ? 'text-booth-ink' : 'text-ink',
            ].join(' ')}
          >
            PrepForge
          </span>
          {showTagline && (
            <span
              className={[
                'mt-0.5 text-[11px] font-normal',
                isDark ? 'text-slate-400' : 'text-ink-muted',
              ].join(' ')}
            >
              Build and refine interview skills
            </span>
          )}
        </span>
      )}
      {compact && <span className="sr-only">PrepForge</span>}
    </Link>
  );
}
