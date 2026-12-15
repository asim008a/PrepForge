/**
 * Pre-populated historical mock sessions and results for Dashboard & Results views.
 */

export const MOCK_SESSIONS = [
  {
    id: 'sess-104',
    targetRole: 'Senior Frontend Engineer',
    track: 'frontend-engineer',
    companyName: 'Linear',
    level: 'senior',
    format: 'mixed',
    durationMinutes: 30,
    date: '2026-12-12T16:30:00Z',
    status: 'completed',
    overallScore: 84,
    materialsUsed: {
      resumeFileName: 'alex_chen_resume.pdf',
      hasJobDescription: true,
      githubUrl: 'https://github.com/alexchen/studio-ui',
    },
    summary: {
      overview:
        'Strong architectural reasoning and crisp component boundary explanations. Tightening quantitative impact metrics in behavioral examples will raise senior-level signal.',
      topStrength: 'Component Architecture',
      priorityGap: 'Trade-off Analysis',
      competencies: [
        { name: 'Communication Clarity', score: 87, benchmark: 78 },
        { name: 'Technical Depth', score: 85, benchmark: 78 },
        { name: 'Component Architecture', score: 89, benchmark: 78 },
        { name: 'Trade-off Analysis', score: 75, benchmark: 78 },
      ],
    },
    evaluations: [
      {
        questionId: 'q-fe-1',
        prompt:
          'Walk through how you diagnose and resolve unnecessary re-renders in a data-heavy React workspace without prematurely wrapping every component in memo.',
        category: 'State & Rendering',
        answerText:
          'I start with React DevTools Profiler to verify which commits are slow, colocate rapidly changing state to leaf nodes, and use derived values rather than redundant effects.',
        score: 86,
        strengths: [
          'Prioritized measurement via Profiler before applying optimizations.',
          'Highlighted state colocation and derived state cleanly.',
        ],
        missedSignals: [
          'Could mention virtualization or selector granularity for large tabular datasets.',
        ],
        suggestedReframe:
          'Add one concrete example showing commit time before and after colocating state in a real list or table view.',
      },
      {
        questionId: 'q-beh-1',
        prompt:
          'Tell me about a time you pushed back on a technical or product requirement because of complexity or risk. How did you align on a path forward?',
        category: 'Technical Judgment',
        answerText:
          'We were asked to ship live collaborative editing in two weeks. I broke down the sync edge cases and proposed shipping optimistic single-editor drafts first with clear telemetry.',
        score: 82,
        strengths: ['Framed pushback constructively with a scoped alternative.'],
        missedSignals: ['State the final adoption or reliability metric after the phased launch.'],
        suggestedReframe:
          'Close with the exact reliability outcome and how the phased release unblocked the team on schedule.',
      },
    ],
  },
  {
    id: 'sess-103',
    targetRole: 'Frontend Engineer',
    track: 'frontend-engineer',
    companyName: 'Stripe',
    level: 'mid',
    format: 'technical',
    durationMinutes: 15,
    date: '2026-12-08T11:15:00Z',
    status: 'completed',
    overallScore: 78,
    materialsUsed: {
      resumeFileName: 'alex_chen_resume.pdf',
      hasJobDescription: true,
      githubUrl: '',
    },
    summary: {
      overview:
        'Clear understanding of form accessibility and validation flow. Expand on error recovery edge cases under flaky networks.',
      topStrength: 'Communication Clarity',
      priorityGap: 'Technical Depth',
      competencies: [
        { name: 'Communication Clarity', score: 82, benchmark: 75 },
        { name: 'Technical Depth', score: 74, benchmark: 75 },
        { name: 'Accessibility', score: 81, benchmark: 75 },
        { name: 'Trade-off Analysis', score: 76, benchmark: 75 },
      ],
    },
    evaluations: [],
  },
  {
    id: 'sess-102',
    targetRole: 'Full-Stack Engineer',
    track: 'fullstack-engineer',
    companyName: '',
    level: 'mid',
    format: 'system-design',
    durationMinutes: 30,
    date: '2026-12-03T18:00:00Z',
    status: 'completed',
    overallScore: 72,
    materialsUsed: {
      resumeFileName: 'alex_chen_resume.pdf',
      hasJobDescription: false,
      githubUrl: '',
    },
    summary: {
      overview:
        'Solid end-to-end API contract intuition; spend more time comparing database indexing and failure-mode trade-offs.',
      topStrength: 'System Integration',
      priorityGap: 'Trade-off Analysis',
      competencies: [
        { name: 'Communication Clarity', score: 76, benchmark: 75 },
        { name: 'System Integration', score: 79, benchmark: 75 },
        { name: 'Technical Depth', score: 70, benchmark: 75 },
        { name: 'Trade-off Analysis', score: 64, benchmark: 75 },
      ],
    },
    evaluations: [],
  },
  {
    id: 'sess-101',
    targetRole: 'Frontend Engineer',
    track: 'frontend-engineer',
    companyName: 'Vercel',
    level: 'mid',
    format: 'behavioral',
    durationMinutes: 15,
    date: '2026-11-26T09:45:00Z',
    status: 'completed',
    overallScore: 68,
    materialsUsed: {
      resumeFileName: 'alex_chen_resume.pdf',
      hasJobDescription: false,
      githubUrl: '',
    },
    summary: {
      overview:
        'Authentic examples with good ownership tone; structure answers tighter around measurable impact.',
      topStrength: 'Communication Clarity',
      priorityGap: 'STAR Framing',
      competencies: [
        { name: 'Communication Clarity', score: 74, benchmark: 75 },
        { name: 'STAR Framing', score: 63, benchmark: 75 },
        { name: 'Problem Solving', score: 69, benchmark: 75 },
      ],
    },
    evaluations: [],
  },
];
