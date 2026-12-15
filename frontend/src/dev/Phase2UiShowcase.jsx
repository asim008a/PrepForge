import { useState } from 'react';
import { FolderOpen, Check, ArrowUpRight, FileSearch } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import { Tabs } from '../components/ui/Tabs';
import { AccordionItem } from '../components/ui/AccordionItem';
import { Modal } from '../components/ui/Modal';

export function Phase2UiShowcase() {
  useDocumentTitle('Phase 2 UI Showcase');

  const [roleValue, setRoleValue] = useState('');
  const [selectValue, setSelectValue] = useState('frontend');
  const [textareaValue, setTextareaValue] = useState('');
  const [monospaceMode, setMonospaceMode] = useState(false);
  const [emptyActionClicks, setEmptyActionClicks] = useState(0);

  // Phase 2B state
  const [activeTrackTab, setActiveTrackTab] = useState('frontend');
  const [openAccordions, setOpenAccordions] = useState({ q1: true, q2: false, q3: false });
  const [modalSize, setModalSize] = useState('md');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalNotes, setModalNotes] = useState('');

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const openSizedModal = (size) => {
    setModalSize(size);
    setIsModalOpen(true);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            PrepForge — Phase 2 UI primitive showcase
          </h1>
          <Badge tone="cobalt" size="md">
            Phase 2A + 2B verification
          </Badge>
        </div>
        <p className="mt-1.5 max-w-prose text-sm text-ink-secondary">
          Temporary verification harness demonstrating foundational primitives (2A) and advanced
          interactive primitives (2B: Tabs, AccordionItem, Modal).
        </p>
      </div>

      {/* Phase 2B Section */}
      <Card
        header={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-ink">
              Phase 2B — Tabs (keyboard navigation &amp; tabpanels)
            </h2>
            <span className="text-xs text-ink-muted">Use ArrowLeft, ArrowRight, Home, End</span>
          </div>
        }
      >
        <Tabs
          ariaLabel="Role track preview tabs"
          activeId={activeTrackTab}
          onChange={setActiveTrackTab}
          items={[
            {
              id: 'frontend',
              label: 'Frontend Engineer',
              badge: 4,
              content: (
                <Card variant="muted" padding="sm">
                  <p className="text-sm font-medium text-ink">Frontend evaluation focus</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Covers React state colocation, rendering performance, accessible forms, and
                    UI architecture trade-offs.
                  </p>
                </Card>
              ),
            },
            {
              id: 'backend',
              label: 'Backend Engineer',
              badge: 3,
              content: (
                <Card variant="muted" padding="sm">
                  <p className="text-sm font-medium text-ink">Backend evaluation focus</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Covers idempotent REST APIs, MongoDB indexing trade-offs, and asynchronous
                    document processing pipelines.
                  </p>
                </Card>
              ),
            },
            {
              id: 'behavioral',
              label: 'Behavioral Loop',
              content: (
                <Card variant="muted" padding="sm">
                  <p className="text-sm font-medium text-ink">Behavioral evaluation focus</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Evaluates STAR framing, cross-team alignment, and measurable impact under
                    constraints.
                  </p>
                </Card>
              ),
            },
          ]}
        />
      </Card>

      <Card
        padding="none"
        header={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-ink">
              Phase 2B — AccordionItem (independent open &amp; closed states)
            </h2>
            <Badge tone="neutral">3 independent items</Badge>
          </div>
        }
      >
        <AccordionItem
          title="Question 1 — State colocation & profiler diagnosis"
          meta={<Badge tone="emerald">86 / 100</Badge>}
          isOpen={openAccordions.q1}
          onToggle={() => toggleAccordion('q1')}
        >
          <p className="max-w-prose">
            Measurement-first approach using React DevTools Profiler was clear. Expanding on list
            virtualization for large candidate tables would deepen senior signal.
          </p>
        </AccordionItem>
        <AccordionItem
          title="Question 2 — API idempotency & retry safety"
          meta={<Badge tone="cobalt">78 / 100</Badge>}
          isOpen={openAccordions.q2}
          onToggle={() => toggleAccordion('q2')}
        >
          <p className="max-w-prose">
            Good explanation of client-generated idempotency keys. Mention key expiration windows
            and atomic status transitions explicitly.
          </p>
        </AccordionItem>
        <AccordionItem
          title="Question 3 — Handling scope pushback under deadline"
          meta={<Badge tone="amber">68 / 100</Badge>}
          isOpen={openAccordions.q3}
          onToggle={() => toggleAccordion('q3')}
        >
          <p className="max-w-prose">
            Context and trade-offs were well articulated; close with one concrete baseline vs.
            post-launch metric.
          </p>
        </AccordionItem>
      </Card>

      <Card
        header={
          <h2 className="text-base font-semibold text-ink">
            Phase 2B — Modal (sizes, Escape, backdrop, scroll lock &amp; focus trap)
          </h2>
        }
      >
        <p className="text-sm text-ink-secondary">
          Open any modal size below to test keyboard Tab trapping, Escape dismissal, backdrop click,
          and focus restoration to the button that opened it.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => openSizedModal('sm')}>
            Open small modal
          </Button>
          <Button variant="primary" onClick={() => openSizedModal('md')}>
            Open medium modal
          </Button>
          <Button variant="secondary" onClick={() => openSizedModal('lg')}>
            Open large modal
          </Button>
        </div>
      </Card>

      {/* Phase 2A Section */}
      <Card
        header={<h2 className="text-base font-semibold text-ink">Phase 2A — Button variants, sizes &amp; states</h2>}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
            <Button variant="ghost">Ghost action</Button>
            <Button variant="danger">Danger action</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
            <Button variant="primary" size="sm" leftIcon={<Check className="h-3.5 w-3.5" />}>
              Small
            </Button>
            <Button variant="secondary" size="md">
              Medium default
            </Button>
            <Button variant="primary" size="lg" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
              Large
            </Button>
            <Button variant="primary" loading>
              Saving draft
            </Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </div>
      </Card>

      <Card
        header={<h2 className="text-base font-semibold text-ink">Phase 2A — Input, Select &amp; Textarea</h2>}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Target role"
            required
            value={roleValue}
            onChange={(e) => setRoleValue(e.target.value)}
            placeholder="e.g., Senior Frontend Engineer"
            hint="Focus this field to verify cobalt focus ring."
          />
          <Input
            label="Disabled field"
            value="alex.chen@prepforge.demo"
            onChange={() => {}}
            disabled
            hint="Read-only account identifier."
          />
          <Input
            label="GitHub repository URL"
            value="not-a-valid-url"
            onChange={() => {}}
            error="Enter a valid GitHub repository URL (e.g., https://github.com/owner/repo)."
          />
          <Select
            label="Interview track"
            required
            value={selectValue}
            onChange={(e) => setSelectValue(e.target.value)}
            hint="Native accessible select element."
            options={[
              { value: 'frontend', label: 'Frontend Engineer' },
              { value: 'backend', label: 'Backend Engineer' },
              { value: 'fullstack', label: 'Full-Stack Engineer' },
              { value: 'product', label: 'Product Manager' },
            ]}
          />
          <div className="sm:col-span-2 space-y-2">
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMonospaceMode((prev) => !prev)}
              >
                {monospaceMode ? 'Switch to prose font' : 'Switch to monospace mode'}
              </Button>
            </div>
            <Textarea
              label="Sample response editor"
              rows={4}
              showCount
              maxLength={500}
              monospace={monospaceMode}
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
              placeholder="Write a structured response or toggle monospace mode for code..."
              hint="Supports optional character counter and IBM Plex Mono mode."
            />
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-ink">Phase 2A — Card variants</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card variant="default" padding="md">
            <h3 className="text-sm font-semibold text-ink">Default card</h3>
            <p className="mt-1 text-xs text-ink-secondary">
              White #FFFFFF surface with #DCE1EA hairline border.
            </p>
          </Card>
          <Card variant="muted" padding="md">
            <h3 className="text-sm font-semibold text-ink">Muted card</h3>
            <p className="mt-1 text-xs text-ink-secondary">
              Inset #ECEFF4 surface for secondary wells and notes.
            </p>
          </Card>
          <Card
            variant="booth"
            padding="md"
            footer={<span className="text-xs text-slate-400">Booth footer slot</span>}
          >
            <h3 className="text-sm font-semibold text-booth-ink">Booth card</h3>
            <p className="mt-1 text-xs text-slate-300">
              Low-glare #141923 surface reserved for the Interview Room stage.
            </p>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card header={<h2 className="text-base font-semibold text-ink">Phase 2A — Badge tones</h2>}>
          <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="cobalt">Cobalt</Badge>
            <Badge tone="emerald">Emerald</Badge>
            <Badge tone="amber">Amber</Badge>
            <Badge tone="crimson">Crimson</Badge>
          </div>
        </Card>

        <Card header={<h2 className="text-base font-semibold text-ink">Phase 2A — ProgressBar states</h2>}>
          <div className="space-y-4">
            <ProgressBar label="Communication clarity" value={88} tone="emerald" showValue />
            <ProgressBar label="System architecture" value={72} tone="cobalt" showValue />
            <ProgressBar label="Trade-off analysis" value={56} tone="amber" showValue />
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <EmptyState
          icon={FolderOpen}
          title="No sessions recorded yet"
          description="Complete a practice interview to generate your diagnostic scorecard."
          actionLabel={
            emptyActionClicks > 0
              ? `Start practice session (${emptyActionClicks})`
              : 'Start practice session'
          }
          onAction={() => setEmptyActionClicks((n) => n + 1)}
        />
        <EmptyState
          icon={FileSearch}
          title="No matching sessions"
          description="Adjust your role filter or search query to inspect earlier interview records."
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size={modalSize}
        title={`Confirm session action (${modalSize.toUpperCase()} dialog)`}
        description="Press Escape, click the backdrop, or use the close actions below."
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setIsModalOpen(false)}>
              End session
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-ink-secondary">
            Background page scrolling is locked while this dialog is open, and keyboard Tab focus
            cycles only among interactive controls inside the dialog.
          </p>
          <Input
            label="Optional session note"
            value={modalNotes}
            onChange={(e) => setModalNotes(e.target.value)}
            placeholder="Type here to verify focus inside modal..."
          />
        </div>
      </Modal>
    </div>
  );
}
