import { ArrowLeft, ArrowRight, CheckCircle2, LogOut, Save } from 'lucide-react';
import { Button } from '../ui/Button';

export function InterviewControls({
  currentIndex = 0,
  totalQuestions = 0,
  isPaused = false,
  isSaving = false,
  isBusy = false,
  onPrevious,
  onNext,
  onSave,
  onRequestEnd,
}) {
  const isFirst = currentIndex <= 0;
  const isLast = totalQuestions > 0 && currentIndex >= totalQuestions - 1;
  const disabledActions = isPaused || isSaving || isBusy;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-booth-border bg-booth-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          type="button"
          variant="ghost"
          size="md"
          disabled={isFirst || disabledActions}
          onClick={onPrevious}
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          className="border border-booth-border bg-booth-bg text-booth-ink hover:bg-booth-border hover:text-white focus-visible:ring-offset-booth-surface"
        >
          Previous question
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="md"
          disabled={isSaving || isBusy}
          onClick={onRequestEnd}
          leftIcon={<LogOut className="h-4 w-4" />}
          className="text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:ring-offset-booth-surface"
        >
          End interview
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          type="button"
          variant="ghost"
          size="md"
          loading={isSaving}
          disabled={disabledActions}
          onClick={onSave}
          leftIcon={<Save className="h-4 w-4" />}
          className="border border-booth-border bg-booth-bg text-booth-ink hover:bg-booth-border hover:text-white focus-visible:ring-offset-booth-surface"
        >
          Save answer
        </Button>

        {isLast ? (
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={disabledActions}
            onClick={onRequestEnd}
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
          >
            Finish interview
          </Button>
        ) : (
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={disabledActions}
            onClick={onNext}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Next question
          </Button>
        )}
      </div>
    </div>
  );
}
