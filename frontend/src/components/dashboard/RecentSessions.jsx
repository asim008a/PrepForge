import { Link } from 'react-router-dom';
import { FolderOpen, ArrowRight } from 'lucide-react';
import { formatShortDate, getReadinessBand } from '../../utils/formatters';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';

const STATUS_META = {
  completed: { label: 'Completed' },
  paused: { label: 'Paused', tone: 'amber' },
  'in-progress': { label: 'In progress', tone: 'cobalt' },
};

export function RecentSessions({ sessions = [], onStartNew }) {
  return (
    <section aria-labelledby="recent-sessions-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id="recent-sessions-heading" className="text-base font-semibold text-ink">
            Recent interview sessions
          </h3>
          <p className="text-xs text-ink-secondary">
            Sample completed sessions and evaluation reports.
          </p>
        </div>
      </div>

      {sessions.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="No interview sessions yet"
          description="Configure your resume and target role to begin your first structured mock interview."
          actionLabel="Start new interview"
          onAction={onStartNew}
        />
      ) : (
        <Card padding="none" className="overflow-hidden">
          {/* Desktop & tablet table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-canvas/60 text-xs font-medium text-ink-secondary">
                  <th scope="col" className="px-5 py-3">
                    Target role
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Company
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Interview date
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Readiness score
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    Results
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sessions.map((session) => {
                  const band = getReadinessBand(session.overallScore);
                  const isCompleted = session.status === 'completed';
                  const statusMeta = STATUS_META[session.status] || STATUS_META['in-progress'];
                  const badgeTone = isCompleted ? band.tone : statusMeta.tone;
                  const hasScore =
                    isCompleted &&
                    session.overallScore !== null &&
                    session.overallScore !== undefined;

                  return (
                    <tr
                      key={session.id}
                      className="transition-colors hover:bg-canvas/50"
                    >
                      <td className="px-5 py-3.5 font-medium text-ink">{session.targetRole}</td>
                      <td className="px-5 py-3.5 text-ink-secondary">
                        {session.companyName || 'General track'}
                      </td>
                      <td className="px-5 py-3.5 text-ink-secondary whitespace-nowrap">
                        {formatShortDate(session.date)}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-medium text-ink tabular-nums">
                        {hasScore ? `${session.overallScore} / 100` : 'Pending'}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={badgeTone}>{statusMeta.label}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          as={Link}
                          to={isCompleted ? `/results/${session.id}` : `/interview/${session.id}`}
                          variant="secondary"
                          size="sm"
                          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                        >
                          {isCompleted ? 'View results' : 'Resume'}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked list */}
          <ul className="divide-y divide-border md:hidden">
            {sessions.map((session) => {
              const band = getReadinessBand(session.overallScore);
              const isCompleted = session.status === 'completed';
              const statusMeta = STATUS_META[session.status] || STATUS_META['in-progress'];
              const badgeTone = isCompleted ? band.tone : statusMeta.tone;
              const hasScore =
                isCompleted &&
                session.overallScore !== null &&
                session.overallScore !== undefined;

              return (
                <li key={session.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">{session.targetRole}</p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {session.companyName || 'General track'} · {formatShortDate(session.date)}
                      </p>
                    </div>
                    <Badge tone={badgeTone}>{statusMeta.label}</Badge>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                      {hasScore ? `${session.overallScore} / 100` : 'Pending'}
                    </span>
                    <Button
                      as={Link}
                      to={isCompleted ? `/results/${session.id}` : `/interview/${session.id}`}
                      variant="secondary"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      {isCompleted ? 'View results' : 'Resume'}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
    </section>
  );
}
