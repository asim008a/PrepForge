import { forwardRef } from 'react';
import { Info } from 'lucide-react';
import { Input } from '../ui/Input';

export const GitHubInput = forwardRef(function GitHubInput(
  { value = '', onChange, error = '' },
  ref
) {
  const isEmpty = !(value || '').trim();

  return (
    <div className="space-y-2.5">
      <Input
        ref={ref}
        id="setup-github-url"
        label="GitHub Repository"
        type="url"
        placeholder="https://github.com/username/repository"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        error={error}
        hint="Add a project repository so your preparation can include project-related questions."
      />

      {isEmpty && (
        <p className="flex items-start gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs leading-relaxed text-ink-secondary">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Don&apos;t have a repository linked in your resume? Consider adding one here. It helps
            interviewers understand your practical experience and gives PrepForge more context for
            project-based questions.
          </span>
        </p>
      )}
    </div>
  );
});
