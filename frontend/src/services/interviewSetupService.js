import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { validateInterviewSetup } from '../utils/validators';
import {
  createSessionRecord,
  getSessionRecordById,
  hasSessionId,
  sanitizeAdditionalInstructions,
  sanitizeCustomRoundName,
  sanitizeDifficulty,
  sanitizeMaterialsUsed,
  sanitizeRoundTypes,
} from './sessionStorage';

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function generateUniqueSessionId() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const randomSuffix = Math.random().toString(36).slice(2, 6);
    const candidate = `sess-${Date.now().toString(36).slice(-4)}${randomSuffix}`;
    if (!hasSessionId(candidate)) {
      return candidate;
    }
  }
  return `sess-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Frontend-only mock session creation service (Phase 4B / 6B).
 * Strips raw browser File objects before persistence and stores only serializable metadata.
 */
export async function createPreparedSession(payload) {
  await wait(320);

  if (payload?.simulateError) {
    throw new Error('Unable to prepare interview session. Please verify your setup and try again.');
  }

  const inputRounds =
    payload?.selectedRounds !== undefined ? payload.selectedRounds : payload?.roundTypes;

  const normalizedDifficulty =
    typeof payload?.difficulty === 'string' ? payload.difficulty : 'medium';

  const validation = validateInterviewSetup({
    resumeFile: payload?.resumeFile,
    targetRole: payload?.targetRole,
    selectedRounds: inputRounds,
    roundTypes: inputRounds,
    customRoundName: payload?.customRoundName,
    difficulty: normalizedDifficulty,
    additionalInstructions: payload?.additionalInstructions,
    githubUrl: payload?.githubUrl,
    jobDescriptionMode: payload?.jobDescriptionMode,
    jobDescriptionFile: payload?.jobDescriptionFile,
  });

  if (!validation.valid) {
    const firstMessage =
      Object.values(validation.errors).find(Boolean) ||
      'Interview setup configuration is incomplete.';
    throw new Error(firstMessage);
  }

  const hasJdFile =
    payload.jobDescriptionMode === 'file' && Boolean(payload.jobDescriptionFile);
  const trimmedJdText =
    payload.jobDescriptionMode === 'text' ? (payload.jobDescriptionText || '').trim() : '';

  const sessionId = generateUniqueSessionId();
  const nowIso = new Date().toISOString();

  const materialsUsed = sanitizeMaterialsUsed({
    resumeFileName: payload.resumeFile?.name || 'resume-uploaded.pdf',
    resumeFileSize: payload.resumeFile?.size || 0,
    resumeFileType: payload.resumeFile?.type || '',
    hasJobDescription: hasJdFile || trimmedJdText.length > 0,
    jobDescriptionMode: hasJdFile ? 'file' : trimmedJdText ? 'text' : 'none',
    jobDescriptionFileName: hasJdFile ? payload.jobDescriptionFile?.name || '' : '',
    jobDescriptionFileSize: hasJdFile ? payload.jobDescriptionFile?.size || 0 : 0,
    jobDescriptionTextLength: trimmedJdText.length,
    githubUrl: (payload.githubUrl || '').trim(),
  });

  const sanitizedRounds = sanitizeRoundTypes(inputRounds);
  const sanitizedCustomRound = sanitizeCustomRoundName(payload?.customRoundName, sanitizedRounds);

  const session = {
    id: sessionId,
    targetRole: (payload.targetRole || '').trim(),
    companyName: (payload.companyName || '').trim(),
    interviewType: 'Technical mock interview',
    roundTypes: sanitizedRounds,
    customRoundName: sanitizedCustomRound,
    difficulty: sanitizeDifficulty(normalizedDifficulty),
    additionalInstructions: sanitizeAdditionalInstructions(payload.additionalInstructions),
    date: nowIso.slice(0, 10),
    createdAt: nowIso,
    updatedAt: nowIso,
    status: 'in-progress',
    currentQuestionIndex: 0,
    elapsedSeconds: 0,
    durationSeconds: 0,
    overallScore: null,
    questionIds: INTERVIEW_QUESTIONS.map((q) => q.id),
    answersById: {},
    materialsUsed,
  };

  const { session: savedSession } = createSessionRecord(session, { prepend: true });

  return {
    sessionId: savedSession.id,
    session: savedSession,
  };
}

export function getStoredSessionById(sessionId) {
  return getSessionRecordById(sessionId).session;
}
