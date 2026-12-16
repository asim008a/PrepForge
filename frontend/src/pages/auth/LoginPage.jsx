import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/ui/Card';
import { LoginForm } from '../../components/auth/LoginForm';

export function LoginPage() {
  useDocumentTitle('Sign in');

  return (
    <Card padding="lg">
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Welcome back</h2>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Continue building your interview readiness.
        </p>
      </div>

      <LoginForm />

      <p className="mt-6 border-t border-border pt-5 text-center text-sm text-ink-secondary">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="rounded-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Create an account
        </Link>
      </p>
    </Card>
  );
}
