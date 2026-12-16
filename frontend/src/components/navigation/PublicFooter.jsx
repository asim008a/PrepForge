import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <BrandMark to="/" showTagline />
            <p className="max-w-md text-xs text-ink-muted">
              Structured interview preparation studio for technical, behavioral, and role-specific
              practice.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <Link
              to="/login"
              className="rounded-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="rounded-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Create account
            </Link>
            <Link
              to="/dashboard"
              className="rounded-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Workspace
            </Link>
            <Link
              to="/setup"
              className="rounded-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Configure session
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-xs text-ink-muted">
          © {currentYear} PrepForge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
