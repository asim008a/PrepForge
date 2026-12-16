import { DASHBOARD_SAMPLE_SESSIONS } from '../data/dashboardSamples';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { MOCK_SESSIONS } from '../data/mockSessions';
import { QUESTION_BANK } from '../data/questionBank';

export const SESSIONS_STORAGE_KEY = 'prepforge_mock_sessions';
export const SESSION_SCHEMA_VERSION = 2;
export const VALID_SESSION_STATUSES = ['in-progress', 'paused', 'completed'];
export const VALID_DIFFICULTIES = ['easy', 'medium', 'hard'];
export const MAX_ADDITIONAL_INSTRUCTIONS_LENGTH = 300;
export const MAX_CUSTOM_ROUND_NAME_LENGTH = 80;

export const ALLOWED_STATUS_TRANSITIONS = Object.freeze({
  'in-progress': ['in-progress', 'paused', 'completed'],
  paused: ['paused', 'in-progress', 'completed'],
  completed: [],
});

const DEFAULT_QUESTION_IDS = INTERVIEW_QUESTIONS.map((item) => item.id);
const ALL_KNOWN_QUESTION_IDS = new Set([
  ...INTERVIEW_QUESTIONS.map((item) => item.id),
  ...QUESTION_BANK.map((item) => item.id),
]);

function isBrowserFile(value) {
  if (!value || typeof value !== 'object') return false;
  if (typeof File !== 'undefined' && value instanceof File) return true;
  if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
  return false;
}

export function canTransitionSessionStatus(fromStatus, toStatus) {
  const allowed = ALLOWED_STATUS_TRANSITIONS[fromStatus];
  if (!Array.isArray(allowed)) return false;
  return allowed.includes(toStatus);
}

export function sanitizeMaterialsUsed(materials = {}) {
  if (!materials || typeof materials !== 'object' || isBrowserFile(materials)) {
    return {
      resumeFileName: 'Not attached',
      resumeFileSize: 0,
      resumeFileType: '',
      hasJobDescription: false,
      jobDescriptionMode: 'none',
      jobDescriptionFileName: '',
      jobDescriptionFileSize: 0,
      jobDescriptionTextLength: 0,
      githubUrl: '',
    };
  }

  return {
    resumeFileName:
      typeof materials.resumeFileName === 'string' && materials.resumeFileName.trim()
        ? materials.resumeFileName.trim()
        : 'Not attached',
    resumeFileSize: Number.isFinite(Number(materials.resumeFileSize))
      ? Math.max(0, Number(materials.resumeFileSize))
      : 0,
    resumeFileType: typeof materials.resumeFileType === 'string' ? materials.resumeFileType : '',
    hasJobDescription: Boolean(materials.hasJobDescription),
    jobDescriptionMode:
      typeof materials.jobDescriptionMode === 'string' ? materials.jobDescriptionMode : 'none',
    jobDescriptionFileName:
      typeof materials.jobDescriptionFileName === 'string'
        ? materials.jobDescriptionFileName
        : '',
    jobDescriptionFileSize: Number.isFinite(Number(materials.jobDescriptionFileSize))
      ? Math.max(0, Number(materials.jobDescriptionFileSize))
      : 0,
    jobDescriptionTextLength: Number.isFinite(Number(materials.jobDescriptionTextLength))
      ? Math.max(0, Number(materials.jobDescriptionTextLength))
      : 0,
    githubUrl: typeof materials.githubUrl === 'string' ? materials.githubUrl.trim() : '',
  };
}

export function sanitizeQuestionIds(questionIds) {
  if (questionIds === undefined || questionIds === null) {
    return [...DEFAULT_QUESTION_IDS];
  }

  if (!Array.isArray(questionIds)) {
    return [...DEFAULT_QUESTION_IDS];
  }

  // Allow explicit empty array (used for edge-state verification)
  if (questionIds.length === 0) {
    return [];
  }

  const seen = new Set();
  const valid = [];
  for (const rawId of questionIds) {
    if (typeof rawId !== 'string') continue;
    const id = rawId.trim();
    if (!id || seen.has(id) || !ALL_KNOWN_QUESTION_IDS.has(id)) continue;
    seen.add(id);
    valid.push(id);
  }

  // If non-empty collection contained only unknown/invalid references, restore default collection
  return valid.length > 0 ? valid : [...DEFAULT_QUESTION_IDS];
}

