/**
 * Static illustrative sample data for the public Landing Page.
 * Strictly for Phase 3A visual demonstration; not connected to backend analysis.
 */

export const HERO_PREVIEW_SAMPLE = {
  candidateName: 'Alex Chen',
  resumeFileName: 'alex_chen_resume.pdf',
  resumeStatus: 'Resume indexed',
  targetRole: 'Senior Frontend Engineer',
  overallProgress: 76,
  alignments: [
    { label: 'React & State Architecture', value: 88, tone: 'emerald' },
    { label: 'Accessibility & Form Semantics', value: 82, tone: 'cobalt' },
    { label: 'System Design Trade-offs', value: 64, tone: 'amber' },
  ],
};

export const WORKFLOW_STEPS = [
  {
    step: '01',
    iconName: 'file-text',
    title: 'Upload your resume',
    description: 'Attach a PDF or DOCX resume to ground preparation in your actual experience and projects.',
  },
  {
    step: '02',
    iconName: 'target',
    title: 'Add your target role and job description',
    description: 'Select your role track and optionally include a job description or company name for context.',
  },
  {
    step: '03',
    iconName: 'git-branch',
    title: 'Connect your GitHub project',
    description: 'Reference a public repository URL so technical prompts reflect real architecture decisions.',
  },
  {
    step: '04',
    iconName: 'mic',
    title: 'Practice with personalized preparation',
    description: 'Rehearse focused questions in a distraction-free room and review structured rubric feedback.',
  },
];

export const CAPABILITIES_DATA = {
  contextPillars: [
    {
      title: 'Resume intelligence',
      description: 'Understand your skills, experience, projects, and technical strengths.',
    },
    {
      title: 'Job description alignment',
      description: 'Identify matching skills, missing requirements, and areas that need attention.',
    },
  ],
  githubPillar: {
    title: 'GitHub project insights',
    description: 'Use your actual projects as context for technical interview preparation.',
    meta: 'Repository architecture · Dependencies · Implementation trade-offs',
  },
  practicePillar: {
    title: 'AI mock interviews',
    description: 'Practice role-specific questions and receive structured feedback.',
    detail: 'Timed prompts with optional hints, response drafting, and rubric scoring.',
  },
  insightPillars: [
    {
      title: 'Performance insights',
      description: 'Understand weak areas and track improvements over time.',
    },
    {
      title: 'Focused preparation',
      description: 'Prioritize what matters instead of studying everything randomly.',
    },
  ],
};

export const PRODUCT_PREVIEW_TRACKS = [
  {
    id: 'frontend',
    label: 'Frontend Engineer',
    badge: '82% match',
    roleTitle: 'Senior Frontend Engineer',
    alignmentScore: 82,
    readinessScore: 78,
    readinessLabel: 'Solid foundation',
    matchedSkills: [
      'React component architecture',
      'Client-side state & caching',
      'WCAG keyboard accessibility',
      'Tailwind CSS design systems',
    ],
    improvementSkills: [
      'Large-list virtualization',
      'Performance profiling metrics',
      'Cross-origin cache invalidation',
    ],
    suggestedTopics: [
      { topic: 'Measuring React commit bottlenecks before memoizing', priority: 'High priority' },
      { topic: 'Accessible multi-step upload validation and recovery', priority: 'Recommended' },
      { topic: 'Framing architectural trade-offs with measurable outcomes', priority: 'Calibration' },
    ],
    samplePrompt:
      'Walk through how you diagnose and resolve unnecessary re-renders in a data-heavy React workspace without prematurely wrapping every component in memo.',
  },
  {
    id: 'backend',
    label: 'Backend Engineer',
    badge: '76% match',
    roleTitle: 'Backend API Engineer',
    alignmentScore: 76,
    readinessScore: 74,
    readinessLabel: 'Solid foundation',
    matchedSkills: [
      'Python & FastAPI endpoints',
      'REST contract validation',
      'Document queue workflows',
      'Structured error handling',
    ],
    improvementSkills: [
      'Idempotency key storage',
      'MongoDB compound indexing',
      'Backpressure under spike load',
    ],
    suggestedTopics: [
      { topic: 'Designing idempotent submission endpoints for flaky clients', priority: 'High priority' },
      { topic: 'Decoupling PDF/DOCX extraction from request latency', priority: 'Recommended' },
      { topic: 'Quantifying P95 latency improvements in system stories', priority: 'Calibration' },
    ],
    samplePrompt:
      'Your service parses uploaded PDFs synchronously and request latencies are spiking under load. How do you redesign the pipeline?',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Engineer',
    badge: '84% match',
    roleTitle: 'Full-Stack Product Engineer',
    alignmentScore: 84,
    readinessScore: 81,
    readinessLabel: 'Strong readiness',
    matchedSkills: [
      'React + FastAPI integration',
      'End-to-end form validation',
      'Authentication boundary design',
      'Responsive workspace layouts',
    ],
    improvementSkills: [
      'Zero-downtime schema evolution',
      'Optimistic rollback UX',
    ],
    suggestedTopics: [
      { topic: 'Evolving API contracts safely across independent deploys', priority: 'High priority' },
      { topic: 'Handling partial failures across client and worker queues', priority: 'Recommended' },
      { topic: 'Balancing delivery speed against long-term maintainability', priority: 'Calibration' },
    ],
    samplePrompt:
      'Explain how you evolve a shared API payload between a React client and a FastAPI backend without breaking active sessions.',
  },
];

export const CONNECTED_PREPARATION_DATA = {
  heading: 'Your preparation. Connected.',
  description:
    'Bring together the signals that define your technical profile and turn them into a focused interview preparation experience.',
  inputs: [
    {
      id: 'resume',
      iconName: 'file-text',
      title: 'Resume',
      description: 'Understand your technical skills, experience, education, and projects.',
      signals: 'Skills · Experience · Education · Projects',
    },
    {
      id: 'target-role',
      iconName: 'target',
      title: 'Target role',
      description: 'Identify the skills and expectations relevant to the position you want.',
      signals: 'Role track · Level · Core expectations',
    },
    {
      id: 'github-projects',
      iconName: 'git-branch',
      title: 'GitHub projects',
      description:
        'Connect your actual development work to potential technical interview discussions.',
      signals: 'Repositories · Architecture · Trade-offs',
    },
  ],
  output: {
    badge: 'Combined output',
    title: 'Personalized interview preparation',
    description:
      'Role-calibrated prompts, project-grounded follow-ups, and structured rubric evaluation tailored to your profile.',
    highlights: [
      'Role-aligned question mix',
      'Project-specific technical probes',
      'Actionable rubric feedback',
    ],
  },
};
