import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LayoutDashboard, SlidersHorizontal, ClipboardCheck, LogOut, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const DEFAULT_NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/setup', label: 'New interview', icon: SlidersHorizontal },
  { to: '/results/sess-104', label: 'Session results', icon: ClipboardCheck },
];

function SidebarContent({
  user,
  navItems = DEFAULT_NAV_ITEMS,
  onLogout,
  onNavigate,
  showCloseButton = false,
  onClose,
  closeButtonRef = null,
}) {
  const displayName = user?.name || 'Candidate Preview';
  const displayEmail = user?.email || 'preview@prepforge.local';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-14 items-center justify-between border-b border-border px-5">
        <BrandMark to="/dashboard" />
        {showCloseButton && (
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-secondary hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                isActive
                  ? 'rounded-l-none border-l-2 border-primary bg-primary-soft text-primary'
                  : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
              ].join(' ')
            }
          >
            {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted text-xs font-semibold text-ink"
          >
            {initials || 'PF'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{displayName}</p>
            <p className="truncate text-xs text-ink-muted">{displayEmail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            onLogout?.();
          }}
          className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}

export function AppSidebar({
  user = null,
  navItems = DEFAULT_NAV_ITEMS,
  onLogout,
  mobileOpen = false,
  onCloseMobile,
}) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onCloseMobile);

  useEffect(() => {
    onCloseRef.current = onCloseMobile;
  }, [onCloseMobile]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current?.();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [mobileOpen]);

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-60 lg:flex-col lg:border-r lg:border-border">
        <SidebarContent user={user} navItems={navItems} onLogout={onLogout} />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
              onClick={() => onCloseRef.current?.()}
              className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation drawer"
              initial={shouldReduceMotion ? { x: 0 } : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 h-full w-64 max-w-[80vw] border-r border-border bg-surface shadow-elevated"
            >
              <SidebarContent
                user={user}
                navItems={navItems}
                onLogout={onLogout}
                onNavigate={() => onCloseRef.current?.()}
                showCloseButton
                onClose={() => onCloseRef.current?.()}
                closeButtonRef={closeButtonRef}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
