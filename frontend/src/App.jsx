import { Link, Route, Routes } from 'react-router-dom';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { PublicLayout } from './layouts/PublicLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { AppLayout } from './layouts/AppLayout';
import { InterviewLayout } from './layouts/InterviewLayout';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Phase2UiShowcase } from './dev/Phase2UiShowcase';

const ROUTE_LINKS = [
  { path: '/', label: 'Landing' },
  { path: '/login', label: 'Login' },
  { path: '/register', label: 'Register' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/setup', label: 'Interview Setup' },
  { path: '/interview/sess-104', label: 'Interview Room' },
  { path: '/results/sess-104', label: 'Interview Results' },
  { path: '/ui-preview', label: 'UI Showcase' },
];

function PlaceholderContent({ title, routePath, layoutName, description }) {
  useDocumentTitle(title);

  return (
    <div className="mx-auto max-w-3xl py-4">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <Badge tone="cobalt">{layoutName}</Badge>
          <span className="rounded-full bg-surface-muted px-3 py-1 font-mono text-xs text-ink-secondary">
            {routePath}
          </span>
        </div>

        <div className="mt-5 max-w-prose">
          <h2 className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
          <p className="mt-2 text-sm text-ink-secondary">{description}</p>
        </div>

        <nav aria-label="Placeholder route index" className="mt-6 border-t border-border pt-5">
          <p className="text-xs font-medium text-ink-muted">Configured routes</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ROUTE_LINKS.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="inline-flex items-center rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Card>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route
          path="/"
          element={
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
              <PlaceholderContent
                title="Landing Page"
                routePath="/"
                layoutName="PublicLayout"
                description="Phase 2 layout placeholder. Public landing content will be implemented in Phase 3."
              />
            </div>
          }
        />
        <Route path="/ui-preview" element={<Phase2UiShowcase />} />
      </Route>

      <Route
        path="/login"
        element={
          <AuthLayout
            heading="Return to your practice studio"
            subheading="Pick up saved sessions, review past scorecards, and configure your next loop."
          >
            <PlaceholderContent
              title="Login"
              routePath="/login"
              layoutName="AuthLayout"
              description="Phase 2 layout placeholder. Sign-in form will be implemented in Phase 3."
            />
          </AuthLayout>
        }
      />

      <Route
        path="/register"
        element={
          <AuthLayout
            heading="Build interview readiness systematically"
            subheading="Configure role-specific sessions with your resume, target role, and optional project context."
          >
            <PlaceholderContent
              title="Registration"
              routePath="/register"
              layoutName="AuthLayout"
              description="Phase 2 layout placeholder. Registration form will be implemented in Phase 3."
            />
          </AuthLayout>
        }
      />

      <Route
        path="/dashboard"
        element={
          <AppLayout title="Dashboard">
            <PlaceholderContent
              title="Dashboard"
              routePath="/dashboard"
              layoutName="AppLayout"
              description="Phase 2 layout placeholder. Readiness charts and session history will be implemented in Phase 4."
            />
          </AppLayout>
        }
      />

      <Route
        path="/setup"
        element={
          <AppLayout title="Interview Setup">
            <PlaceholderContent
              title="Interview Setup"
              routePath="/setup"
              layoutName="AppLayout"
              description="Phase 2 layout placeholder. Resume, target role, and optional context inputs will be implemented in Phase 4."
            />
          </AppLayout>
        }
      />

      <Route
        path="/results/:sessionId"
        element={
          <AppLayout title="Interview Results">
            <PlaceholderContent
              title="Interview Results"
              routePath="/results/:sessionId"
              layoutName="AppLayout"
              description="Phase 2 layout placeholder. Candidate evaluation dossier will be implemented in Phase 5."
            />
          </AppLayout>
        }
      />

      <Route
        path="/interview/:sessionId"
        element={
          <InterviewLayout
            topBarProps={{
              sessionTitle: 'Practice session preview',
              currentStep: 1,
              totalSteps: 5,
              formattedTime: '30:00',
            }}
          >
            <PlaceholderContent
              title="Interview Room"
              routePath="/interview/:sessionId"
              layoutName="InterviewLayout"
              description="Phase 2 layout placeholder. Distraction-free acoustic stage will be implemented in Phase 5."
            />
          </InterviewLayout>
        }
      />

      <Route
        path="*"
        element={
          <PublicLayout>
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
              <PlaceholderContent
                title="Page Not Found"
                routePath="*"
                layoutName="PublicLayout"
                description="The requested route does not match a PrepForge view."
              />
            </div>
          </PublicLayout>
        }
      />
    </Routes>
  );
}
