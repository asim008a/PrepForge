/**
 * Curated mock question bank used by interviewService in Phase 1.
 * Includes category tags, hints, rubric keywords, and sample reframings.
 */

export const QUESTION_BANK = [
  {
    id: 'q-fe-1',
    track: 'frontend-engineer',
    format: 'technical',
    category: 'State & Rendering',
    prompt:
      'Walk through how you diagnose and resolve unnecessary re-renders in a data-heavy React workspace without prematurely wrapping every component in memo.',
    hint: 'Discuss profiling first, state colocation, derived state, and separating fast-changing state from stable trees.',
    keywords: ['profiler', 'colocation', 'derived', 'memo', 'state', 'render'],
    sampleReframe:
      'Start with React DevTools Profiler to identify the actual commit bottleneck, move fast-changing state closer to leaf components, and reserve memoization for verified expensive subtrees.',
  },
  {
    id: 'q-fe-2',
    track: 'frontend-engineer',
    format: 'system-design',
    category: 'Frontend Architecture',
    prompt:
      'How would you structure client-side validation, upload state, and async error recovery for a multi-step document intake flow?',
    hint: 'Cover optimistic vs. validated transitions, explicit field errors, cancellation, and preserving user drafts.',
    keywords: ['validation', 'draft', 'error', 'accessible', 'state', 'recovery'],
    sampleReframe:
      'Separate pure validation rules from presentation, persist partial drafts locally, and surface field-scoped aria-described errors rather than blocking the entire form silently.',
  },
  {
    id: 'q-be-1',
    track: 'backend-engineer',
    format: 'technical',
    category: 'API & Data Design',
    prompt:
      'How do you design an idempotent job submission endpoint when clients may retry requests over unreliable networks?',
    hint: 'Mention idempotency keys, atomic persistence checks, status codes, and retry boundaries.',
    keywords: ['idempotency', 'retry', 'key', 'atomic', 'status', 'transaction'],
    sampleReframe:
      'Require a client-generated idempotency key stored with a unique constraint and response snapshot so retries return the original outcome safely.',
  },
  {
    id: 'q-be-2',
    track: 'backend-engineer',
    format: 'system-design',
    category: 'Reliability & Scale',
    prompt:
      'Your service parses uploaded PDFs synchronously and request latencies are spiking under load. How do you redesign the pipeline?',
    hint: 'Contrast synchronous vs. queue-backed async processing, status polling/webhooks, and backpressure.',
    keywords: ['queue', 'async', 'worker', 'timeout', 'backpressure', 'status'],
    sampleReframe:
      'Decouple upload acceptance from heavy parsing via an async job queue, return a 202 tracking ID immediately, and enforce size/rate limits at the edge.',
  },
  {
    id: 'q-fs-1',
    track: 'fullstack-engineer',
    format: 'system-design',
    category: 'API Contracts',
    prompt:
      'Explain how you evolve a shared API payload between a React client and a FastAPI backend without breaking active sessions.',
    hint: 'Cover additive changes, schema versioning, defensive defaults, and rollout order.',
    keywords: ['backward', 'version', 'contract', 'additive', 'schema', 'deploy'],
    sampleReframe:
      'Prefer additive backward-compatible fields first, deploy the backend before frontend consumers depend on new properties, and deprecate legacy keys cleanly.',
  },
  {
    id: 'q-beh-1',
    track: 'all',
    format: 'behavioral',
    category: 'Technical Judgment',
    prompt:
      'Tell me about a time you pushed back on a technical or product requirement because of complexity or risk. How did you align on a path forward?',
    hint: 'Use STAR framing: clarify the constraint, show how you quantified trade-offs, and highlight the measurable outcome.',
    keywords: ['trade-off', 'constraint', 'aligned', 'metric', 'risk', 'result'],
    sampleReframe:
      'Frame the disagreement around shared user/reliability goals, present two scoped options with explicit trade-offs, and confirm alignment with measurable results.',
  },
  {
    id: 'q-beh-2',
    track: 'all',
    format: 'behavioral',
    category: 'Ownership & Debugging',
    prompt:
      'Describe a high-stakes bug or production incident you owned end to end. What changed afterward to prevent recurrence?',
    hint: 'Focus on diagnosis speed, communication with stakeholders, root cause, and systemic safeguard.',
    keywords: ['root cause', 'incident', 'monitoring', 'fix', 'prevent', 'communication'],
    sampleReframe:
      'Summarize the user impact first, explain how you isolated the root cause under pressure, and close with the automated test or guardrail added permanently.',
  },
  {
    id: 'q-pm-1',
    track: 'product-manager',
    format: 'behavioral',
    category: 'Product Prioritization',
    prompt:
      'How would you decide whether to invest next quarter in onboarding completion or power-user workflow depth?',
    hint: 'Connect funnel diagnostics, retention impact, engineering cost, and reversible validation.',
    keywords: ['funnel', 'retention', 'segment', 'metric', 'experiment', 'impact'],
    sampleReframe:
      'Anchor on where overall activation leaks today, compare expected retention lift per engineering week, and validate assumptions with a scoped experiment.',
  },
  {
    id: 'q-da-1',
    track: 'data-analyst',
    format: 'technical',
    category: 'Root-Cause Analysis',
    prompt:
      'Weekly session completion dropped 12% after a UI release. Walk through your structured investigation plan.',
    hint: 'Check instrumentation first, segment by platform/cohort, isolate step-level drop-offs, and verify external seasonality.',
    keywords: ['instrumentation', 'segment', 'cohort', 'funnel', 'release', 'baseline'],
    sampleReframe:
      'Verify tracking integrity before assuming user behavior shifted, then slice the funnel by client version, device, and user cohort to isolate the regression.',
  },
];
