import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, FolderOpen, RotateCw } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useElapsedTimer } from '../../hooks/useTimer';
import { useInterview } from '../../context/InterviewContext';
import { formatTimer } from '../../utils/formatters';
import {
  endInterviewSession,
  getInterviewQuestions,
  getInterviewSession,
  pauseInterviewSession,
  resumeInterviewSession,
  saveSessionAnswer,
  updateQuestionProgress,
} from '../../services/interviewService';
import { InterviewLayout } from '../../layouts/InterviewLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { InterviewContextPanel } from '../../components/interview/InterviewContextPanel';
import { QuestionPanel } from '../../components/interview/QuestionPanel';
import { AnswerEditor } from '../../components/interview/AnswerEditor';
import { InterviewProgress } from '../../components/interview/InterviewProgress';
import { InterviewControls } from '../../components/interview/InterviewControls';

export function InterviewRoomPage() {
  const { sessionId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearActiveSession } = useInterview();

  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersById, setAnswersById] = useState({});
  const [draftText, setDraftText] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [storageWarning, setStorageWarning] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [endModalOpen, setEndModalOpen] = useState(false);

  const isBusy = isSaving || isTransitioning || isEnding;

  const { elapsedSeconds, start, pause, stop, syncElapsed } = useElapsedTimer(0, {
    autoStart: false,
  });

  const elapsedRef = useRef(0);
  useEffect(() => {
    elapsedRef.current = elapsedSeconds;
  }, [elapsedSeconds]);

  useDocumentTitle(session?.targetRole ? `Interview: ${session.targetRole}` : 'Interview Room');

  const simulateEmptyQuestions = searchParams.get('emptyQuestions') === '1';
  const simulateLoadError = searchParams.get('state') === 'error';

  const loadSessionData = useCallback(async () => {
    setIsLoading(true);
    setLoadError('');
    setActionError('');
    try {
      const { session: foundSession, storageWarning: nextStorageWarning } =
        await getInterviewSession(sessionId, {
          simulateError: simulateLoadError,
        });
      setStorageWarning(nextStorageWarning || '');

      if (!foundSession) {
        setSession(null);
        setQuestions([]);
        stop();
        return;
      }

      const { questions: loadedQuestions } = await getInterviewQuestions(foundSession, {
        simulateEmpty: simulateEmptyQuestions,
      });

      const restoredAnswers = foundSession.answersById || {};
      const safeIndex = Math.min(
        Math.max(0, foundSession.currentQuestionIndex || 0),
        Math.max(0, loadedQuestions.length - 1)
      );
      const activeQuestion = loadedQuestions[safeIndex];
      const restoredDraft = activeQuestion ? restoredAnswers[activeQuestion.id]?.text || '' : '';

      setSession(foundSession);
      setQuestions(loadedQuestions);
      setAnswersById(restoredAnswers);
      setCurrentIndex(safeIndex);
      setDraftText(restoredDraft);
      setIsDirty(false);
      syncElapsed(foundSession.elapsedSeconds || 0);

      if (foundSession.status === 'completed' || loadedQuestions.length === 0) {
        setIsPaused(false);
        stop();
      } else if (foundSession.status === 'paused') {
        setIsPaused(true);
        pause();
      } else {
        setIsPaused(false);
        start();
      }
    } catch (err) {
      setLoadError(err?.message || 'Unable to load interview session.');
      stop();
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, simulateEmptyQuestions, simulateLoadError, start, pause, stop, syncElapsed]);

  useEffect(() => {
    loadSessionData();
    return () => {
      stop();
    };
  }, [loadSessionData, stop]);

  const currentQuestion = questions[currentIndex] || null;

  const persistCurrentDraft = useCallback(
    async (targetIndex = currentIndex, overrideText = draftText) => {
      if (!session || !currentQuestion) return answersById;

      const updatedAnswers = {
        ...answersById,
        [currentQuestion.id]: {
          text: overrideText,
          savedAt: new Date().toISOString(),
        },
      };

      const { session: savedSession } = await saveSessionAnswer({
        sessionId: session.id,
        questionId: currentQuestion.id,
        answerText: overrideText,
        currentIndex: targetIndex,
        elapsedSeconds: elapsedRef.current,
      });

      const resolvedAnswers = savedSession?.answersById || updatedAnswers;
      setAnswersById(resolvedAnswers);
      setIsDirty(false);

      return resolvedAnswers;
    },
    [session, currentQuestion, currentIndex, draftText, answersById]
  );

  const handleRetryLoad = () => {
    if (simulateLoadError) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('state');
      setSearchParams(nextParams);
      return;
    }
    loadSessionData();
  };

  const handleSaveCurrentAnswer = async () => {
    if (!currentQuestion || isPaused || isBusy || session?.status === 'completed') return;
    setActionError('');
    setIsSaving(true);
    try {
      await persistCurrentDraft(currentIndex, draftText);
    } catch (err) {
      setActionError(err?.message || 'Unable to save answer. Your draft is still preserved.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleNavigateQuestion = async (nextIndex) => {
    if (
      isPaused ||
      isBusy ||
      session?.status === 'completed' ||
      nextIndex < 0 ||
      nextIndex >= questions.length
    ) {
      return;
    }
    setActionError('');
    setIsTransitioning(true);
    try {
      let nextAnswers = answersById;
      if (currentQuestion && isDirty) {
        nextAnswers = await persistCurrentDraft(nextIndex, draftText);
      } else if (session) {
        await updateQuestionProgress({
          sessionId: session.id,
          currentIndex: nextIndex,
          elapsedSeconds: elapsedRef.current,
        });
      }
      const nextQuestion = questions[nextIndex];
      setCurrentIndex(nextIndex);
      setDraftText(nextQuestion ? nextAnswers[nextQuestion.id]?.text || '' : '');
      setIsDirty(false);
    } catch (err) {
      setActionError(
        err?.message || 'Unable to move to the next question. Your current draft is preserved.'
      );
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleTogglePause = async () => {
    if (!session || session.status === 'completed' || isBusy) return;
    setActionError('');
    setIsTransitioning(true);
    try {
      if (isPaused) {
        await resumeInterviewSession({ sessionId: session.id });
        setIsPaused(false);
        setSession((prev) => (prev ? { ...prev, status: 'in-progress' } : prev));
        start();
      } else {
        pause();
        if (currentQuestion && isDirty) {
          await persistCurrentDraft(currentIndex, draftText);
        }
        await pauseInterviewSession({
          sessionId: session.id,
          currentIndex,
          elapsedSeconds: elapsedRef.current,
        });
        setIsPaused(true);
        setSession((prev) => (prev ? { ...prev, status: 'paused' } : prev));
      }
    } catch (err) {
      if (!isPaused && session.status !== 'completed') {
        start();
      }
      setActionError(err?.message || 'Unable to update session pause state.');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleConfirmEndInterview = async () => {
    if (!session || isEnding || session.status === 'completed') return;
    setActionError('');
    setIsEnding(true);
    stop();
    try {
      const finalAnswers =
        currentQuestion && isDirty
          ? await persistCurrentDraft(currentIndex, draftText)
          : answersById;

      await endInterviewSession({
        sessionId: session.id,
        answersById: finalAnswers,
        elapsedSeconds: elapsedRef.current,
      });

      clearActiveSession();
      setEndModalOpen(false);
      navigate(`/results/${session.id}`);
    } catch (err) {
      setActionError(err?.message || 'Unable to finalize the interview session.');
      setEndModalOpen(false);
      if (!isPaused && session.status !== 'completed') {
        start();
      }
    } finally {
      setIsEnding(false);
    }
  };

  const topBarProps = {
    sessionTitle: session?.targetRole || 'Interview Room',
    currentStep: questions.length > 0 ? currentIndex + 1 : 0,
    totalSteps: questions.length,
    formattedTime: formatTimer(elapsedSeconds),
    isPaused,
    isBusy,
    onTogglePause:
      session && session.status !== 'completed' && questions.length > 0
        ? handleTogglePause
        : undefined,
    onRequestEnd:
      session && session.status !== 'completed' && questions.length > 0
        ? () => !isBusy && setEndModalOpen(true)
        : undefined,
  };

  if (isLoading) {
    return (
      <InterviewLayout topBarProps={topBarProps}>
        <div role="status" aria-label="Loading interview room" className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-44 rounded-xl border border-booth-border bg-booth-surface p-6" />
            <div className="h-64 rounded-xl border border-booth-border bg-booth-surface p-6" />
          </div>
          <div className="h-64 rounded-xl border border-booth-border bg-booth-surface p-6 lg:col-span-4" />
        </div>
      </InterviewLayout>
    );
  }

  if (loadError) {
    return (
      <InterviewLayout topBarProps={topBarProps}>
        <Card variant="booth" padding="lg" role="alert" className="mx-auto mt-8 max-w-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-semibold text-booth-ink">Unable to open interview room</h1>
              <p className="mt-1.5 text-sm text-slate-300">{loadError}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleRetryLoad}
                  leftIcon={<RotateCw className="h-4 w-4" />}
                >
                  Try again
                </Button>
                <Button
                  as={Link}
                  to="/dashboard"
                  variant="ghost"
                  size="md"
                  className="border border-booth-border text-booth-ink hover:bg-booth-surface"
                >
                  Return to dashboard
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </InterviewLayout>
    );
  }

  if (!session) {
    return (
      <InterviewLayout topBarProps={topBarProps}>
        <Card variant="booth" padding="lg" className="mx-auto mt-8 max-w-xl">
          <div className="flex items-start gap-3">
            <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-semibold text-booth-ink">Interview session not found</h1>
              <p className="mt-1.5 text-sm text-slate-300">
                No active or saved session matches <span className="font-mono">{sessionId}</span>.
                Start a new configuration to enter the interview room.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button as={Link} to="/setup" variant="primary" size="md">
                  Configure new interview
                </Button>
                <Button
                  as={Link}
                  to="/dashboard"
                  variant="ghost"
                  size="md"
                  className="border border-booth-border text-booth-ink hover:bg-booth-surface"
                >
                  Back to dashboard
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </InterviewLayout>
    );
  }

  if (session.status === 'completed') {
    return (
      <InterviewLayout topBarProps={topBarProps}>
        <Card variant="booth" padding="lg" className="mx-auto mt-8 max-w-xl">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <h1 className="text-lg font-semibold text-booth-ink">
                This interview session is completed
              </h1>
              <p className="mt-1.5 text-sm text-slate-300">
                Responses for {session.targetRole} have already been finalized. View your session
                results or configure a new session.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button as={Link} to={`/results/${session.id}`} variant="primary" size="md">
                  View results
                </Button>
                <Button
                  as={Link}
                  to="/setup"
                  variant="ghost"
                  size="md"
                  className="border border-booth-border text-booth-ink hover:bg-booth-surface"
                >
                  Start new interview
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </InterviewLayout>
    );
  }

  if (questions.length === 0) {
    return (
      <InterviewLayout topBarProps={topBarProps}>
        <Card variant="booth" padding="lg" className="mx-auto mt-8 max-w-xl">
          <h1 className="text-lg font-semibold text-booth-ink">No questions available</h1>
          <p className="mt-1.5 text-sm text-slate-300">
            This session does not contain any mock questions yet. Configure a new interview session
            to proceed.
          </p>
          <div className="mt-5">
            <Button as={Link} to="/setup" variant="primary" size="md">
              Configure new interview
            </Button>
          </div>
        </Card>
      </InterviewLayout>
    );
  }

  const answeredCount = questions.filter((q) => {
    if (q.id === currentQuestion?.id && draftText.trim()) return true;
    return Boolean((answersById[q.id]?.text || '').trim());
  }).length;

  return (
    <InterviewLayout topBarProps={topBarProps}>
      {(storageWarning || actionError) && (
        <div
          role={actionError ? 'alert' : 'status'}
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p className="leading-relaxed">{actionError || storageWarning}</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-8">
          <QuestionPanel
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={questions.length}
          />

          <AnswerEditor
            value={draftText}
            onChange={(nextVal) => {
              setDraftText(nextVal);
              setIsDirty(true);
            }}
            onClear={() => {
              setDraftText('');
              setIsDirty(true);
            }}
            onSave={handleSaveCurrentAnswer}
            isPaused={isPaused}
            onResume={handleTogglePause}
            isSaving={isSaving}
            isDirty={isDirty}
            lastSavedAt={currentQuestion ? answersById[currentQuestion.id]?.savedAt : ''}
          />

          <InterviewControls
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            isPaused={isPaused}
            isSaving={isSaving}
            isBusy={isTransitioning || isEnding}
            onPrevious={() => handleNavigateQuestion(currentIndex - 1)}
            onNext={() => handleNavigateQuestion(currentIndex + 1)}
            onSave={handleSaveCurrentAnswer}
            onRequestEnd={() => !isBusy && setEndModalOpen(true)}
          />
        </div>

        <div className="space-y-5 lg:col-span-4">
          <InterviewProgress
            questions={questions}
            currentIndex={currentIndex}
            answersById={
              currentQuestion
                ? {
                    ...answersById,
                    [currentQuestion.id]: {
                      ...(answersById[currentQuestion.id] || {}),
                      text: draftText,
                    },
                  }
                : answersById
            }
            onSelectQuestion={handleNavigateQuestion}
            isPaused={isPaused || isBusy}
          />

          <InterviewContextPanel session={session} isPaused={isPaused} />
        </div>
      </div>

      <Modal
        isOpen={endModalOpen}
        onClose={() => !isEnding && setEndModalOpen(false)}
        title="End interview session?"
        description="Your saved responses and current draft will be finalized and you will be taken to the session results."
        footer={
          <>
            <Button
              variant="secondary"
              disabled={isEnding}
              onClick={() => setEndModalOpen(false)}
            >
              Continue interview
            </Button>
            <Button
              variant="danger"
              loading={isEnding}
              onClick={handleConfirmEndInterview}
            >
              End interview
            </Button>
          </>
        }
      >
        <div className="space-y-2 text-sm text-ink-secondary">
          <p>
            You have answered{' '}
            <span className="font-mono font-semibold text-ink tabular-nums">
              {answeredCount} of {questions.length}
            </span>{' '}
            questions in{' '}
            <span className="font-mono font-semibold text-ink tabular-nums">
              {formatTimer(elapsedSeconds)}
            </span>
            .
          </p>
        </div>
      </Modal>
    </InterviewLayout>
  );
}
