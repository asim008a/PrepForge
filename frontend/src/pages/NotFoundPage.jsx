import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <Card padding="lg">
        <div className="flex items-start gap-3.5">
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary" aria-hidden="true" />
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
              404 — Route unavailable
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-ink">
              Page not found
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              The address you requested does not match an active PrepForge screen. Return to your
              preparation dashboard or start from the home page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/dashboard" variant="primary" size="md">
                Back to dashboard
              </Button>
              <Button as={Link} to="/" variant="secondary" size="md">
                Go to home page
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
