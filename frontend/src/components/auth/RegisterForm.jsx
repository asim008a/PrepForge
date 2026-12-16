import { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from '../../utils/validators';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { PasswordField } from './PasswordField';

const INITIAL_ERRORS = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: '',
};

export function RegisterForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const timerRef = useRef(null);
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);
  const termsCheckboxRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFullNameChange = (event) => {
    const nextValue = event.target.value;
    setFullName(nextValue);
    if (errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: validateFullName(nextValue) }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handleEmailChange = (event) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(nextValue) }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handlePasswordChange = (event) => {
    const nextValue = event.target.value;
    setPassword(nextValue);
    setErrors((prev) => ({
      ...prev,
      password: prev.password ? validatePassword(nextValue, { minLength: 8 }) : '',
      confirmPassword: prev.confirmPassword
        ? validateConfirmPassword(nextValue, confirmPassword)
        : '',
    }));
    if (notice?.type === 'demo') setNotice(null);
  };

  const handleConfirmPasswordChange = (event) => {
    const nextValue = event.target.value;
    setConfirmPassword(nextValue);
    if (errors.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(password, nextValue),
      }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handleTermsChange = (event) => {
    const checked = event.target.checked;
    setTermsAccepted(checked);
    if (errors.terms) {
      setErrors((prev) => ({
        ...prev,
        terms: checked ? '' : 'You must accept the terms to continue.',
      }));
    }
    if (notice?.type === 'demo') setNotice(null);
  };

  const handlePolicyPlaceholder = (docLabel) => {
    setNotice({
      type: 'policy',
      title: `${docLabel} placeholder`,
      message: `${docLabel} documentation will be published prior to public release.`,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validatePassword(password, { minLength: 8 }),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
      terms: termsAccepted ? '' : 'You must accept the terms to continue.',
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      setNotice(null);

      if (nextErrors.fullName) nameInputRef.current?.focus();
      else if (nextErrors.email) emailInputRef.current?.focus();
      else if (nextErrors.password) passwordInputRef.current?.focus();
      else if (nextErrors.confirmPassword) confirmPasswordInputRef.current?.focus();
      else if (nextErrors.terms) termsCheckboxRef.current?.focus();
      return;
    }

    setErrors(INITIAL_ERRORS);
    setNotice(null);
    setIsSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setNotice({
        type: 'demo',
        title: 'Registration preview',
        message:
          'Account creation is not connected yet. Authentication will be available in a future release.',
      });
    }, 450);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        ref={nameInputRef}
        id="register-name"
        label="Full name"
        type="text"
        required
        autoComplete="name"
        placeholder="Enter your full name"
        value={fullName}
        onChange={handleFullNameChange}
        error={errors.fullName}
      />

      <Input
        ref={emailInputRef}
        id="register-email"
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
        id="register-password"
        label="Password"
        required
        autoComplete="new-password"
        placeholder="Create a password (min. 8 characters)"
        value={password}
        onChange={handlePasswordChange}
        error={errors.password}
      />

      <PasswordField
        ref={confirmPasswordInputRef}
        id="register-confirm-password"
        label="Confirm password"
        required
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={confirmPassword}
        onChange={handleConfirmPasswordChange}
        error={errors.confirmPassword}
      />

      <div className="space-y-1.5 pt-1">
        <div className="flex items-start gap-2.5">
          <input
            ref={termsCheckboxRef}
            id="register-terms"
            type="checkbox"
            checked={termsAccepted}
            onChange={handleTermsChange}
            aria-invalid={errors.terms ? 'true' : undefined}
            aria-describedby={errors.terms ? 'register-terms-error' : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong text-primary accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          />
          <label
            htmlFor="register-terms"
            className="text-xs leading-relaxed text-ink-secondary select-none"
          >
            I agree to the{' '}
            <button
              type="button"
              onClick={() => handlePolicyPlaceholder('Terms of Service')}
              className="rounded-sm font-medium text-ink underline decoration-border-strong underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Terms of Service
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => handlePolicyPlaceholder('Privacy Policy')}
              className="rounded-sm font-medium text-ink underline decoration-border-strong underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Privacy Policy
            </button>
            .
          </label>
        </div>

        {errors.terms && (
          <p id="register-terms-error" role="alert" className="text-xs font-medium text-danger">
            {errors.terms}
          </p>
        )}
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
        Create account
      </Button>
    </form>
  );
}
