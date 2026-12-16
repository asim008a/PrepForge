import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { PublicLayout } from './layouts/PublicLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { AppLayout } from './layouts/AppLayout';
import { InterviewLayout } from './layouts/InterviewLayout';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { DashboardPage } from './pages/app/DashboardPage';
import { InterviewSetupPage } from './pages/app/InterviewSetupPage';
import { InterviewRoomPage } from './pages/app/InterviewRoomPage';
import { InterviewResultsPage } from './pages/app/InterviewResultsPage';
import { Phase2UiShowcase } from './dev/Phase2UiShowcase';

function RouteErrorBoundary({ children, ...props }) {
  const location = useLocation();
  return (
    <ErrorBoundary key={location.pathname} {...props}>
      {children}
    </ErrorBoundary>
  );
}

function LayoutDemoBackLink({ dark = false }) {
  return (
    <div className="mt-4">
      <Button
        as={Link}
        to="/ui-preview"
        variant={dark ? 'ghost' : 'secondary'}
        size="sm"
        className={dark ? 'border border-booth-border text-booth-ink hover:bg-booth-surface' : ''}
      >
        Back to Phase 2 showcase
      </Button>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/ui-preview" element={<Phase2UiShowcase />} />
        <Route
          path="/layout-preview/public"
          element={
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
              <Card padding="lg">
                <Badge tone="cobalt">PublicLayout Demo</Badge>
                <h1 className="mt-3 text-xl font-semibold text-ink">
                  PublicLayout shell demonstration
                </h1>
                <p className="mt-2 max-w-prose text-sm text-ink-secondary">
                  Demonstrates sticky PublicHeader, expanding main content region, and bottom-anchored
                  PublicFooter even when page content is short.
                </p>
                <LayoutDemoBackLink />
              </Card>
            </div>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Auth routes */}
      <Route
        path="/login"
        element={
          <AuthLayout
            heading="Welcome back"
            subheading="Continue building your interview readiness."
          >
            <LoginPage />
          </AuthLayout>
        }
      />

      <Route
        path="/register"
        element={
          <AuthLayout
            heading="Create your account"
            subheading="Start building a preparation experience around your career goals."
          >
            <RegisterPage />
          </AuthLayout>
        }
      />

      <Route
        path="/layout-preview/auth"
        element={
          <AuthLayout
            heading="AuthLayout shell demonstration"
            subheading="Two-column desktop composition collapsing to a clean single-column mobile form frame."
          >
            <Card padding="lg">
              <Badge tone="cobalt">AuthLayout Demo</Badge>
              <h2 className="mt-3 text-lg font-semibold text-ink">Sample form container</h2>
              <div className="mt-4 space-y-4">
                <Input label="Email address" placeholder="candidate@prepforge.demo" />
                <Button variant="primary" className="w-full">
                  Sample primary action
                </Button>
              </div>
              <LayoutDemoBackLink />
            </Card>
          </AuthLayout>
        }
      />

      {/* Authenticated workspace routes */}
      <Route element={<AppLayout />}>
        <Route
          path="/dashboard"
          element={
            <RouteErrorBoundary homeHref="/" homeLabel="Go to home page">
              <DashboardPage />
            </RouteErrorBoundary>
          }
        />
        <Route
          path="/setup"
          element={
            <RouteErrorBoundary homeHref="/dashboard" homeLabel="Back to dashboard">
              <InterviewSetupPage />
            </RouteErrorBoundary>
          }
        />
        <Route
          path="/results/:sessionId"
          element={
            <RouteErrorBoundary homeHref="/dashboard" homeLabel="Back to dashboard">
              <InterviewResultsPage />
            </RouteErrorBoundary>
          }
        />
      </Route>

      <Route
        path="/layout-preview/app"
        element={
          <AppLayout
            title="AppLayout Demo"
            headerAction={
              <Button as={Link} to="/ui-preview" variant="secondary" size="sm">
                Back to showcase
              </Button>
            }
          >
            <Card padding="lg">
              <Badge tone="cobalt">AppLayout Demo</Badge>
              <h2 className="mt-3 text-lg font-semibold text-ink">
                Authenticated workspace shell demonstration
              </h2>
              <p className="mt-2 max-w-prose text-sm text-ink-secondary">
                Includes persistent desktop AppSidebar, responsive mobile drawer, contextual
                AppTopBar title, and optional header action slot.
              </p>
              <LayoutDemoBackLink />
            </Card>
          </AppLayout>
        }
      />

      {/* Distraction-free interview room routes */}
      <Route
        path="/interview/:sessionId"
        element={
          <RouteErrorBoundary
            variant="dark"
            homeHref="/dashboard"
            homeLabel="Back to dashboard"
          >
            <InterviewRoomPage />
          </RouteErrorBoundary>
        }
      />

      <Route
        path="/layout-preview/interview"
        element={
          <InterviewLayout
            topBarProps={{
              sessionTitle: 'Senior Frontend Engineer — Dark Booth Demo',
              currentStep: 2,
              totalSteps: 5,
              formattedTime: '22:45',
            }}
          >
            <Card variant="booth" padding="lg" className="mx-auto w-full max-w-3xl">
              <Badge tone="emerald">InterviewLayout Demo</Badge>
              <h1 className="mt-3 text-xl font-semibold text-booth-ink">
                Distraction-free dark acoustic booth environment
              </h1>
              <p className="mt-2 max-w-prose text-sm text-slate-300">
                Full-viewport #141923 surface with InterviewTopBar and no main application sidebar.
              </p>
              <LayoutDemoBackLink dark />
            </Card>
          </InterviewLayout>
        }
      />
    </Routes>
  );
}
