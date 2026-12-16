import { Calendar, Clock, CheckSquare, Building2, Briefcase } from 'lucide-react';
import { formatShortDate, formatTimer } from '../../utils/formatters';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function ResultsHeader({ metadata, isIllustrative = true }) {
  return (
    <Card padding="lg">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
            Interview assessment
          </h2>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Review your responses and identify where to focus your preparation.
          </p>
        </div>
        {isIllustrative && (
          <Badge tone="cobalt" size="md">
            Illustrative evaluation
          </Badge>
        )}
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 text-xs sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <dt className="flex items-center gap-1.5 text-ink-muted">
            <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Target role</span>
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">{metadata.targetRole}</dd>
        </div>

        {metadata.companyName && (
          <div>
            <dt className="flex items-center gap-1.5 text-ink-muted">
              <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Company</span>
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{metadata.companyName}</dd>
          </div>
        )}

        <div>
          <dt className="flex items-center gap-1.5 text-ink-muted">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Interview date</span>
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {formatShortDate(metadata.interviewDate)}
          </dd>
        </div>

        <div>
          <dt className="flex items-center gap-1.5 text-ink-muted">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Session duration</span>
          </dt>
          <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
            {formatTimer(metadata.elapsedSeconds)}
          </dd>
        </div>

        <div>
          <dt className="flex items-center gap-1.5 text-ink-muted">
            <CheckSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Questions answered</span>
          </dt>
          <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
            {metadata.answeredCount} of {metadata.totalQuestions}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
