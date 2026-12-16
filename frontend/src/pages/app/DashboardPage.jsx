import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, RotateCw } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getDashboardOverview } from '../../services/dashboardService';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { WelcomeSection } from '../../components/dashboard/WelcomeSection';
import { OverviewMetrics } from '../../components/dashboard/OverviewMetrics';
import { RecentSessions } from '../../components/dashboard/RecentSessions';
import { SkillsToImprove } from '../../components/dashboard/SkillsToImprove';
import { RecommendedActions } from '../../components/dashboard/RecommendedActions';

function DashboardLoadingSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard overview" className="space-y-6">
      <Card padding="lg">
        <div className="h-6 w-72 max-w-full rounded bg-surface-muted" />
        <div className="mt-3 h-4 w-96 max-w-full rounded bg-surface-muted" />
      </Card>
      <Card padding="none">
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="space-y-3 p-5">
              <div className="h-3 w-28 rounded bg-surface-muted" />
              <div className="h-7 w-20 rounded bg-surface-muted" />
            </div>
          ))}
        </div>
      </Card>
      <Card padding="lg">
        <div className="h-40 w-full rounded bg-surface-muted/60" />
      </Card>
    </div>
  );
}

export function DashboardPage() {
  useDocumentTitle('Dashboard');
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [stateMode, setStateMode] = useState(() => searchParams.get('state') || 'default');
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const paramMode = searchParams.get('state') || 'default';
    setStateMode(paramMode);
  }, [searchParams]);

  const loadDashboard = useCallback(async (modeOverride) => {
    const activeMode = modeOverride ?? stateMode;
    setIsLoading(true);
    setErrorMessage('');
    try {
      const response = await getDashboardOverview({
        simulateEmpty: activeMode === 'empty',
        simulateError: activeMode === 'error',
      });
      setData(response);
    } catch (err) {
      setErrorMessage(err?.message || 'Unable to load dashboard data.');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [stateMode]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleRetry = () => {
    if (stateMode === 'error') {
      setSearchParams({});
      setStateMode('default');
      loadDashboard('default');
      return;
    }
    loadDashboard();
  };

  if (isLoading) {
    return <DashboardLoadingSkeleton />;
  }

  if (errorMessage) {
    return (
      <Card
        role="alert"
        padding="lg"
        className="border-danger/30 bg-danger-soft/40"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-ink">
                Could not load dashboard overview
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">{errorMessage}</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={handleRetry}
            leftIcon={<RotateCw className="h-4 w-4" />}
          >
            Try again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {data?.storageWarning && (
        <Card
          role="status"
          padding="md"
          className="border-warning/30 bg-warning-soft/50"
        >
          <div className="flex items-start gap-2.5 text-xs text-ink">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <p className="leading-relaxed text-ink-secondary">{data.storageWarning}</p>
          </div>
        </Card>
      )}

      <WelcomeSection isSampleData={data?.isSampleData} />

      <OverviewMetrics metrics={data?.metrics} />

      <RecentSessions
        sessions={data?.sessions || []}
        onStartNew={() => navigate('/setup')}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SkillsToImprove skills={data?.skillsToImprove || []} />
        </div>
        <div className="lg:col-span-5">
          <RecommendedActions recommendations={data?.recommendations || []} />
        </div>
      </div>
    </div>
  );
}
