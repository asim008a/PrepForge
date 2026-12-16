import {
  DASHBOARD_RECOMMENDATIONS,
  DASHBOARD_SKILLS_TO_IMPROVE,
} from '../data/dashboardSamples';
import { readSessionStore } from './sessionStorage';

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildMetrics(sessions) {
  const completed = sessions.filter((item) => item.status === 'completed');
  const scored = completed.filter(
    (item) => item.overallScore !== null && item.overallScore !== undefined && Number.isFinite(item.overallScore)
  );
  const averageReadinessScore =
    scored.length > 0
      ? Math.round(
          scored.reduce((sum, item) => sum + Number(item.overallScore), 0) / scored.length
        )
      : 0;

  const totalDurationSeconds = sessions.reduce((sum, item) => {
    const secs = Number(item.durationSeconds || item.elapsedSeconds || 0);
    return sum + (Number.isFinite(secs) && secs > 0 ? secs : 0);
  }, 0);

  // Include baseline rehearsal time alongside tracked completed/active session durations
  const trackedHours = totalDurationSeconds / 3600;
  const preparationHours =
    sessions.length > 0 ? Number(Math.max(0.1, trackedHours).toFixed(1)) : 0;

  return {
    interviewsCompleted: completed.length,
    averageReadinessScore,
    preparationHours,
    skillsRequiringImprovement: sessions.length > 0 ? DASHBOARD_SKILLS_TO_IMPROVE.length : 0,
  };
}

export async function getDashboardOverview({
  simulateEmpty = false,
  simulateError = false,
} = {}) {
  await wait(240);

  if (simulateError) {
    throw new Error('Unable to load preparation workspace data. Please try again.');
  }

  if (simulateEmpty) {
    return {
      isSampleData: false,
      storageWarning: '',
      metrics: {
        interviewsCompleted: 0,
        averageReadinessScore: 0,
        preparationHours: 0,
        skillsRequiringImprovement: 0,
      },
      sessions: [],
      skillsToImprove: [],
      recommendations: DASHBOARD_RECOMMENDATIONS,
    };
  }

  const store = readSessionStore();
  const sessions = store.sessions;

  return {
    isSampleData: true,
    storageWarning: store.storageWarning,
    metrics: buildMetrics(sessions),
    sessions,
    skillsToImprove: sessions.length > 0 ? DASHBOARD_SKILLS_TO_IMPROVE : [],
    recommendations: DASHBOARD_RECOMMENDATIONS,
  };
}
