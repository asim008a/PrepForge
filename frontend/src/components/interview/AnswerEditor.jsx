import { PauseCircle, Play, RotateCcw, Save } from 'lucide-react';
import { Button } from '../ui/Button';

export function AnswerEditor({
  value = '',
  onChange,
  onClear,
  onSave,
  isPaused = false,
  onResume,
  isSaving = false,
  isDirty = false,
  lastSavedAt = '',
}) {
  const charCount = value.length;

  return (
    <section
      aria-labelledby="answer-editor-label"
      className="rounded-xl border border-booth-border bg-booth-surface p-6 text-booth-ink"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <label
          id="answer-editor-label"
          htmlFor="interview-answer-editor"
          className="text-sm font-semibold text-booth-ink"
        >
          Your response
        </label>

        <div className="flex items-center gap-3 text-xs">
          {lastSavedAt && !isDirty && (
            <span className="text-emerald-300">Saved</span>
          )}
          {isDirty && <span className="text-amber-300">Unsaved draft</span>}
          <span className="font-mono text-slate-400 tabular-nums">{charCount} chars</span>
        </div>
      </div>

      {isPaused && (
        <div
          role="status"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-100"
        >
          <div className="flex items-center gap-2">
            <PauseCircle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>Interview paused. Editing is disabled until you resume.</span>
          </div>
          {onResume && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={onResume}
              leftIcon={<Play className="h-3.5 w-3.5" />}
            >
              Resume interview
            </Button>
          )}
        </div>
      )}

      <textarea
        id="interview-answer-editor"
        rows={8}
        disabled={isPaused}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="Write your answer here..."
        className="w-full min-h-[190px] resize-y rounded-lg border border-booth-border bg-booth-bg p-4 text-[15px] leading-[1.6] text-booth-ink placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={isPaused || charCount === 0}
          onClick={onClear}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          className="text-slate-300 hover:bg-booth-border hover:text-white focus-visible:ring-offset-booth-surface"
        >
          Clear answer
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          loading={isSaving}
          disabled={isPaused}
          onClick={onSave}
          leftIcon={<Save className="h-3.5 w-3.5" />}
          className="border border-booth-border bg-booth-bg text-booth-ink hover:bg-booth-border hover:text-white focus-visible:ring-offset-booth-surface"
        >
          Save answer
        </Button>
      </div>
    </section>
  );
}
