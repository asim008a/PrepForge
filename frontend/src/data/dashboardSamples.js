/**
 * Illustrative mock data for Phase 4A Dashboard.
 * Clearly labeled as sample workspace data; not connected to live analytics or AI.
 */

export const DASHBOARD_SAMPLE_SESSIONS = [
  {
    id: 'sess-104',
    targetRole: 'Frontend Developer',
    track: 'frontend-engineer',
    companyName: 'Linear',
    durationMinutes: 30,
    date: '2026-12-12T16:30:00Z',
    status: 'completed',
    overallScore: 84,
  },
  {
    id: 'sess-103',
    targetRole: 'Backend Developer',
    track: 'backend-engineer',
    companyName: 'Stripe',
    durationMinutes: 30,
    date: '2026-12-08T11:15:00Z',
    status: 'completed',
    overallScore: 78,
  },
  {
    id: 'sess-102',
    targetRole: 'Full-Stack Developer',
    track: 'fullstack-engineer',
    companyName: 'Vercel',
    durationMinutes: 30,
    date: '2026-12-03T18:00:00Z',
    status: 'completed',
    overallScore: 71,
  },
];

export const DASHBOARD_SKILLS_TO_IMPROVE = [
  {
    id: 'dsa',
    name: 'Data Structures and Algorithms',
    priority: 'High priority',
    tone: 'amber',
    explanation:
      'Practice articulating time-space trade-offs before writing solution steps under timed constraints.',
  },
  {
    id: 'system-design',
    name: 'System Design',
    priority: 'High priority',
    tone: 'amber',
    explanation:
      'Clarify capacity assumptions, failure modes, and data boundaries earlier in architecture answers.',
  },
  {
    id: 'db-optimization',
    name: 'Database Optimization',
    priority: 'Medium priority',
    tone: 'cobalt',
    explanation:
      'Review compound index selection, query plans, and read-vs-write amplification patterns.',
  },
  {
    id: 'communication',
    name: 'Communication and Explanation',
    priority: 'Calibration',
    tone: 'neutral',
    explanation:
      'Lead answers with a concise summary sentence and close with measurable project outcomes.',
  },
];

export const DASHBOARD_RECOMMENDATIONS = [
  {
    id: 'weak-concepts',
    title: 'Practice weak technical concepts',
    description: 'Focus on algorithm complexity and caching trade-offs before your next full loop.',
    tip: 'Review big-O boundaries, hash-index trade-offs, and failure isolation patterns for 20 minutes prior to a timed mock.',
    actionType: 'guidance',
  },
  {
    id: 'github-review',
    title: 'Review your GitHub projects',
    description: 'Prepare concise explanations for architecture choices in your recent repositories.',
    tip: 'Pick one flagship repository and prepare a 90-second walkthrough covering stack choices, bottlenecks, and one decision you would revise.',
    actionType: 'guidance',
  },
  {
    id: 'new-mock',
    title: 'Start another mock interview',
    description: 'Configure a role-specific session with your resume and optional target context.',
    actionLabel: 'Start another mock interview',
    to: '/setup',
    actionType: 'route',
  },
];
