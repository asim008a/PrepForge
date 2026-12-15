import { useId, useRef } from 'react';
import { Badge } from './Badge';

export function Tabs({
  items = [],
  activeId,
  onChange,
  ariaLabel = 'Section tabs',
  className = '',
  panelClassName = '',
  children = null,
}) {
  const baseId = useId();
  const tabRefs = useRef([]);

  const activeItem = items.find((item) => item.id === activeId) || items[0] || null;
  const hasPanelContent = Boolean(activeItem?.content !== undefined || children);

  const handleKeyDown = (event, index) => {
    if (items.length === 0) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetItem = items[nextIndex];
      if (targetItem) {
        onChange?.(targetItem.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={[
          'inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-border bg-surface-muted p-1',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {items.map((item, index) => {
          const isActive = item.id === activeItem?.id;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={isActive}
              aria-controls={hasPanelContent ? panelId : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange?.(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={[
                'inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                isActive
                  ? 'border border-border bg-surface text-ink'
                  : 'border border-transparent text-ink-secondary hover:text-ink',
              ].join(' ')}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge !== null && (
                <Badge tone={isActive ? 'cobalt' : 'neutral'} size="sm">
                  {item.badge}
                </Badge>
              )}
            </button>
          );
        })}
      </div>

      {hasPanelContent && activeItem && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.id}`}
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className={[
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg',
            panelClassName,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {activeItem.content !== undefined ? activeItem.content : children}
        </div>
      )}
    </div>
  );
}
