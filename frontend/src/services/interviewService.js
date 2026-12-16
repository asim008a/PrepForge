import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { QUESTION_BANK } from '../data/questionBank';
import {
  DEFAULT_SAMPLE_QUESTION_FEEDBACK,
  SAMPLE_IMPROVEMENT_AREAS,
  SAMPLE_NEXT_STEPS,
  SAMPLE_PERFORMANCE_BREAKDOWN,
  SAMPLE_QUESTION_FEEDBACK_BY_ID,
  SAMPLE_READINESS,
  SAMPLE_STRENGTHS,
} from '../data/resultSamples';
import {
  canTransitionSessionStatus,
  getSessionRecordById,
  sanitizeAnswersById,
  sanitizeQuestionIds,
  upsertSessionRecord,
} from './sessionStorage';

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function normalizeQuestion(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    ...item,
    question: item.question || item.prompt || '',
    category: item.category || 'General',
    difficulty: item.difficulty || 'medium',
    context: item.context || item.hint || '',
  };
}

function resolveQuestionsForSession(session) {
  if (!session) return [];

  if (Array.isArray(session.questionIds) && session.questionIds.length === 0) {
    return [];
  }

  const normalizedIds = sanitizeQuestionIds(session.questionIds);
  const questionPool = [...INTERVIEW_QUESTIONS, ...QUESTION_BANK];
  const poolById = new Map(questionPool.map((item) => [item.id, normalizeQuestion(item)]));

  return normalizedIds.map((id) => poolById.get(id)).filter(Boolean);
}

function clampQuestionIndex(nextIndex, fallbackIndex, questionCount) {
  const maxIdx = Math.max(0, questionCount - 1);
  const raw =
    typeof nextIndex === 'number' && Number.isFinite(nextIndex)
      ? Math.floor(nextIndex)
      : fallbackIndex || 0;
  return Math.min(maxIdx, Math.max(0, raw));
}

function resolveMonotonicElapsed(previousElapsed, nextElapsed) {
  const base = Number.isFinite(Number(previousElapsed))
    ? Math.max(0, Math.round(Number(previousElapsed)))
    : 0;
  if (!Number.isFinite(Number(nextElapsed))) {
    return base;
  }
  const candidate = Math.max(0, Math.round(Number(nextElapsed)));
  return Math.max(base, candidate);
}

function assertMutableSession(sessionId, actionLabel) {
  const { session } = getSessionRecordById(sessionId);
  if (!session) {
    throw new Error('Interview session could not be found.');
  }
  if (session.status === 'completed') {
    throw new Error(
      `Cannot ${actionLabel} after this interview session has already been completed.`
    );
  }
  return session;
}

export async function getInterviewQuestions(session, { simulateEmpty = false } = {}) {
  await wait(160);
  if (simulateEmpty) {
    return { questions: [] };
  }
  return {
    questions: resolveQuestionsForSession(session),
  };
}

export async function getInterviewSession(sessionId, { simulateError = false } = {}) {
  await wait(180);
  if (simulateError) {
    throw new Error('Unable to load this interview session. Please retry in a moment.');
  }

  const { session, storageWarning } = getSessionRecordById(sessionId);
  return { session, storageWarning };
}

export async function saveSessionAnswer({
  sessionId,
  questionId,
  answerText,
  currentIndex,
  elapsedSeconds,
}) {
  await wait(140);
  const existing = assertMutableSession(sessionId, 'save answers');
  const questions = resolveQuestionsForSession(existing);
  const validQuestionIds = new Set(questions.map((item) => item.id));

  if (typeof questionId !== 'string' || !validQuestionIds.has(questionId.trim())) {
    throw new Error('Invalid question reference for this interview session.');
  }

  const safeQuestionId = questionId.trim();
  const nowIso = new Date().toISOString();
  const nextAnswers = sanitizeAnswersById(
    {
      ...(existing.answersById || {}),
      [safeQuestionId]: {
        text: typeof answerText === 'string' ? answerText : String(answerText ?? ''),
        savedAt: nowIso,
      },
    },
    validQuestionIds
  );

  const nextElapsed = resolveMonotonicElapsed(existing.elapsedSeconds, elapsedSeconds);
  const safeIndex = clampQuestionIndex(
    currentIndex,
    existing.currentQuestionIndex,
    questions.length
  );

  const updated = {
    ...existing,
    answersById: nextAnswers,
    currentQuestionIndex: safeIndex,
    elapsedSeconds: nextElapsed,
    durationSeconds: nextElapsed,
    updatedAt: nowIso,
  };

  const { session: saved } = upsertSessionRecord(updated);
  return { session: saved };
}

export async function updateQuestionProgress({ sessionId, currentIndex, elapsedSeconds }) {
  await wait(80);
  const existing = assertMutableSession(sessionId, 'update question progress');
  const questions = resolveQuestionsForSession(existing);

  const nextElapsed = resolveMonotonicElapsed(existing.elapsedSeconds, elapsedSeconds);
  const safeIndex = clampQuestionIndex(
    currentIndex,
    existing.currentQuestionIndex,
    questions.length
  );

  const updated = {
    ...existing,
    currentQuestionIndex: safeIndex,
    elapsedSeconds: nextElapsed,
    durationSeconds: nextElapsed,
    updatedAt: new Date().toISOString(),
  };

  const { session: saved } = upsertSessionRecord(updated);
  return { session: saved };
}