export function sanitizeAnswersById(answersById, allowedQuestionIds = null) {
  if (!answersById || typeof answersById !== 'object' || Array.isArray(answersById)) {
    return {};
  }

  const allowedSet =
    allowedQuestionIds instanceof Set
      ? allowedQuestionIds
      : Array.isArray(allowedQuestionIds)
        ? new Set(allowedQuestionIds)
        : ALL_KNOWN_QUESTION_IDS;

  const sanitized = {};
  for (const [rawKey, entry] of Object.entries(answersById)) {
    const questionId = typeof rawKey === 'string' ? rawKey.trim() : '';
    if (
      !questionId ||
      !allowedSet.has(questionId) ||
      !entry ||
      typeof entry !== 'object' ||
      isBrowserFile(entry)
    ) {
      continue;
    }

    sanitized[questionId] = {
      text: typeof entry.text === 'string' ? entry.text : String(entry.text ?? ''),
      savedAt: typeof entry.savedAt === 'string' ? entry.savedAt : '',
    };
  }
  return sanitized;
}

function mapLegacyEvaluationsToRecordFields(record) {
  if (!Array.isArray(record.evaluations) || record.evaluations.length === 0) {
    return null;
  }

  const questionIds = [];
  const answersById = {};
  const fallbackDate = typeof record.date === 'string' ? record.date : new Date().toISOString();

  for (const item of record.evaluations) {
    if (!item || typeof item.questionId !== 'string') continue;
    const qId = item.questionId.trim();
    if (!ALL_KNOWN_QUESTION_IDS.has(qId) || questionIds.includes(qId)) continue;
    questionIds.push(qId);
    if (typeof item.answerText === 'string' && item.answerText.trim()) {
      answersById[qId] = {
        text: item.answerText,
        savedAt: fallbackDate,
      };
    }
  }

  return questionIds.length > 0 ? { questionIds, answersById } : null;
}

function mapLegacySummaryToEvaluation(summary, overallScore) {
  if (!summary || typeof summary !== 'object') return undefined;

  const toneForScore = (score) => {
    if (score >= 80) return 'emerald';
    if (score >= 65) return 'cobalt';
    return 'amber';
  };

  const breakdown = Array.isArray(summary.competencies)
    ? summary.competencies.map((comp, index) => {
        const numericScore = Math.min(100, Math.max(0, Math.round(Number(comp.score) || 0)));
        return {
          id: `comp-${index + 1}`,
          label: typeof comp.name === 'string' ? comp.name : `Competency ${index + 1}`,
          score: numericScore,
          tone: toneForScore(numericScore),
        };
      })
    : undefined;

  return {
    overallScore: overallScore ?? undefined,
    interpretation: typeof summary.overview === 'string' ? summary.overview : undefined,
    ...(breakdown && breakdown.length > 0 ? { breakdown } : {}),
  };
}

export function sanitizeRoundTypes(roundTypes) {
  if (!Array.isArray(roundTypes)) {
    return ['TR'];
  }

  const seen = new Set();
  const sanitized = [];
  for (const raw of roundTypes) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    sanitized.push(trimmed);
  }

  return sanitized.length > 0 ? sanitized : ['TR'];
}

export function sanitizeCustomRoundName(customRoundName, roundTypes = []) {
  if (!Array.isArray(roundTypes) || !roundTypes.includes('Custom')) {
    return '';
  }
  if (typeof customRoundName !== 'string') return '';
  return customRoundName.trim().slice(0, MAX_CUSTOM_ROUND_NAME_LENGTH);
}

