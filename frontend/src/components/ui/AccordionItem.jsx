import { useId } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function AccordionItem({
  title,
  meta = null,
  isOpen = false,
  onToggle,
  children,
  className = '',
}) {
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();
  const buttonId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  return (
    <div className={['border-b border-border last:border-b-0', className].filter(Boolean).join(' ')}>
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-canvas/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="min-w-0 flex-1 text-sm font-medium text-ink">{title}</div>
        <div className="flex shrink-0 items-center gap-3">
          {meta}
          <ChevronDown
            className={[
              'h-4 w-4 text-ink-muted transition-transform duration-200 motion-reduce:transition-none',
              isOpen ? 'rotate-180 text-ink' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-hidden="true"
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
            className="overflow-hidden"
          >
            <div className="border-t border-border/70 bg-canvas/40 px-5 py-4 text-sm text-ink-secondary">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
