import { useState, useEffect, useId } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Button } from '../ui/Button';

const PUBLIC_NAV_ITEMS = [
  { to: '/#workflow', label: 'How it works' },
  { to: '/#tracks', label: 'Role tracks' },
];

export function PublicHeader({ isAuthenticated = false, onOpenMenu }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavId = useId();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleToggle = () => {
    setMobileMenuOpen((prev) => !prev);
    onOpenMenu?.();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <BrandMark to="/" />

          <nav aria-label="Public navigation" className="hidden md:flex items-center gap-6">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-sm text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
            {isAuthenticated && (
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  [
                    'rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                    isActive ? 'text-primary' : 'text-ink-secondary hover:text-ink',
                  ].join(' ')
                }
              >
                Dashboard
              </NavLink>
            )}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Button as={Link} to="/dashboard" variant="primary" size="md">
              Open workspace
            </Button>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost" size="md">
                Sign in
              </Button>
              <Button as={Link} to="/register" variant="primary" size="md">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileNavId}
          onClick={handleToggle}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary hover:bg-surface-muted hover:text-ink md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div id={mobileNavId} className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <nav aria-label="Mobile public navigation" className="flex flex-col gap-2">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item.label}
              </Link>
            ))}
            {isAuthenticated && (
              <NavLink
                to="/dashboard"
                onClick={closeMenu}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    isActive
                      ? 'bg-primary-soft text-primary'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
                  ].join(' ')
                }
              >
                Dashboard
              </NavLink>
            )}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              {isAuthenticated ? (
                <Button as={Link} to="/dashboard" onClick={closeMenu} variant="primary" size="md" className="w-full">
                  Open workspace
                </Button>
              ) : (
                <>
                  <Button as={Link} to="/login" onClick={closeMenu} variant="secondary" size="md" className="w-full">
                    Sign in
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu} variant="primary" size="md" className="w-full">
                    Get started
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