export function sanitizeDifficulty(difficulty) {
  if (typeof difficulty === 'string') {
    const normalized = difficulty.trim().toLowerCase();
    if (VALID_DIFFICULTIES.includes(normalized)) {
      return normalized;
    }
  }
  return 'medium';
}

export function sanitizeAdditionalInstructions(text) {
  if (typeof text !== 'string') return '';
  return text.trim().slice(0, MAX_ADDITIONAL_INSTRUCTIONS_LENGTH);
}

export function sanitizeSessionRecord(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record) || isBrowserFile(record)) {
    return null;
  }

  if (typeof record.id !== 'string' || !record.id.trim()) {
    return null;
  }

  const status = VALID_SESSION_STATUSES.includes(record.status) ? record.status : 'in-progress';

  const legacyEvalFields = !record.questionIds
    ? mapLegacyEvaluationsToRecordFields(record)
    : null;

  const safeQuestionIds = sanitizeQuestionIds(
    record.questionIds !== undefined ? record.questionIds : legacyEvalFields?.questionIds
  );
  const questionIdSet = new Set(safeQuestionIds);

  const maxQuestionIndex = Math.max(0, safeQuestionIds.length - 1);
  const rawIndex = Number(record.currentQuestionIndex);
  const currentQuestionIndex = Number.isFinite(rawIndex)
    ? Math.min(maxQuestionIndex, Math.max(0, Math.floor(rawIndex)))
    : 0;

  const fallbackLegacySeconds =
    Number.isFinite(Number(record.durationMinutes)) && Number(record.durationMinutes) > 0
      ? Math.round(Number(record.durationMinutes) * 60)
      : 0;

  const rawElapsed = Number(record.elapsedSeconds);
  const elapsedSeconds = Number.isFinite(rawElapsed)
    ? Math.max(0, Math.round(rawElapsed))
    : fallbackLegacySeconds;

  const rawDuration = Number(record.durationSeconds);
  const durationSeconds = Number.isFinite(rawDuration)
    ? Math.max(elapsedSeconds, Math.max(0, Math.round(rawDuration)))
    : elapsedSeconds;

  const overallScore =
    status === 'completed' &&
    record.overallScore !== null &&
    record.overallScore !== undefined &&
    Number.isFinite(Number(record.overallScore))
      ? Math.min(100, Math.max(0, Math.round(Number(record.overallScore))))
      : null;

  const mergedAnswers = {
    ...(legacyEvalFields?.answersById || {}),
    ...(record.answersById && typeof record.answersById === 'object' ? record.answersById : {}),
  };

  const safeRoundTypes = sanitizeRoundTypes(record.roundTypes);
  const safeCustomRoundName = sanitizeCustomRoundName(record.customRoundName, safeRoundTypes);

  const safeRecord = {
    id: record.id.trim(),
    targetRole:
      typeof record.targetRole === 'string' && record.targetRole.trim()
        ? record.targetRole.trim()
        : 'Software Engineer',
    companyName: typeof record.companyName === 'string' ? record.companyName.trim() : '',
    interviewType:
      typeof record.interviewType === 'string' && record.interviewType.trim()
        ? record.interviewType.trim()
        : 'Technical mock interview',
    roundTypes: safeRoundTypes,
    customRoundName: safeCustomRoundName,
    difficulty: sanitizeDifficulty(record.difficulty),
    additionalInstructions: sanitizeAdditionalInstructions(record.additionalInstructions),
    date:
      typeof record.date === 'string' && record.date.trim()
        ? record.date
        : new Date().toISOString().slice(0, 10),
    createdAt: typeof record.createdAt === 'string' ? record.createdAt : '',
    updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : '',
    completedAt:
      typeof record.completedAt === 'string' && record.completedAt
        ? record.completedAt
        : status === 'completed' && typeof record.date === 'string'
          ? record.date
          : '',
    status,
    currentQuestionIndex,
    elapsedSeconds,
    durationSeconds,
    overallScore,
    questionIds: safeQuestionIds,
    answersById: sanitizeAnswersById(mergedAnswers, questionIdSet),
    materialsUsed: sanitizeMaterialsUsed(record.materialsUsed),
  };

  const legacyEvaluation =
    !record.evaluation && record.summary
      ? mapLegacySummaryToEvaluation(record.summary, overallScore)
      : undefined;

  const candidateEval =
    record.evaluation && typeof record.evaluation === 'object' && !isBrowserFile(record.evaluation)
      ? record.evaluation
      : legacyEvaluation;

  if (candidateEval) {
    safeRecord.evaluation = {
      ...candidateEval,
      overallScore:
        overallScore !== null && status === 'completed'
          ? overallScore
          : candidateEval.overallScore,
    };
  }

  return safeRecord;
}

