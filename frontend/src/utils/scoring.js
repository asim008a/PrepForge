/**
 * Deterministic mock rubric evaluator for Phase 1.
 * Produces structured, repeatable question scores and feedback from submitted answers
 * without calling any external AI API.
 */

const STRUCTURE_SIGNALS = [
  'because',
  'therefore',
  'first',
  'second',
  'result',
  'impact',
  'metric',
  'trade-off',
  'tradeoff',
  'context',
  'decision',
  'measured',
];

/**
 * Evaluates a single submitted answer deterministically based on length,
 * structured reasoning cues, and target keywords.
 * @param {{
 *   question: { id: string, prompt: string, category: string, keywords?: string[], sampleReframe?: string },
 *   answerText?: string,
 * }} params
 */
export function evaluateMockAnswer({ question, answerText = '' }) {
  const normalized = answerText.trim();
  const lower = normalized.toLowerCase();
  const wordCount = normalized ? normalized.split(/\s+/).length : 0;

  if (wordCount === 0) {
    return {
      questionId: question.id,
      prompt: question.prompt,
      category: question.category,
      answerText: '',
      score: 0,
      strengths: [],
      missedSignals: ['No response was submitted for this prompt.'],
      suggestedReframe:
        question.sampleReframe ||
        'Open with a one-sentence summary of your approach, walk through two concrete decisions, and close with measurable impact.',
    };
  }

  const keywords = question.keywords || [];
  const matchedKeywords = keywords.filter((kw) => lower.includes(kw.toLowerCase()));
  const structureHits = STRUCTURE_SIGNALS.filter((sig) => lower.includes(sig));

  const depthScore = Math.min(35, Math.round((wordCount / 90) * 35));
  const keywordRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0.65;
  const relevanceScore = Math.round(keywordRatio * 35);
  const clarityScore = Math.min(30, 14 + structureHits.length * 4);
  const totalScore = Math.min(96, Math.max(42, depthScore + relevanceScore + clarityScore));

  const strengths = [];
  if (wordCount >= 45) {
    strengths.push('Provided sufficient context and concrete detail rather than a surface-level summary.');
  } else {
    strengths.push('Concise framing that stays directly focused on the core prompt.');
  }

  if (matchedKeywords.length > 0) {
    strengths.push(`Addressed key domain concepts (${matchedKeywords.slice(0, 3).join(', ')}).`);
  }

  if (structureHits.length >= 2) {
    strengths.push('Used explicit reasoning transitions and cause-and-effect framing.');
  }

  const missedSignals = [];
  const missingKeywords = keywords.filter((kw) => !lower.includes(kw.toLowerCase()));
  if (missingKeywords.length > 0) {
    missedSignals.push(
      `Consider explicitly addressing ${missingKeywords.slice(0, 2).join(' and ')} to strengthen technical depth.`
    );
  }
  if (wordCount < 35) {
    missedSignals.push('Expand with one specific example or measurable outcome to substantiate your answer.');
  }
  if (structureHits.length === 0) {
    missedSignals.push('State trade-offs or constraints explicitly before concluding.');
  }
  if (missedSignals.length === 0) {
    missedSignals.push('Quantifying baseline vs. final metrics further would make the impact unmistakable.');
  }

  return {
    questionId: question.id,
    prompt: question.prompt,
    category: question.category,
    answerText: normalized,
    score: totalScore,
    strengths,
    missedSignals,
    suggestedReframe:
      question.sampleReframe ||
      'Lead with the primary constraint, explain why you chose this architecture over alternatives, and end with the observable outcome.',
  };
}

/**
 * Aggregates question evaluations into an overall session score and competency breakdown.
 * @param {Array<{ score: number, category: string }>} evaluations
 * @param {string[]} focusCompetencies
 */
export function summarizeSessionEvaluations(evaluations = [], focusCompetencies = []) {
  const answered = evaluations.filter((item) => item.score > 0);
  const baseAverage =
    evaluations.length > 0
      ? Math.round(evaluations.reduce((sum, item) => sum + item.score, 0) / evaluations.length)
      : 0;

  const competencyLabels =
    focusCompetencies.length > 0
      ? focusCompetencies
      : ['Communication Clarity', 'Technical Depth', 'Structured Framing', 'Trade-off Analysis'];

  const competencies = competencyLabels.map((name, index) => {
    const offset = ((index % 3) - 1) * 4;
    const score = answered.length === 0 ? 0 : Math.min(98, Math.max(38, baseAverage + offset));
    return {
      name,
      score,
      benchmark: 78,
    };
  });

  const sortedCompetencies = [...competencies].sort((a, b) => b.score - a.score);
  const topStrength = sortedCompetencies[0]?.name || 'Communication Clarity';
  const priorityGap = sortedCompetencies[sortedCompetencies.length - 1]?.name || 'Trade-off Analysis';

  return {
    overallScore: baseAverage,
    competencies,
    topStrength,
    priorityGap,
    overview:
      answered.length === 0
        ? 'No responses were recorded in this session. Complete at least one prompt to generate diagnostic feedback.'
        : `Completed ${answered.length} of ${evaluations.length} prompts with an overall readiness score of ${baseAverage}/100. Strongest signal appeared in ${topStrength}; focus next on ${priorityGap}.`,
  };
}
