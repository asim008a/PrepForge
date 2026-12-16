import { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { validateEmail, validatePassword } from '../../utils/validators';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { PasswordField } from './PasswordField';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const timerRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleEmailChange = (event) => {
    const nextEmail = event.target.value;
    setEmail(nextEmail);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(nextEmail) }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handlePasswordChange = (event) => {
    const nextPassword = event.target.value;
    setPassword(nextPassword);
    if (errors.password) {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(nextPassword, { minLength: 8 }),
      }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handleForgotPassword = () => {
    setNotice({
      type: 'recovery',
      title: 'Password recovery unavailable in preview',
      message:
        'Password recovery will be available once backend authentication is connected.',
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password, { minLength: 8 });

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      setNotice(null);
      if (emailError) {
        emailInputRef.current?.focus();
      } else {
        passwordInputRef.current?.focus();
      }
      return;
    }

    setErrors({ email: '', password: '' });
    setNotice(null);
    setIsSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setNotice({
        type: 'demo',
        title: 'Authentication not connected yet',
        message:
          'Frontend validation succeeded. Account sign-in will be enabled when the PrepForge backend authentication service is connected.',
      });
    }, 450);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Input
        ref={emailInputRef}
        id="login-email"
        label="Email address"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={handleEmailChange}
        error={errors.email}
      />

      <PasswordField
        ref={passwordInputRef}
        id="login-password"
        label="Password"
        required
        autoComplete="current-password"
        placeholder="Enter your password"
        value={password}
        onChange={handlePasswordChange}
        error={errors.password}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label
          htmlFor="login-remember"
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-secondary select-none"
        >
          <input
            id="login-remember"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-border-strong text-primary accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          />
          <span>Remember me</span>
        </label>

        <button
          type="button"
          onClick={handleForgotPassword}
          className="rounded-sm text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Forgot password?
        </button>
      </div>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-primary/25 bg-primary-soft px-3.5 py-3 text-xs text-ink"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-semibold text-ink">{notice.title}</p>
            <p className="mt-0.5 leading-relaxed text-ink-secondary">{notice.message}</p>
          </div>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={isSubmitting}
        className="w-full"
      >
        Sign in
      </Button>
    </form>
  );
}
