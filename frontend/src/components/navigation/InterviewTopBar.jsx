import { Pause, Play, LogOut } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function InterviewTopBar({
  sessionTitle = 'Practice session',
  currentStep = 1,
  totalSteps = 5,
  formattedTime = '30:00',
  isPaused = false,
  onTogglePause,
  onRequestEnd,
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark to="/dashboard" compact />
          <div className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="truncate text-sm font-medium text-ink">{sessionTitle}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium text-ink-secondary sm:inline">
            Question {currentStep} of {totalSteps}
          </span>
          <Badge tone={isPaused ? 'amber' : 'neutral'} size="md">
            <span className="font-mono tabular-nums">
              {isPaused ? `${formattedTime} · Paused` : formattedTime}
            </span>
          </Badge>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {onTogglePause && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onTogglePause}
              leftIcon={
                isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />
              }
            >
              {isPaused ? 'Resume' : 'Pause'}
            </Button>
          )}
          {onRequestEnd && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRequestEnd}
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
              className="text-danger hover:bg-danger-soft hover:text-danger"
            >
              End session
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
