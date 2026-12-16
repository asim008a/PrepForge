import { Component } from 'react';
import { AlertTriangle, RotateCw } from 'lucide-react';
import { Button } from './Button';

/**
 * Reusable React error boundary preventing blank screens on unexpected render failures.
 * Never surfaces raw stack traces to end users.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const {
      variant = 'light',
      title = 'Something went wrong',
      description = 'An unexpected issue interrupted this view. Try refreshing this section or return to a safe workspace page.',
      homeHref = '/',
      homeLabel = 'Return home',
    } = this.props;

    const isDark = variant === 'dark';

    return (
      <div
        role="alert"
        className={
          isDark
            ? 'mx-auto my-8 max-w-xl rounded-xl border border-booth-border bg-booth-surface p-6 text-booth-ink shadow-subtle'
            : 'mx-auto my-8 max-w-xl rounded-xl border border-danger/30 bg-surface p-6 text-ink shadow-subtle'
        }
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className={
              isDark
                ? 'mt-0.5 h-5 w-5 shrink-0 text-amber-300'
                : 'mt-0.5 h-5 w-5 shrink-0 text-danger'
            }
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-semibold">{title}</h2>
            <p
              className={
                isDark
                  ? 'mt-1.5 text-sm leading-relaxed text-slate-300'
                  : 'mt-1.5 text-sm leading-relaxed text-ink-secondary'
              }
            >
              {description}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={this.handleReset}
                leftIcon={<RotateCw className="h-4 w-4" />}
              >
                Try again
              </Button>
              <Button
                as="a"
                href={homeHref}
                variant={isDark ? 'ghost' : 'secondary'}
                size="md"
                className={
                  isDark
                    ? 'border border-booth-border text-booth-ink hover:bg-booth-bg'
                    : ''
                }
              >
                {homeLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
