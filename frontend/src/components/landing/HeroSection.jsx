import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { FileCheck2, Target } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

export function HeroSection({ previewSample, onExploreWorkflow }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-primary">
            AI-POWERED INTERVIEW PREPARATION
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] leading-[1.1] text-ink sm:text-4xl lg:text-[44px]"
          >
            Prepare smarter. Interview with confidence.
          </h1>

          <p className="mt-5 max-w-[56ch] text-base leading-[1.65] text-ink-secondary">
            Turn your resume, target role, job description, and GitHub projects into a focused
            interview preparation experience built around your strengths and skill gaps.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register" variant="primary" size="lg">
              Start preparing
            </Button>
            <Button variant="secondary" size="lg" onClick={onExploreWorkflow}>
              Explore how it works
            </Button>
          </div>
        </div>

        <motion.div
          className="lg:col-span-6"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Card
            padding="none"
            aria-label="Illustrative candidate preparation summary"
            header={
              <div className="flex flex-wrap items-center justify-between gap-2 bg-canvas/50">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-ink">
                    <FileCheck2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {previewSample.candidateName}
                    </p>
                    <p className="text-xs text-ink-muted">Candidate preparation brief</p>
                  </div>
                </div>
                <Badge tone="cobalt" size="sm">
                  Sample preview
                </Badge>
              </div>
            }
            footer={
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-ink-secondary">
                  Preparation progress
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-28 sm:w-36">
                    <ProgressBar
                      value={previewSample.overallProgress}
                      label="Preparation progress"
                      tone="cobalt"
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-ink tabular-nums">
                    {previewSample.overallProgress}%
                  </span>
                </div>
              </div>
            }
          >
            <div className="space-y-5">
              <div className="grid gap-3 rounded-lg border border-border bg-canvas/60 p-3.5 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Resume status</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="truncate font-mono text-xs font-medium text-ink">
                      {previewSample.resumeFileName}
                    </span>
                    <Badge tone="emerald" size="sm">
                      {previewSample.resumeStatus}
                    </Badge>
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Target role</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink">
                    <Target className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{previewSample.targetRole}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-ink-secondary">
                  Skill alignment indicators
                </p>
                {previewSample.alignments.map((item) => (
                  <ProgressBar
                    key={item.label}
                    label={item.label}
                    value={item.value}
                    tone={item.tone}
                    showValue
                  />
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
