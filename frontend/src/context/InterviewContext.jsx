import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const DEFAULT_SETUP_CONFIG = {
  resumeFile: null,
  targetRole: '',
  track: 'frontend-engineer',
  companyName: '',
  jobDescriptionMode: 'text',
  jobDescriptionFile: null,
  jobDescriptionText: '',
  githubUrl: '',
  level: 'mid',
  format: 'mixed',
  durationMinutes: '30',
  focusCompetencies: ['Communication Clarity', 'Technical Depth'],
  inputMode: 'text',
};

const InterviewContext = createContext(null);

export function InterviewProvider({ children }) {
  const [setupConfig, setSetupConfig] = useState(DEFAULT_SETUP_CONFIG);
  const [activeSession, setActiveSession] = useState(null);
  const [answersById, setAnswersById] = useState({});
  const [scratchpad, setScratchpad] = useState('');

  const updateSetupConfig = useCallback((patch) => {
    setSetupConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSetupConfig = useCallback(() => {
    setSetupConfig(DEFAULT_SETUP_CONFIG);
  }, []);

  const startActiveSession = useCallback((session) => {
    setActiveSession(session);
    setAnswersById({});
    setScratchpad('');
  }, []);

  const saveAnswerDraft = useCallback((questionId, text, status = 'draft') => {
    setAnswersById((prev) => ({
      ...prev,
      [questionId]: {
        text,
        status,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const clearActiveSession = useCallback(() => {
    setActiveSession(null);
    setAnswersById({});
    setScratchpad('');
  }, []);

  const value = useMemo(
    () => ({
      setupConfig,
      updateSetupConfig,
      resetSetupConfig,
      activeSession,
      startActiveSession,
      answersById,
      saveAnswerDraft,
      scratchpad,
      setScratchpad,
      clearActiveSession,
    }),
    [
      setupConfig,
      updateSetupConfig,
      resetSetupConfig,
      activeSession,
      startActiveSession,
      answersById,
      saveAnswerDraft,
      scratchpad,
      clearActiveSession,
    ]
  );

  return <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>;
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used inside an InterviewProvider.');
  }
  return context;
}
