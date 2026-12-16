import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Card } from '../../components/ui/Card';
import { RegisterForm } from '../../components/auth/RegisterForm';

export function RegisterPage() {
  useDocumentTitle('Create account');

  return (
    <Card padding="lg">
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Create your account</h2>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Start building a preparation experience around your career goals.
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 border-t border-border pt-5 text-center text-sm text-ink-secondary">
        Already have an account?{' '}
        <Link
          to="/login"
          className="rounded-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
