/**
 * Mock dashboard service aggregating session history, readiness metrics,
 * trend series, and targeted next-practice recommendations.
 */

import { MOCK_SESSIONS } from '../data/mockSessions';

const SESSIONS_STORAGE_KEY = 'prepforge_mock_sessions';

function simulateDelay(ms = 180) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function loadSessions() {
  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Use static mock baseline
  }
  return MOCK_SESSIONS;
}

export async function getDashboardOverview() {
  await simulateDelay();
  const sessions = loadSessions();
  const completed = sessions.filter((s) => s.status === 'completed');

  const averageScore =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, s) => sum + (s.overallScore || 0), 0) / completed.length
        )
      : 0;

  const totalMinutes = completed.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);

  const latestCompleted = completed[0] || null;
  const lowestCompetency = latestCompleted?.summary?.priorityGap || 'Trade-off Analysis';

  const trendData = [...completed]
    .slice(0, 6)
    .reverse()
    .map((s) => ({
      dateLabel: new Date(s.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      score: s.overallScore || 0,
      role: s.targetRole,
    }));

  const recommendation = {
    competency: lowestCompetency,
    currentScore:
      latestCompleted?.summary?.competencies?.find((c) => c.name === lowestCompetency)?.score ??
      72,
    targetTrack: latestCompleted?.track || 'frontend-engineer',
    rationale: `Your most recent evaluation showed ${lowestCompetency} as the highest-leverage area to strengthen before your next loop.`,
  };

  return {
    metrics: {
      averageScore,
      completedCount: completed.length,
      practiceMinutes: totalMinutes,
      primaryFocus: lowestCompetency,
    },
    trendData,
    competencies: latestCompleted?.summary?.competencies || [],
    sessions,
    recommendation,
  };
}