export function dedupeSessionsById(sessions) {
  if (!Array.isArray(sessions)) return [];
  const seen = new Set();
  const deduped = [];
  for (const item of sessions) {
    const clean = sanitizeSessionRecord(item);
    if (!clean || seen.has(clean.id)) continue;
    seen.add(clean.id);
    deduped.push(clean);
  }
  return deduped;
}

export function getBaselineSessions() {
  const mockById = new Map(MOCK_SESSIONS.map((item) => [item.id, item]));
  const dashboardById = new Map(DASHBOARD_SAMPLE_SESSIONS.map((item) => [item.id, item]));

  const orderedIds = Array.from(
    new Set([
      ...DASHBOARD_SAMPLE_SESSIONS.map((item) => item.id),
      ...MOCK_SESSIONS.map((item) => item.id),
    ])
  );

  return dedupeSessionsById(
    orderedIds.map((id) => {
      const mockItem = mockById.get(id) || {};
      const dashItem = dashboardById.get(id) || {};
      return {
        ...mockItem,
        ...dashItem,
        materialsUsed: {
          ...(mockItem.materialsUsed || {}),
          ...(dashItem.materialsUsed || {}),
        },
      };
    })
  );
}

function canUseLocalStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function serializeEnvelope(sessions) {
  return JSON.stringify({
    schemaVersion: SESSION_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    sessions: dedupeSessionsById(sessions),
  });
}

export function readSessionStore() {
  const baseline = getBaselineSessions();
  if (!canUseLocalStorage()) {
    return {
      schemaVersion: SESSION_SCHEMA_VERSION,
      sessions: baseline,
      corrupted: false,
      storageWarning: '',
      isInitialized: false,
    };
  }

  let raw = null;
  try {
    raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
  } catch {
    return {
      schemaVersion: SESSION_SCHEMA_VERSION,
      sessions: baseline,
      corrupted: false,
      storageWarning:
        'Browser storage is unavailable. Using baseline sample sessions for this view.',
      isInitialized: false,
    };
  }

  if (raw === null) {
    return {
      schemaVersion: SESSION_SCHEMA_VERSION,
      sessions: baseline,
      corrupted: false,
      storageWarning: '',
      isInitialized: false,
    };
  }

  try {
    const parsed = JSON.parse(raw);

    // v1 legacy migration: raw array -> v2 envelope without discarding user sessions
    if (Array.isArray(parsed)) {
      const sanitized = dedupeSessionsById(parsed);
      if (parsed.length > 0 && sanitized.length === 0) {
        throw new Error('Stored legacy session records are malformed.');
      }

      try {
        window.localStorage.setItem(SESSIONS_STORAGE_KEY, serializeEnvelope(sanitized));
      } catch {
        // Non-fatal if browser storage is temporarily read-only
      }

      return {
        schemaVersion: SESSION_SCHEMA_VERSION,
        sessions: sanitized,
        corrupted: false,
        storageWarning: '',
        isInitialized: true,
        migratedFromVersion: 1,
      };
    }

    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      Array.isArray(parsed.sessions)
    ) {
      const version = Number(parsed.schemaVersion);
      if (!Number.isFinite(version) || version < 1 || version > SESSION_SCHEMA_VERSION) {
        throw new Error('Unsupported session storage schema version.');
      }

      const sanitized = dedupeSessionsById(parsed.sessions);
      if (parsed.sessions.length > 0 && sanitized.length === 0) {
        throw new Error('Stored session records are malformed.');
      }

      return {
        schemaVersion: SESSION_SCHEMA_VERSION,
        sessions: sanitized,
        corrupted: false,
        storageWarning: '',
        isInitialized: true,
      };
    }

    throw new Error('Stored session payload shape is invalid.');
  } catch {
    try {
      window.localStorage.removeItem(SESSIONS_STORAGE_KEY);
    } catch {
      // Ignore cleanup errors
    }

    return {
      schemaVersion: SESSION_SCHEMA_VERSION,
      sessions: baseline,
      corrupted: true,
      storageWarning:
        'Saved session data in browser storage was corrupted and could not be read. Baseline sample sessions have been restored.',
      isInitialized: false,
    };
  }
}

