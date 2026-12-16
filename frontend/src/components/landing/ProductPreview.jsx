import { useState } from 'react';
import { CheckCircle2, AlertCircle, BookOpen } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';
import { ProgressBar } from '../ui/ProgressBar';

export function ProductPreview({ tracks = [] }) {
  const [activeTrackId, setActiveTrackId] = useState(tracks[0]?.id || 'frontend');

  const tabItems = tracks.map((track) => ({
    id: track.id,
    label: track.label,
    badge: track.badge,
    content: (
      <Card padding="none" className="overflow-hidden">
        <div className="grid gap-4 border-b border-border bg-canvas/60 px-6 py-4 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-5">
            <p className="text-xs text-ink-muted">Target role dossier</p>
            <p className="mt-0.5 text-base font-semibold text-ink">{track.roleTitle}</p>
          </div>

          <div className="sm:col-span-4">
            <ProgressBar
              label="Resume-JD alignment"
              value={track.alignmentScore}
              tone="cobalt"
              showValue
            />
          </div>

          <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
            <div className="sm:text-right">
              <p className="text-xs text-ink-muted">Mock readiness</p>
              <p className="font-mono text-sm font-semibold text-ink tabular-nums">
                {track.readinessScore} / 100
              </p>
            </div>
            <Badge tone={track.readinessScore >= 80 ? 'emerald' : 'cobalt'}>
              {track.readinessLabel}
            </Badge>
          </div>
        </div>

        <div className="grid divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="space-y-6 p-6 lg:col-span-5">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                <span>Matched skills</span>
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {track.matchedSkills.map((skill) => (
                  <Badge key={skill} tone="emerald" size="md">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <AlertCircle className="h-4 w-4 text-warning" aria-hidden="true" />
                <span>Skills requiring improvement</span>
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {track.improvementSkills.map((skill) => (
                  <Badge key={skill} tone="amber" size="md">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 lg:col-span-7">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Suggested preparation topics</span>
              </h3>
              <ul className="mt-3 divide-y divide-border rounded-lg border border-border">
                {track.suggestedTopics.map((item) => (
                  <li
                    key={item.topic}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm"
                  >
                    <span className="text-ink">{item.topic}</span>
                    <Badge tone="neutral">{item.priority}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-surface-muted/60 p-4">
              <p className="text-xs font-medium text-ink-muted">
                Illustrative interview prompt
              </p>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-ink">
                {track.samplePrompt}
              </p>
            </div>
          </div>
        </div>
      </Card>
    ),
  }));

  return (
    <section
      id="tracks"
      aria-labelledby="preview-heading"
      className="scroll-mt-20 border-t border-border bg-surface py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="preview-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[28px]"
            >
              See how PrepForge structures your readiness.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Inspect a sample candidate dossier across engineering tracks before starting your
              first session.
            </p>
          </div>
          <Badge tone="neutral" size="md">
            Illustrative sample data
          </Badge>
        </div>

        <div className="mt-8">
          <Tabs
            ariaLabel="Sample role track dossiers"
            activeId={activeTrackId}
            onChange={setActiveTrackId}
            items={tabItems}
          />
        </div>
      </div>
    </section>
  );
}
