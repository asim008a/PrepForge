import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { FileUploadField } from '../ui/FileUploadField';

export function ResumeUpload({
  file,
  error = '',
  onFileSelect,
  onFileRemove,
  onValidationError,
}) {
  return (
    <Card padding="md">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-ink">Your resume</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Upload your latest resume so we can understand your experience, skills, and projects.
          </p>
        </div>
        <Badge tone="cobalt" size="sm">
          Required
        </Badge>
      </div>

      <FileUploadField
        id="setup-resume-upload"
        label="Resume file (PDF or DOCX)"
        required
        file={file}
        onFileSelect={onFileSelect}
        onFileRemove={onFileRemove}
        error={error}
        onValidationError={onValidationError}
        hint="Accepted formats: PDF, DOCX · Maximum size: 5 MB"
      />
    </Card>
  );
}
