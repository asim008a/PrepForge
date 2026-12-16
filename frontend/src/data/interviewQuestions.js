/**
 * Curated Phase 5A mock technical interview questions.
 * Structured with role tags so role-specific sets can be added in later phases.
 */

export const INTERVIEW_QUESTIONS = [
  {
    id: 'iq-js-1',
    question:
      'Explain how closures work in JavaScript and walk through a practical scenario where a stale closure causes a subtle bug.',
    category: 'JavaScript fundamentals',
    difficulty: 'easy',
    roles: ['all', 'frontend-engineer', 'fullstack-engineer'],
    context: `function createCounter() {
  let count = 0;
  return () => ++count;
}`,
    keywords: ['closure', 'lexical', 'scope', 'reference', 'stale', 'effect'],
    sampleReframe:
      'Define lexical scope retention clearly, contrast capturing a binding vs. a primitive snapshot, and explain how dependency arrays or functional updates avoid stale state.',
  },
  {
    id: 'iq-html-css-1',
    question:
      'How do you structure an interactive form and custom modal dialog so keyboard-only and screen-reader users can navigate without friction?',
    category: 'HTML/CSS',
    difficulty: 'easy',
    roles: ['all', 'frontend-engineer', 'fullstack-engineer'],
    context:
      'Focus on semantic landmarks, label associations, focus management, and visible focus indicators.',
    keywords: ['label', 'aria', 'focus', 'semantic', 'escape', 'keyboard'],
    sampleReframe:
      'Reference native button/label elements first, aria-describedby for errors, focus trapping with Escape dismissal on dialogs, and restoring focus on close.',
  },
  {
    id: 'iq-react-1',
    question:
      'Walk through how you diagnose and resolve unnecessary re-renders in a data-heavy React workspace without wrapping every component in memo.',
    category: 'React',
    difficulty: 'medium',
    roles: ['all', 'frontend-engineer', 'fullstack-engineer'],
    context:
      'Consider a page containing a filter bar, live timer, and a 50-row table that lags on every keystroke.',
    keywords: ['profiler', 'colocation', 'derived', 'memo', 'state', 'render'],
    sampleReframe:
      'Measure with React DevTools Profiler first, colocate fast-changing state to leaf components, derive values during render, and isolate volatile timers from heavy subtrees.',
  },
  {
    id: 'iq-rest-1',
    question:
      'How would you design an idempotent POST endpoint for submitting interview responses over unreliable mobile networks?',
    category: 'REST APIs',
    difficulty: 'medium',
    roles: ['all', 'backend-engineer', 'fullstack-engineer'],
    context:
      'Clients may retry the same submission automatically after a gateway timeout.',
    keywords: ['idempotency', 'key', 'retry', 'status', 'atomic', 'transaction'],
    sampleReframe:
      'Require a client-generated idempotency key stored atomically alongside the submission result so safe retries return the original response without duplicate records.',
  },
  {
    id: 'iq-node-1',
    question:
      'Explain how Node.js handles non-blocking I/O on the event loop and what happens if CPU-heavy synchronous parsing runs on a request thread.',
    category: 'Node.js',
    difficulty: 'medium',
    roles: ['all', 'backend-engineer', 'fullstack-engineer'],
    context: `// Example: synchronous parsing inside an HTTP handler
const parsed = parseLargeDocumentSync(buffer);
res.json({ parsed });`,
    keywords: ['event loop', 'non-blocking', 'worker', 'queue', 'latency', 'async'],
    sampleReframe:
      'Contrast libuv async I/O delegation with single-threaded JS execution, explain event-loop starvation, and propose offloading CPU-bound parsing to worker threads or a background queue.',
  },
  {
    id: 'iq-db-1',
    question:
      'When designing a MongoDB collection for interview sessions and evaluations, how do you decide between embedding evaluation items versus referencing a separate collection?',
    category: 'Databases',
    difficulty: 'hard',
    roles: ['all', 'backend-engineer', 'fullstack-engineer', 'data-analyst'],
    context:
      'Each session stores metadata, 5–12 questions, candidate answers, and rubric evaluations queried by candidate and date.',
    keywords: ['embed', 'reference', 'index', 'growth', 'query', 'trade-off'],
    sampleReframe:
      'Evaluate bounded document growth, read-pattern locality, and compound index selectivity (candidateId + createdAt) to justify embedding bounded evaluations vs. splitting high-churn artifacts.',
  },
  {
    id: 'iq-oop-1',
    question:
      'Why do teams often prefer composition and explicit interfaces over deep inheritance hierarchies when building modular application services?',
    category: 'OOP',
    difficulty: 'medium',
    roles: ['all', 'backend-engineer', 'fullstack-engineer', 'frontend-engineer'],
    context:
      'Think about swapping a mock evaluation provider for a live cloud AI provider without rewriting callers.',
    keywords: ['composition', 'interface', 'coupling', 'dependency', 'testable', 'contract'],
    sampleReframe:
      'Explain fragile base-class coupling, show how dependency inversion around small contracts enables swapping mock and production adapters, and highlight easier unit testing.',
  },
  {
    id: 'iq-algo-1',
    question:
      'Design a sliding-window rate limiter that allows at most K requests per user in any rolling T-second interval. Analyze time and memory complexity.',
    category: 'Problem solving',
    difficulty: 'hard',
    roles: ['all', 'backend-engineer', 'fullstack-engineer', 'frontend-engineer', 'data-analyst'],
    context:
      'Compare a timestamp queue per user against an approximate sliding-window counter.',
    keywords: ['sliding window', 'queue', 'complexity', 'memory', 'trade-off', 'o(1)'],
    sampleReframe:
      'Walk through pruning expired timestamps from a deque (amortized O(1) time, O(K) memory per active user), then contrast with fixed-bucket counters when memory must stay O(1) per user.',
  },
];
