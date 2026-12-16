import { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Clock, FolderOpen, RotateCw } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getInterviewResults } from '../../services/interviewService';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ResultsHeader } from '../../components/results/ResultsHeader';
import { ReadinessScore } from '../../components/results/ReadinessScore';
import { PerformanceBreakdown } from '../../components/results/PerformanceBreakdown';
import { StrengthsSection } from '../../components/results/StrengthsSection';
import { ImprovementAreas } from '../../components/results/ImprovementAreas';
import { QuestionReview } from '../../components/results/QuestionReview';
import { NextSteps } from '../../components/results/NextSteps';

function ResultsLoadingSkeleton() {
  return (
    <div role="status" aria-label="Loading interview results" className="space-y-6">
      <Card padding="lg">
        <div className="h-7 w-64 max-w-full rounded bg-surface-muted" />
        <div className="mt-3 h-4 w-96 max-w-full rounded bg-surface-muted" />
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card padding="lg">
          <div className="h-36 rounded bg-surface-muted/70" />
        </Card>
        <Card padding="lg">
          <div className="h-36 rounded bg-surface-muted/70" />
        </Card>
      </div>
    </div>
  );
}

export function InterviewResultsPage() {
  const { sessionId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const simulateError = searchParams.get('state') === 'error';

  const [status, setStatus] = useState('loading');
  const [session, setSession] = useState(null);
  const [report, setReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [storageWarning, setStorageWarning] = useState('');

  useDocumentTitle(
    report?.metadata?.targetRole
      ? `Results: ${report.metadata.targetRole}`
      : 'Interview Results'
  );

  const loadResults = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const response = await getInterviewResults(sessionId, { simulateError });
      setStatus(response.status);
      setSession(response.session);
      setReport(response.report);
      setStorageWarning(response.storageWarning || '');
    } catch (err) {
      setStatus('error');
      setErrorMessage(err?.message || 'Unable to load interview results.');
    }
  }, [sessionId, simulateError]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  const handleRetry = () => {
    if (simulateError) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('state');
      setSearchParams(nextParams);
      return;
    }
    loadResults();
  };

  if (status === 'loading') {
    return <ResultsLoadingSkeleton />;
  }

  if (status === 'error') {
    return (
      <Card role="alert" padding="lg" className="border-danger/30 bg-danger-soft/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-ink">Unable to load assessment</h2>
              <p className="mt-1 text-sm text-ink-secondary">{errorMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="md"
              onClick={handleRetry}
              leftIcon={<RotateCw className="h-4 w-4" />}
            >
              Try again
            </Button>
            <Button as={Link} to="/dashboard" variant="ghost" size="md">
              Back to dashboard
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (status === 'not-found') {
    return (
      <Card padding="lg" className="mx-auto max-w-xl">
        <div className="flex items-start gap-3">
          <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold text-ink">Interview results not found</h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              No saved interview session matches <span className="font-mono">{sessionId}</span>.
              Return to your dashboard or start a new mock interview.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button as={Link} to="/dashboard" variant="secondary" size="md">
                Back to dashboard
              </Button>
              <Button as={Link} to="/setup" variant="primary" size="md">
                Start another interview
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (status === 'incomplete' && session) {
    return (
      <Card padding="lg" className="mx-auto max-w-xl">
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold text-ink">Interview not yet completed</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              Results are available only after the interview is completed. Return to the interview
              room for <span className="font-medium text-ink">{session.targetRole}</span> to finish
              your session.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button as={Link} to={`/interview/${session.id}`} variant="primary" size="md">
                Resume interview
              </Button>
              <Button as={Link} to="/dashboard" variant="secondary" size="md">
                Back to dashboard
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (!report) return null;

  return (
    <div className="space-y-8">
      {storageWarning && (
        <Card role="status" padding="md" className="border-warning/30 bg-warning-soft/50">
          <div className="flex items-start gap-2.5 text-xs text-ink">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <p className="leading-relaxed text-ink-secondary">{storageWarning}</p>
          </div>
        </Card>
      )}

      <ResultsHeader
        metadata={report.metadata}
        isIllustrative={report.isIllustrative}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ReadinessScore readiness={report.readiness} />
        </div>
        <div className="lg:col-span-6">
          <PerformanceBreakdown breakdown={report.breakdown} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <StrengthsSection strengths={report.strengths} />
        </div>
        <div className="lg:col-span-6">
          <ImprovementAreas areas={report.improvementAreas} />
        </div>
      </div>

      <QuestionReview questionReviews={report.questionReviews} />

      <NextSteps steps={report.nextSteps} />
    </div>
  );
}
