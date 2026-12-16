import { FileText, RefreshCw, X } from 'lucide-react';
import { formatFileSize, getDocumentTypeBadge } from '../../utils/formatters';
import { Badge } from './Badge';
import { Button } from './Button';

export function DocumentCard({
  file,
  onRemove,
  onReplace,
  error = '',
  disabled = false,
  className = '',
}) {
  if (!file) return null;

  const typeLabel = getDocumentTypeBadge(file);
  const formattedSize = formatFileSize(file.size);

  return (
    <div
      className={[
        'rounded-lg border bg-surface px-3.5 py-3 transition-colors',
        error ? 'border-danger bg-danger-soft/30' : 'border-border',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-canvas text-ink-secondary">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p
              title={file.name}
              className="truncate text-sm font-medium text-ink"
            >
              {file.name}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Badge tone={typeLabel === 'PDF' ? 'cobalt' : 'neutral'} size="sm">
                {typeLabel}
              </Badge>
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {formattedSize}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onReplace && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={onReplace}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Replace
            </Button>
          )}
          {onRemove && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={onRemove}
              aria-label={`Remove ${file.name}`}
              className="h-8 w-8 px-0 text-ink-secondary hover:bg-danger-soft hover:text-danger"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
