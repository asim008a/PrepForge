import { useId, useRef, useState } from 'react';
import { AlertCircle, Upload } from 'lucide-react';
import { validateDocumentFile } from '../../utils/validators';
import { DocumentCard } from './DocumentCard';

export function FileUploadField({
  id,
  label,
  file = null,
  onFileSelect,
  onFileRemove,
  accept = '.pdf,.docx',
  maxSizeBytes = 5 * 1024 * 1024,
  required = false,
  hint = 'PDF or DOCX up to 5 MB',
  error = '',
  onValidationError,
  disabled = false,
  className = '',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const processCandidateFile = (candidate) => {
    if (!candidate) return;
    const validationMessage = validateDocumentFile(candidate);
    if (validationMessage) {
      onValidationError?.(validationMessage);
      return;
    }
    onValidationError?.('');
    onFileSelect?.(candidate);
  };

  const handleInputChange = (event) => {
    const selected = event.target.files?.[0] || null;
    processCandidateFile(selected);
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    const dropped = event.dataTransfer?.files?.[0] || null;
    processCandidateFile(dropped);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleDropzoneKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilePicker();
    }
  };

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onValidationError?.('');
    onFileRemove?.();
  };

  const maxSizeMb = Math.round(maxSizeBytes / (1024 * 1024));
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={['space-y-2', className].filter(Boolean).join(' ')}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink">
          {label}
          {required && (
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={handleInputChange}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className="sr-only"
      />

      {file ? (
        <DocumentCard
          file={file}
          onReplace={openFilePicker}
          onRemove={handleRemove}
          disabled={disabled}
          error={error}
        />
      ) : (
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          aria-describedby={describedBy}
          onClick={openFilePicker}
          onKeyDown={handleDropzoneKeyDown}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={[
            'flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-6 text-center transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
            disabled ? 'cursor-not-allowed opacity-60' : '',
            error
              ? 'border-danger bg-danger-soft/40'
              : isDragging
              ? 'border-primary bg-primary-soft'
              : 'border-border-strong bg-canvas/60 hover:border-primary/70 hover:bg-surface',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary">
            <Upload className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-medium text-ink">
            Drop your PDF or DOCX here, or <span className="text-primary">browse files</span>
          </p>
          <p id={hintId} className="mt-1 text-xs text-ink-muted">
            {hint || `Accepted formats: PDF, DOCX · Max ${maxSizeMb} MB`}
          </p>
        </div>
      )}

      {error && !file && (
        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
