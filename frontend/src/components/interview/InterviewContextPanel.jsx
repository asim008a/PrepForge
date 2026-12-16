import { Briefcase, Building2, FileText, Info } from 'lucide-react';
import { Badge } from '../ui/Badge';

const STATUS_BADGE = {
  'in-progress': { label: 'In progress', tone: 'cobalt' },
  paused: { label: 'Paused', tone: 'amber' },
  completed: { label: 'Completed', tone: 'emerald' },
};

export function InterviewContextPanel({ session, isPaused = false }) {
  const statusKey = isPaused ? 'paused' : session?.status || 'in-progress';
  const statusMeta = STATUS_BADGE[statusKey] || STATUS_BADGE['in-progress'];
  const resumeName = session?.materialsUsed?.resumeFileName || 'Not attached';

  return (
    <aside
      aria-label="Interview session context"
      className="rounded-xl border border-booth-border bg-booth-surface p-5 text-booth-ink"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-booth-border pb-3.5">
        <h2 className="text-sm font-semibold text-booth-ink">Session context</h2>
        <Badge tone={statusMeta.tone} size="sm">
          {statusMeta.label}
        </Badge>
      </div>

      <dl className="mt-4 space-y-3 text-xs">
        <div className="flex items-start justify-between gap-3">
          <dt className="flex items-center gap-1.5 text-slate-400">
            <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Target role</span>
          </dt>
          <dd className="text-right font-medium text-booth-ink">{session?.targetRole || '—'}</dd>
        </div>

        {session?.companyName && (
          <div className="flex items-start justify-between gap-3">
            <dt className="flex items-center gap-1.5 text-slate-400">
              <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Company</span>
            </dt>
            <dd className="text-right font-medium text-booth-ink">{session.companyName}</dd>
          </div>
        )}

        <div className="flex items-start justify-between gap-3">
          <dt className="text-slate-400">Interview type</dt>
          <dd className="text-right font-medium text-booth-ink">
            {session?.interviewType || 'Technical mock interview'}
          </dd>
        </div>

        <div className="border-t border-booth-border pt-3">
          <dt className="flex items-center gap-1.5 text-slate-400">
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Candidate resume</span>
          </dt>
          <dd className="mt-1 truncate font-mono text-xs text-slate-200" title={resumeName}>
            {resumeName}
          </dd>
          <p className="mt-2 flex items-start gap-1.5 rounded-md border border-booth-border bg-booth-bg px-2.5 py-2 text-[11px] leading-relaxed text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
            <span>
              Resume analysis pending backend integration. Using structured Phase 5A mock
              questions.
            </span>
          </p>
        </div>
      </dl>
    </aside>
  );
}
