import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function SkillsToImprove({ skills = [] }) {
  return (
    <section aria-labelledby="skills-improve-heading" className="space-y-3">
      <div>
        <h3 id="skills-improve-heading" className="text-base font-semibold text-ink">
          Skills to improve
        </h3>
        <p className="text-xs text-ink-secondary">
          Illustrative focus areas identified across recent practice responses.
        </p>
      </div>

      <Card padding="none">
        {skills.length === 0 ? (
          <div className="p-6 text-sm text-ink-secondary">
            Complete a mock interview to surface prioritized skill recommendations.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {skills.map((skill) => (
              <li key={skill.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{skill.name}</p>
                  <Badge tone={skill.tone || 'neutral'} size="sm">
                    {skill.priority}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {skill.explanation}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
}
