import { Menu } from 'lucide-react';

export function AppTopBar({
  pageTitle = '',
  onOpenSidebar,
  sidebarOpen = false,
  action = null,
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={sidebarOpen}
          onClick={onOpenSidebar}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary hover:bg-surface-muted hover:text-ink lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>
        {pageTitle && (
          <h1 className="truncate text-base font-semibold tracking-tight text-ink sm:text-lg">
            {pageTitle}
          </h1>
        )}
      </div>

      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </header>
  );
}
