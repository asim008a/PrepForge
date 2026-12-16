import { CheckCircle2, Circle } from 'lucide-react';
import { formatFileSize } from '../../utils/formatters';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

function SummaryRow({ label, statusText, isReady, isRequired = false }) {
  return (
    <li className="flex items-start justify-between gap-3 px-5 py-3.5 text-sm">
      <div className="flex items-start gap-2.5 min-w-0">
        {isReady ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
        ) : (
          <Circle
            className={[
              'mt-0.5 h-4 w-4 shrink-0',
              isRequired ? 'text-warning' : 'text-ink-muted',
            ].join(' ')}
            aria-hidden="true"
          />
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-ink">{label}</span>
            <Badge tone={isRequired ? 'cobalt' : 'neutral'} size="sm">
              {isRequired ? 'Required' : 'Optional'}
            </Badge>
          </div>
          <p className="mt-0.5 truncate text-xs text-ink-secondary" title={statusText}>
            {statusText}
          </p>
        </div>
      </div>
    </li>
  );
}

export function SetupSummary({
  resumeFile,
  resolvedTargetRole,
  roundTypes = [],
  customRoundName = '',
  difficulty = 'medium',
  additionalInstructions = '',
  jobDescriptionMode,
  jobDescriptionFile,
  jobDescriptionText,
  companyName,
  githubUrl,
  canContinue,
  isSubmitting,
  submitError = '',
  onSubmit,
}) {
  const hasResume = Boolean(resumeFile);
  const hasRole = Boolean(resolvedTargetRole && resolvedTargetRole.trim().length >= 2);
  const trimmedCustomRound = (customRoundName || '').trim();
  const formattedRounds = Array.isArray(roundTypes)
    ? roundTypes.map((r) => (r === 'Custom' ? trimmedCustomRound || 'Custom' : r))
    : [];
  const hasRounds =
    Array.isArray(roundTypes) &&
    roundTypes.length > 0 &&
    (!roundTypes.includes('Custom') || trimmedCustomRound.length >= 2);
  const formattedDifficulty =
    typeof difficulty === 'string' && difficulty
      ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
      : 'Medium';
  const trimmedInstructions = (additionalInstructions || '').trim();

  let jdStatus = 'Not provided';
  let hasJd = false;
  if (jobDescriptionMode === 'file' && jobDescriptionFile) {
    jdStatus = `${jobDescriptionFile.name} (${formatFileSize(jobDescriptionFile.size)})`;
    hasJd = true;
  } else if (jobDescriptionMode === 'text' && jobDescriptionText.trim()) {
    jdStatus = `Pasted text (${jobDescriptionText.trim().length} chars)`;
    hasJd = true;
  }

  const trimmedCompany = (companyName || '').trim();
  const trimmedGithub = (githubUrl || '').trim();

  return (
    <Card
      padding="none"
      className="lg:sticky lg:top-20"
      header={
        <div>
          <h2 className="text-base font-semibold text-ink">Preparation summary</h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Review required and optional session context before entering the room.
          </p>
        </div>
      }
      footer={
        <div className="space-y-3">
          {submitError && (
            <p role="alert" className="text-xs font-medium text-danger">
              {submitError}
            </p>
          )}
          <Button
            type="button"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            disabled={!canContinue}
            onClick={onSubmit}
            className="w-full"
          >
            Continue to interview
          </Button>
          <p className="text-center text-xs text-ink-muted">
            Resume, target role, interview round, and difficulty are required. Optional inputs never
            block continuation.
          </p>
        </div>
      }
    >
      <ul className="divide-y divide-border">
        <SummaryRow
          label="Resume"
          isRequired
          isReady={hasResume}
          statusText={
            hasResume
              ? `${resumeFile.name} (${formatFileSize(resumeFile.size)})`
              : 'Upload a PDF or DOCX resume'
          }
        />
        <SummaryRow
          label="Target role"
          isRequired
          isReady={hasRole}
          statusText={hasRole ? resolvedTargetRole.trim() : 'Select or enter a target role'}
        />
        <SummaryRow
          label="Interview rounds"
          isRequired
          isReady={hasRounds}
          statusText={
            formattedRounds.length > 0
              ? formattedRounds.join(' + ')
              : 'Select at least one interview round'
          }
        />
        <SummaryRow
          label="Difficulty"
          isRequired
          isReady={Boolean(difficulty)}
          statusText={formattedDifficulty}
        />
        <SummaryRow
          label="Job description"
          isReady={hasJd}
          statusText={jdStatus}
        />
        <SummaryRow
          label="Target company"
          isReady={Boolean(trimmedCompany)}
          statusText={trimmedCompany || 'Not specified'}
        />
        <SummaryRow
          label="GitHub repository"
          isReady={Boolean(trimmedGithub)}
          statusText={trimmedGithub || 'Not linked'}
        />
        <SummaryRow
          label="Focus instructions"
          isReady={Boolean(trimmedInstructions)}
          statusText={
            trimmedInstructions
              ? `Added (${trimmedInstructions.length} / 300 chars)`
              : 'None provided'
          }
        />
      </ul>
    </Card>
  );
}
