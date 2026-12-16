import { Pause, Play, LogOut } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Button } from '../ui/Button';

export function InterviewTopBar({
  sessionTitle = 'Practice session',
  currentStep = 1,
  totalSteps = 5,
  formattedTime = '30:00',
  isPaused = false,
  isBusy = false,
  onTogglePause,
  onRequestEnd,
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-booth-border bg-booth-bg text-booth-ink">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark to="/dashboard" variant="dark" compact />
          <div className="h-4 w-px bg-booth-border" aria-hidden="true" />
          <span className="truncate text-sm font-medium text-booth-ink">{sessionTitle}</span>
        </div>

        <div className="flex items-center gap-3">
          {totalSteps > 0 && (
            <span className="hidden text-xs font-medium text-slate-300 sm:inline tabular-nums">
              Question {currentStep} of {totalSteps}
            </span>
          )}
          <div
            aria-label={
              isPaused
                ? `Interview timer paused at ${formattedTime}`
                : `Elapsed interview time ${formattedTime}`
            }
            className={[
              'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium tabular-nums',
              isPaused
                ? 'border-amber-500/40 bg-amber-500/15 text-amber-200'
                : 'border-booth-border bg-booth-surface text-booth-ink',
            ].join(' ')}
          >
            {isPaused ? `${formattedTime} · Paused` : formattedTime}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {onTogglePause && (
            <Button
              variant="ghost"
              size="sm"
              disabled={isBusy}
              onClick={onTogglePause}
              leftIcon={
                isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />
              }
              className="border border-booth-border bg-booth-surface text-booth-ink hover:bg-booth-border hover:text-white focus-visible:ring-offset-booth-bg"
            >
              {isPaused ? 'Resume' : 'Pause'}
            </Button>
          )}
          {onRequestEnd && (
            <Button
              variant="ghost"
              size="sm"
              disabled={isBusy}
              onClick={onRequestEnd}
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
              className="text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:ring-offset-booth-bg"
            >
              End session
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