export async function pauseInterviewSession({ sessionId, currentIndex, elapsedSeconds }) {
  await wait(100);
  const existing = assertMutableSession(sessionId, 'pause the session');

  if (!canTransitionSessionStatus(existing.status, 'paused')) {
    throw new Error(`Cannot transition session from "${existing.status}" to "paused".`);
  }

  const questions = resolveQuestionsForSession(existing);
  const nextElapsed = resolveMonotonicElapsed(existing.elapsedSeconds, elapsedSeconds);
  const safeIndex = clampQuestionIndex(
    currentIndex,
    existing.currentQuestionIndex,
    questions.length
  );

  const updated = {
    ...existing,
    status: 'paused',
    currentQuestionIndex: safeIndex,
    elapsedSeconds: nextElapsed,
    durationSeconds: nextElapsed,
    updatedAt: new Date().toISOString(),
  };

  const { session: saved } = upsertSessionRecord(updated);
  return { session: saved };
}

export async function resumeInterviewSession({ sessionId }) {
  await wait(100);
  const existing = assertMutableSession(sessionId, 'resume the session');

  if (!canTransitionSessionStatus(existing.status, 'in-progress')) {
    throw new Error(`Cannot transition session from "${existing.status}" to "in-progress".`);
  }

  const updated = {
    ...existing,
    status: 'in-progress',
    updatedAt: new Date().toISOString(),
  };

  const { session: saved } = upsertSessionRecord(updated);
  return { session: saved };
}

export async function endInterviewSession({ sessionId, answersById, elapsedSeconds }) {
  await wait(240);
  const existing = assertMutableSession(sessionId, 'end the interview');

  if (!canTransitionSessionStatus(existing.status, 'completed')) {
    throw new Error(`Cannot transition session from "${existing.status}" to "completed".`);
  }

  const questions = resolveQuestionsForSession(existing);
  const validQuestionIds = new Set(questions.map((item) => item.id));

  const nowIso = new Date().toISOString();
  const finalDuration = resolveMonotonicElapsed(
    existing.durationSeconds || existing.elapsedSeconds,
    elapsedSeconds
  );

  const mergedAnswers = sanitizeAnswersById(
    {
      ...(existing.answersById || {}),
      ...(answersById && typeof answersById === 'object' ? answersById : {}),
    },
    validQuestionIds
  );

  const finalScore =
    existing.overallScore !== null && existing.overallScore !== undefined
      ? existing.overallScore
      : SAMPLE_READINESS.score;

  const completed = {
    ...existing,
    status: 'completed',
    answersById: mergedAnswers,
    elapsedSeconds: finalDuration,
    durationSeconds: finalDuration,
    overallScore: finalScore,
    completedAt: nowIso,
    updatedAt: nowIso,
  };

  const { session: saved } = upsertSessionRecord(completed);
  return { session: saved };
}

export async function getInterviewResults(sessionId, { simulateError = false } = {}) {
  await wait(220);

  if (simulateError) {
    throw new Error('Unable to load assessment results. Please try again.');
  }

  if (!sessionId || typeof sessionId !== 'string') {
    return { status: 'not-found', session: null, report: null, storageWarning: '' };
  }

  const { session, storageWarning } = getSessionRecordById(sessionId);
  if (!session) {
    return { status: 'not-found', session: null, report: null, storageWarning };
  }

  if (session.status !== 'completed') {
    return { status: 'incomplete', session, report: null, storageWarning };
  }

  const questions = resolveQuestionsForSession(session);
  const answersById = session.answersById || {};

  const questionReviews = questions.map((question, idx) => {
    const rawSaved = answersById[question.id]?.text ?? '';
    const trimmedSaved = typeof rawSaved === 'string' ? rawSaved.trim() : '';
    const sampleFeedback =
      SAMPLE_QUESTION_FEEDBACK_BY_ID[question.id] || DEFAULT_SAMPLE_QUESTION_FEEDBACK;

    return {
      id: question.id,
      questionNumber: idx + 1,
      category: question.category,
      difficulty: question.difficulty,
      question: question.question,
      savedAnswer: trimmedSaved ? rawSaved : '',
      isAnswered: Boolean(trimmedSaved),
      sampleFeedback: sampleFeedback.sampleFeedback,
      suggestedImprovement: sampleFeedback.suggestedImprovement,
    };
  });

  const answeredCount = questionReviews.filter((item) => item.isAnswered).length;
  const elapsedSeconds = session.durationSeconds || session.elapsedSeconds || 0;

  const evaluation = session.evaluation || {};
  const readinessScore =
    typeof session.overallScore === 'number'
      ? session.overallScore
      : typeof evaluation.overallScore === 'number'
        ? evaluation.overallScore
        : SAMPLE_READINESS.score;

  const report = {
    sessionId: session.id,
    isIllustrative: true,
    metadata: {
      targetRole: session.targetRole || 'Software Engineer',
      companyName: session.companyName || '',
      interviewDate: session.completedAt || session.date,
      elapsedSeconds,
      answeredCount,
      totalQuestions: questionReviews.length,
    },
    readiness: {
      score: readinessScore,
      interpretation: evaluation.interpretation || SAMPLE_READINESS.interpretation,
      disclaimer: SAMPLE_READINESS.disclaimer,
    },
    breakdown: Array.isArray(evaluation.breakdown)
      ? evaluation.breakdown
      : SAMPLE_PERFORMANCE_BREAKDOWN,
    strengths: Array.isArray(evaluation.strengths) ? evaluation.strengths : SAMPLE_STRENGTHS,
    improvementAreas: Array.isArray(evaluation.improvementAreas)
      ? evaluation.improvementAreas
      : SAMPLE_IMPROVEMENT_AREAS,
    questionReviews,
    nextSteps: SAMPLE_NEXT_STEPS,
  };

  return {
    status: 'ready',
    session,
    report,
    storageWarning,
  };
}
