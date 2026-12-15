/**
 * Static mock role tracks, experience levels, interview formats, durations,
 * focus competencies, and landing sample previews.
 */

export const ROLE_TRACKS = [
  {
    id: 'frontend-engineer',
    label: 'Frontend Engineer',
    defaultTitle: 'Frontend Engineer',
    description: 'UI architecture, state management, browser performance, and accessibility.',
    competencies: ['Component Architecture', 'State & Rendering', 'Accessibility', 'Communication Clarity'],
  },
  {
    id: 'backend-engineer',
    label: 'Backend Engineer',
    defaultTitle: 'Backend Engineer',
    description: 'API design, data modeling, concurrency, caching, and service reliability.',
    competencies: ['API Design', 'Data Modeling', 'Reliability & Scale', 'Trade-off Analysis'],
  },
  {
    id: 'fullstack-engineer',
    label: 'Full-Stack Engineer',
    defaultTitle: 'Full-Stack Engineer',
    description: 'End-to-end feature delivery, schema design, contracts, and product judgment.',
    competencies: ['System Integration', 'Technical Depth', 'Communication Clarity', 'Trade-off Analysis'],
  },
  {
    id: 'product-manager',
    label: 'Product Manager',
    defaultTitle: 'Product Manager',
    description: 'Prioritization frameworks, metric definition, stakeholder alignment, and strategy.',
    competencies: ['Product Sense', 'Metric Framing', 'STAR Framing', 'Communication Clarity'],
  },
  {
    id: 'data-analyst',
    label: 'Data Analyst',
    defaultTitle: 'Data Analyst',
    description: 'SQL reasoning, experimentation, root-cause diagnosis, and executive storytelling.',
    competencies: ['Analytical Rigor', 'Experimentation', 'Communication Clarity', 'Problem Solving'],
  },
];

export const EXPERIENCE_LEVELS = [
  { value: 'entry', label: 'Entry / New Grad', description: '0–2 years · Core fundamentals & clarity' },
  { value: 'mid', label: 'Mid-Level', description: '2–5 years · Ownership & practical trade-offs' },
  { value: 'senior', label: 'Senior', description: '5–8 years · Architecture, scale & leadership' },
  { value: 'staff', label: 'Staff / Principal', description: '8+ years · Cross-team strategy & system bets' },
];

export const INTERVIEW_FORMATS = [
  { value: 'mixed', label: 'Mixed Loop', description: 'Balanced technical + behavioral prompts' },
  { value: 'technical', label: 'Technical Concepts', description: 'Deep-dive implementation & debugging' },
  { value: 'system-design', label: 'System Design', description: 'Architecture, boundaries & trade-offs' },
  { value: 'behavioral', label: 'Behavioral', description: 'STAR stories, conflict & leadership' },
];

export const DURATION_OPTIONS = [
  { value: '15', label: '15 min', questionCount: 3, description: '3 focused prompts' },
  { value: '30', label: '30 min', questionCount: 5, description: '5 standard prompts' },
  { value: '45', label: '45 min', questionCount: 7, description: '7 full-loop prompts' },
];

export const FOCUS_COMPETENCIES = [
  { value: 'Communication Clarity', label: 'Communication Clarity' },
  { value: 'Technical Depth', label: 'Technical Depth' },
  { value: 'Architecture', label: 'Architecture' },
  { value: 'STAR Framing', label: 'STAR Framing' },
  { value: 'Trade-off Analysis', label: 'Trade-off Analysis' },
  { value: 'Problem Solving', label: 'Problem Solving' },
];