export function writeSessionStore(sessions) {
  const sanitizedList = dedupeSessionsById(sessions);

  if (!canUseLocalStorage()) {
    return sanitizedList;
  }

  try {
    window.localStorage.setItem(SESSIONS_STORAGE_KEY, serializeEnvelope(sanitizedList));
  } catch (err) {
    throw new Error(
      err?.message
        ? `Unable to save session state to browser storage (${err.message}).`
        : 'Unable to save session state to browser storage.'
    );
  }

  return sanitizedList;
}

export function getSessionRecordById(sessionId) {
  if (!sessionId || typeof sessionId !== 'string') {
    return { session: null, corrupted: false, storageWarning: '' };
  }

  const trimmedId = sessionId.trim();
  const store = readSessionStore();
  const storedMatch = store.sessions.find((item) => item.id === trimmedId);
  if (storedMatch) {
    return {
      session: storedMatch,
      corrupted: store.corrupted,
      storageWarning: store.storageWarning,
    };
  }

  const baselineMatch = getBaselineSessions().find((item) => item.id === trimmedId) || null;
  return {
    session: baselineMatch,
    corrupted: store.corrupted,
    storageWarning: store.storageWarning,
  };
}

export function hasSessionId(sessionId) {
  if (!sessionId || typeof sessionId !== 'string') return false;
  const trimmedId = sessionId.trim();
  const store = readSessionStore();
  if (store.sessions.some((item) => item.id === trimmedId)) return true;
  return getBaselineSessions().some((item) => item.id === trimmedId);
}

export function createSessionRecord(sessionRecord, { prepend = true } = {}) {
  const sanitized = sanitizeSessionRecord(sessionRecord);
  if (!sanitized) {
    throw new Error('Invalid session payload; unable to create session.');
  }

  const store = readSessionStore();
  const baseList = store.isInitialized ? store.sessions : getBaselineSessions();

  if (
    baseList.some((item) => item.id === sanitized.id) ||
    getBaselineSessions().some((item) => item.id === sanitized.id)
  ) {
    throw new Error(`Session "${sanitized.id}" already exists and cannot be overwritten.`);
  }

  const nextList = prepend ? [sanitized, ...baseList] : [...baseList, sanitized];
  writeSessionStore(nextList);

  return {
    session: sanitized,
    sessions: nextList,
    storageWarning: store.storageWarning,
  };
}

export function upsertSessionRecord(sessionRecord, { prepend = false } = {}) {
  const sanitized = sanitizeSessionRecord(sessionRecord);
  if (!sanitized) {
    throw new Error('Invalid session payload; unable to save session.');
  }

  const store = readSessionStore();
  const baseList = store.isInitialized ? store.sessions : getBaselineSessions();
  const existingIndex = baseList.findIndex((item) => item.id === sanitized.id);

  let nextList;
  if (existingIndex >= 0) {
    nextList = [...baseList];
    nextList[existingIndex] = sanitized;
  } else if (prepend) {
    nextList = [sanitized, ...baseList];
  } else {
    nextList = [...baseList, sanitized];
  }

  writeSessionStore(nextList);
  return {
    session: sanitized,
    sessions: nextList,
    storageWarning: store.storageWarning,
  };
}
