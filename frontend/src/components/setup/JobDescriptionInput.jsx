import { Info } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';
import { Textarea } from '../ui/Textarea';
import { FileUploadField } from '../ui/FileUploadField';

export function JobDescriptionInput({
  mode = 'file',
  onModeChange,
  file = null,
  onFileSelect,
  onFileRemove,
  text = '',
  onTextChange,
  error = '',
  onValidationError,
  embedded = false,
}) {
  const hasInactiveText = mode === 'file' && Boolean(text.trim());
  const hasInactiveFile = mode === 'text' && Boolean(file);

  const tabItems = [
    {
      id: 'file',
      label: 'Upload file',
      badge: file ? 'Attached' : undefined,
      content: (
        <div className="space-y-3 pt-1">
          {hasInactiveText && (
            <div className="flex items-start gap-2 rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-ink-secondary">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Upload mode is active. Your pasted text in the other tab is preserved, but only the
                uploaded file will be used while this tab is selected.
              </span>
            </div>
          )}
          <FileUploadField
            id="setup-jd-upload"
            label="Job description document (PDF or DOCX)"
            file={file}
            onFileSelect={onFileSelect}
            onFileRemove={onFileRemove}
            error={error}
            onValidationError={onValidationError}
            hint="Optional · Accepted formats: PDF, DOCX · Maximum size: 5 MB"
          />
        </div>
      ),
    },
    {
      id: 'text',
      label: 'Paste text',
      badge: text.trim() ? 'Entered' : undefined,
      content: (
        <div className="space-y-3 pt-1">
          {hasInactiveFile && (
            <div className="flex items-start gap-2 rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-ink-secondary">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Paste mode is active. Your uploaded file ({file.name}) is preserved in the other
                tab, but only pasted text will be used while this tab is selected.
              </span>
            </div>
          )}
          <Textarea
            id="setup-jd-text"
            label="Job description text"
            rows={5}
            showCount
            maxLength={4000}
            value={text}
            onChange={(e) => onTextChange?.(e.target.value)}
            placeholder="Paste key responsibilities, required skills, and role expectations..."
            hint="Optional · Helps tailor technical and behavioral expectations."
          />
        </div>
      ),
    },
  ];

  const tabsBlock = (
    <Tabs
      ariaLabel="Job description input method"
      activeId={mode}
      onChange={onModeChange}
      items={tabItems}
    />
  );

  if (embedded) {
    return (
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-ink">Job description</p>
          <p className="mt-0.5 text-xs text-ink-secondary">
            Upload a PDF/DOCX posting or paste text to align prompts with role requirements.
          </p>
        </div>
        {tabsBlock}
      </div>
    );
  }

  return (
    <Card padding="md">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-ink">Job description</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Optionally upload a posting or paste the description text to align prompts with role
            requirements.
          </p>
        </div>
        <Badge tone="neutral" size="sm">
          Optional
        </Badge>
      </div>

      {tabsBlock}
    </Card>
  );
}
