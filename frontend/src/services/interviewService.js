/**
 * Mock interview service boundary for Phase 1.
 * Manages session creation from Interview Setup inputs (Resume, Target Role,
 * optional Company Name, Job Description, GitHub project URL), prompt selection,
 * deterministic answer scoring, and local session storage.
 */

import { QUESTION_BANK } from '../data/questionBank';
import { MOCK_SESSIONS } from '../data/mockSessions';
import { DURATION_OPTIONS } from '../data/tracks';
import { evaluateMockAnswer, summarizeSessionEvaluations } from '../utils/scoring';

const SESSIONS_STORAGE_KEY = 'prepforge_mock_sessions';

function simulateDelay(ms = 260) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function readStoredSessions() {
  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Fall back to static mock history
  }
  return MOCK_SESSIONS;
}

function writeStoredSessions(sessions) {
  try {
    window.localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore storage quota errors
  }
}

function selectQuestionsForConfig(config) {
  const durationMeta =
    DURATION_OPTIONS.find((opt) => opt.value === String(config.durationMinutes)) ||
    DURATION_OPTIONS[1];
  const targetCount = durationMeta.questionCount;

  const trackMatches = QUESTION_BANK.filter(
    (q) => q.track === config.track || q.track === 'all'
  );
  const formatMatches =
    config.format === 'mixed'
      ? trackMatches
      : trackMatches.filter((q) => q.format === config.format || q.track === 'all');

  const pool = formatMatches.length >= targetCount ? formatMatches : QUESTION_BANK;
  return pool.slice(0, targetCount).map((question, index) => {
    if (index === 0 && config.companyName) {
      return {
        ...question,
        contextNote: `Tailored for ${config.targetRole} at ${config.companyName}`,
      };
    }
    return question;
  });
}

export async function createInterviewSession(setupConfig) {
  await simulateDelay();
  const sessionId = `sess-${Date.now()}`;
  const questions = selectQuestionsForConfig(setupConfig);

  const session = {
    id: sessionId,
    targetRole: setupConfig.targetRole.trim(),
    track: setupConfig.track || 'frontend-engineer',
    companyName: (setupConfig.companyName || '').trim(),
    level: setupConfig.level || 'mid',
    format: setupConfig.format || 'mixed',
    durationMinutes: Number(setupConfig.durationMinutes) || 30,
    focusCompetencies: setupConfig.focusCompetencies || [],
    inputMode: setupConfig.inputMode || 'text',
    materialsUsed: {
      resumeFileName: setupConfig.resumeFile?.name || '',
      resumeFileSize: setupConfig.resumeFile?.size || 0,
      hasJobDescription: Boolean(
        setupConfig.jobDescriptionFile || (setupConfig.jobDescriptionText || '').trim()
      ),
      jobDescriptionFileName: setupConfig.jobDescriptionFile?.name || '',
      githubUrl: (setupConfig.githubUrl || '').trim(),
    },
    questions,
    status: 'in-progress',
    date: new Date().toISOString(),
  };

  const existing = readStoredSessions();
  writeStoredSessions([session, ...existing]);

  return { session, questions };
}

export async function getInterviewSession(sessionId) {
  await simulateDelay(140);
  const sessions = readStoredSessions();
  const session = sessions.find((s) => s.id === sessionId) || null;
  return { session };
}

export async function submitInterviewSession({ sessionId, answersById = {} }) {
  await simulateDelay(320);
  const sessions = readStoredSessions();
  const index = sessions.findIndex((s) => s.id === sessionId);
  if (index === -1) {
    throw new Error('Interview session could not be found.');
  }

  const targetSession = sessions[index];
  const questions = targetSession.questions || [];
  const evaluations = questions.map((question) =>
    evaluateMockAnswer({
      question,
      answerText: answersById[question.id]?.text || '',
    })
  );

  const summary = summarizeSessionEvaluations(
    evaluations,
    targetSession.focusCompetencies
  );

  const completedSession = {
    ...targetSession,
    status: 'completed',
    completedAt: new Date().toISOString(),
    overallScore: summary.overallScore,
    summary,
    evaluations,
  };

  const updatedSessions = [...sessions];
  updatedSessions[index] = completedSession;
  writeStoredSessions(updatedSessions);

  return { result: completedSession };
}
