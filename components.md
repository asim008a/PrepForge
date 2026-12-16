# PrepForge — Component Architecture & Inventory

> **Mandatory Workflow Rules:**
> 1. **Check First:** Before creating *any* new component, inspect this document to verify whether an equivalent primitive, layout, or feature component already exists.
> 2. **Incremental Implementation:** Do **not** create every component in this inventory upfront. Only build a component when the active implementation phase/screen requires it, and avoid creating components unnecessarily.
> 3. **Keep Inventory Synchronized:** Update this document as components are implemented, modified, or retired (transitioning status from `Planned` to `Implemented` and keeping props/dependencies accurate).

---

## 1. Component Architecture Principles

1. **Single Responsibility**: Each component owns one clear job. Page files compose layouts and feature components; they do not contain deeply nested inline markup.
2. **Data vs. Presentation**: Feature components receive plain props and callbacks. Only pages, route containers, or specialized hooks communicate with `services/` and `context/`.
3. **Avoid Over-Abstraction**: Do not wrap simple single-line Tailwind elements (e.g., a basic heading or divider) into unnecessary components unless they carry shared behavior, variants, or domain semantics.
4. **Unidirectional Dependency Graph**:
   ```text
   pages/* ──▶ layouts/*
           ──▶ components/<feature>/* ──▶ components/ui/* & components/charts/*
           ──▶ hooks/* & context/* ──▶ services/* ──▶ data/* & utils/*
   ```
   - `components/ui/*` must **never** import from `pages/`, `context/`, `services/`, or `data/`.
   - `layouts/*` may import `components/navigation/*` and `components/ui/*`, never feature-specific `dashboard/` or `room/` components.
5. **File Size Guardrail**: Keep components concise (typically `40–180` lines). Split sub-views cleanly when a component handles multiple distinct visual regions.

---

## 2. Reusable Component Guidelines

- **Check First**: Search `components.md` and `src/components/ui/` before adding a button, badge, modal, input, or card.
- **Extend via Variants, Not Copies**: Add a `variant` or `size` prop to `Button`, `Badge`, or `Card` rather than creating `PrimaryButton.jsx` or `ScoreBadge.jsx`.
- **Forward Standard Attributes**: UI primitives (`Button`, `Input`, `Textarea`, `Select`) should accept `className` and spread standard HTML attributes (`...props`) plus `id`/`aria-*` props for accessibility.
- **Controlled Inputs**: Form primitives accept `value`, `onChange`, `label`, `error`, and `hint` consistently so validation renders uniformly across Login, Registration, and Setup.

---

## 3. Component Inventory

### 3.1 Foundational UI Primitives (`frontend/src/components/ui/`)

> All components below start as `Planned` and are created only when required by the active implementation phase.

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `Button` | Implemented | Standardized interactive button or polymorphic link trigger (`as={Link}`) | `as` (`ElementType`, default `'button'`), `variant` (`'primary' \| 'secondary' \| 'ghost' \| 'danger'`), `size` (`'sm' \| 'md' \| 'lg'`), `loading` (`boolean`), `disabled` (`boolean`), `leftIcon` (`ReactNode`), `rightIcon` (`ReactNode`), `type` (`'button' \| 'submit'`), `className`, `children`, `...props` | `lucide-react` (Loader2 for loading) |
| `Input` | Implemented | Accessible single-line form field with label, hint, and error state | `id`, `label`, `type`, `value`, `onChange`, `placeholder`, `error` (`string`), `hint` (`string`), `required` (`boolean`), `rightElement` (`ReactNode`), `className`, `...props` | `fieldUtils` |
| `Textarea` | Implemented | Multi-line text input for written interview responses, notes, and manual JD entry | `id`, `label`, `value`, `onChange`, `placeholder`, `rows` (`number`), `maxLength` (`number`), `showCount` (`boolean`), `monospace` (`boolean`), `error`, `hint`, `className`, `...props` | `fieldUtils` |
| `Select` | Implemented | Accessible native styled select dropdown for track/level choices | `id`, `label`, `value`, `onChange`, `options` (`Array<{ value, label }>`), `placeholder`, `error`, `hint`, `className`, `...props` | `fieldUtils`, `lucide-react` (ChevronDown) |
| `FileUploadField` | Implemented | Reusable drag-and-drop & browse file uploader with PDF/DOCX type/size validation, clear required/optional labeling, and inline error feedback; renders `DocumentCard` when attached and supports file removal/replacement | `id`, `label`, `file` (`{ name, type, size, lastModified } \| null`), `onFileSelect` (`(file) => void`), `onFileRemove` (`() => void`), `accept` (`string`, default `'.pdf,.docx'`), `maxSizeBytes` (`number`, default `5242880`), `required` (`boolean`, default `false`), `hint` (`string`), `error` (`string`), `onValidationError` (`(message) => void`), `disabled` (`boolean`), `className` | `DocumentCard`, `lucide-react` (Upload, AlertCircle), `utils/validators` |
| `DocumentCard` | Implemented | Compact attached-document summary card displaying filename, normalized file type badge (`PDF`/`DOCX`), formatted size, and accessible remove/replace controls | `file` (`{ name, type, size }`), `onRemove` (`() => void`), `onReplace` (`() => void`, optional), `error` (`string`), `disabled` (`boolean`), `className` | `Badge`, `Button`, `lucide-react` (FileText, RefreshCw, X), `utils/formatters` |
| `Card` | Implemented | Structural surface container with hairline border and optional header/footer slots | `variant` (`'default' \| 'muted' \| 'booth'`), `padding` (`'none' \| 'sm' \| 'md' \| 'lg'`), `header` (`ReactNode`), `footer` (`ReactNode`), `className`, `children` | None |
| `Badge` | Implemented | Compact status, format, file type, or readiness band indicator | `tone` (`'neutral' \| 'cobalt' \| 'emerald' \| 'amber' \| 'crimson'`), `size` (`'sm' \| 'md'`), `className`, `children` | None |
| `Modal` | Implemented | Accessible dialog overlay with Escape close, backdrop click, scroll lock, and focus trapping/restoration | `isOpen` (`boolean`), `onClose` (`() => void`), `title` (`string`), `description` (`string`), `children`, `footer` (`ReactNode`), `size` (`'sm' \| 'md' \| 'lg'`), `className` | `framer-motion`, `lucide-react` (X), `Button` |
| `Tabs` | Implemented | Keyboard-accessible horizontal tab switcher (`ArrowLeft`/`ArrowRight`/`Home`/`End`) with optional badges and `role="tabpanel"` rendering | `items` (`Array<{ id, label, badge?, content? }>`), `activeId` (`string`), `onChange` (`(id) => void`), `ariaLabel` (`string`), `className`, `panelClassName`, `children` | `Badge` |
| `AccordionItem` | Implemented | Expandable disclosure row with reduced-motion support used for per-question feedback and FAQs | `title` (`ReactNode`), `meta` (`ReactNode`), `isOpen` (`boolean`), `onToggle` (`() => void`), `children`, `className` | `framer-motion`, `lucide-react` (ChevronDown) |
| `EmptyState` | Implemented | Direct, actionable empty state when lists or history have zero items | `icon` (`ComponentType`), `title` (`string`), `description` (`string`), `actionLabel` (`string`), `onAction` (`() => void`) | `Button` |
| `ErrorBoundary` | Implemented | Class-based React error boundary catching unexpected render failures with light/dark fallback UI and recovery actions without leaking stack traces | `variant` (`'light' \| 'dark'`), `title` (`string`), `description` (`string`), `homeHref` (`string`), `homeLabel` (`string`), `onError` (`function`), `onReset` (`function`), `children` | `Button`, `lucide-react` |
| `ProgressBar` | Implemented | Linear completion or competency score bar | `value` (`number` 0–100), `label` (`string`), `tone` (`'cobalt' \| 'emerald' \| 'amber' \| 'crimson'`), `showValue` (`boolean`) | None |

---

### 3.2 Navigation & Shell Components (`frontend/src/components/navigation/`)

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `BrandMark` | Implemented | Crisp geometric PrepForge wordmark & emblem linking to `/` or `/dashboard`, with optional tagline | `to` (`string`), `variant` (`'light' \| 'dark'`), `compact` (`boolean`), `showTagline` (`boolean`), `className` | `react-router-dom` |
| `PublicHeader` | Implemented | Top navigation for Landing Page with mobile menu toggle, Escape & link-click close | `isAuthenticated` (`boolean`), `onOpenMenu` (`() => void`) | `BrandMark`, `Button`, `react-router-dom`, `lucide-react` |
| `PublicFooter` | Implemented | Grounded footer for Landing Page with tagline, short description, links, and copyright notice | None | `BrandMark`, `react-router-dom` |
| `AppSidebar` | Implemented | Persistent desktop navigation rail & responsive mobile drawer for logged-in workspace with profile and logout callback | `user` (`{ name, email, targetTrack }`), `navItems` (`Array<{ to, label, icon?, end? }>`, optional), `onLogout` (`() => void`), `mobileOpen` (`boolean`), `onCloseMobile` (`() => void`) | `BrandMark`, `framer-motion`, `react-router-dom`, `lucide-react` |
| `AppTopBar` | Implemented | Compact mobile/tablet header bar inside `AppLayout` triggering sidebar drawer and quick actions | `pageTitle` (`string`), `onOpenSidebar` (`() => void`), `sidebarOpen` (`boolean`), `action` (`ReactNode`) | `lucide-react` |
| `InterviewTopBar` | Implemented | Minimal distraction-free dark acoustic-booth header for Interview Room | `sessionTitle` (`string`), `currentStep` (`number`), `totalSteps` (`number`), `formattedTime` (`string`), `isPaused` (`boolean`), `isBusy` (`boolean`), `onTogglePause` (`() => void`), `onRequestEnd` (`() => void`) | `BrandMark`, `Button`, `lucide-react` |

---

### 3.3 Layout Shells (`frontend/src/layouts/`)

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `PublicLayout` | Implemented | Wraps public pages with `PublicHeader`, flexible `<main>`, and bottom-anchored `PublicFooter` | `children` (or React Router `<Outlet />`) | `PublicHeader`, `PublicFooter`, `AuthContext`, `react-router-dom` |
| `AuthLayout` | Implemented | Split two-column frame for Login & Registration with brand context panel and single-column mobile collapse | `heading` (`string`), `subheading` (`string`), `children` (or `<Outlet />`) | `BrandMark`, `react-router-dom`, `lucide-react` |
| `AppLayout` | Implemented | Authenticated workspace shell with `AppSidebar`, `AppTopBar`, route-inferred/prop title, optional action slot, and scrollable main frame | `title` (`string`), `headerAction` (`ReactNode`), `onLogout` (`() => void`, optional), `children` (or `<Outlet />`) | `AppSidebar`, `AppTopBar`, `AuthContext`, `react-router-dom` |
| `InterviewLayout` | Implemented | Full-viewport dark acoustic booth (`#141923`) workspace with `InterviewTopBar`, no sidebar, and responsive stage container | `topBarProps` (`object`), `children` (or `<Outlet />`) | `InterviewTopBar`, `react-router-dom` |

---

### 3.4 Data Visualization Components (`frontend/src/components/charts/`)

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `ReadinessTrendChart` | Planned | Recharts Area/Line chart plotting readiness scores across recent sessions | `data` (`Array<{ dateLabel, score, role }>`), `height` (`number`, default `240`) | `recharts`, `Card` |
| `CompetencyChart` | Planned | Recharts Horizontal Bar or Radar chart comparing competency scores (0–100) | `competencies` (`Array<{ name, score, benchmark? }>`), `variant` (`'bar' \| 'radar'`), `height` (`number`, default `260`) | `recharts`, `Card` |

---

### 3.5 Screen-Specific Feature Components

#### Landing (`frontend/src/components/landing/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `HeroSection` | Implemented | Left-aligned product headline, primary/secondary CTAs, and restrained Framer Motion candidate preparation preview | `previewSample` (`{ candidateName, resumeFileName, resumeStatus, targetRole, overallProgress, alignments }`), `onExploreWorkflow` (`() => void`) | `Button`, `Card`, `Badge`, `ProgressBar`, `framer-motion`, `react-router-dom`, `lucide-react` |
| `WorkflowSection` | Implemented | 4-step preparation workflow (`#workflow` anchor) rendered horizontally on desktop and vertically on mobile | `steps` (`Array<{ step, iconName, title, description }>`) | `lucide-react` |
| `ConnectedPreparationSection` | Implemented | Full-bleed dark acoustic-slate section showing Resume, Target role, and GitHub projects converging into Personalized interview preparation | `data` (`{ heading, description, inputs, output }`) | `lucide-react` |
| `CapabilitiesSection` | Implemented | Asymmetric dossier grid presenting PrepForge's 6 core capabilities without generic uniform cards | `data` (`{ contextPillars, githubPillar, practicePillar, insightPillars }`) | `Card`, `lucide-react` |
| `ProductPreview` | Implemented | Interactive role-track dossier preview (`#tracks` anchor) displaying Resume-JD alignment, matched/improvement skills, topics, and sample prompt | `tracks` (`Array<PreviewTrack>`) | `Tabs`, `Card`, `Badge`, `ProgressBar`, `lucide-react` |
| `FinalCTA` | Implemented | High-contrast dark acoustic-slate closing call-to-action routing to `/register` | None | `Button`, `react-router-dom` |

#### Authentication (`frontend/src/components/auth/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `PasswordField` | Implemented | Specialized `Input` wrapper adding accessible show/hide password toggle (`Eye`/`EyeOff`) | `id`, `label`, `value`, `onChange`, `placeholder`, `error`, `hint`, `required`, `autoComplete`, `className` | `Input`, `lucide-react` (Eye, EyeOff) |
| `LoginForm` | Implemented | Controlled sign-in form with client-side email/password validation, remember-me checkbox, forgot-password notice, and preview-mode feedback | None (self-contained form state) | `Input`, `PasswordField`, `Button`, `utils/validators`, `lucide-react` |
| `RegisterForm` | Implemented | Controlled registration form with full-name, email, password, confirm-password, and terms validation plus preview-mode submission notice | None (self-contained form state) | `Input`, `PasswordField`, `Button`, `utils/validators`, `lucide-react` |
| `DemoAccessBanner` | Planned | Clear, honest notice offering one-click simulated candidate sign-in during frontend preview | `onDemoLogin` (`() => void`), `loading` (`boolean`) | `Button`, `Card` |

#### Dashboard (`frontend/src/components/dashboard/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `WelcomeSection` | Implemented | Dashboard top welcome banner with sample-data badge and `Start new interview` CTA (`/setup`) | `isSampleData` (`boolean`) | `Card`, `Badge`, `Button`, `react-router-dom`, `lucide-react` |
| `OverviewMetrics` | Implemented | Unified 4-column KPI bar displaying interviews completed, average readiness score, preparation hours, and skills requiring improvement | `metrics` (`{ interviewsCompleted, averageReadinessScore, preparationHours, skillsRequiringImprovement }`) | `Card`, `lucide-react` |
| `RecentSessions` | Implemented | Structured assessment table (desktop) / stacked list (mobile) of recent sessions with `View results` links and empty state fallback | `sessions` (`Array<SessionSummary>`), `onStartNew` (`() => void`) | `Card`, `Badge`, `Button`, `EmptyState`, `utils/formatters`, `react-router-dom`, `lucide-react` |
| `SkillsToImprove` | Implemented | Prioritized list of technical and communication areas needing focus with severity badges and short explanations | `skills` (`Array<{ id, name, priority, tone, explanation }>`) | `Card`, `Badge` |
| `RecommendedActions` | Implemented | Actionable next-step list combining expandable guidance tips and direct `Start another mock interview` navigation (`/setup`) | `recommendations` (`Array<RecommendationItem>`) | `Card`, `Button`, `react-router-dom`, `lucide-react` |
| `MetricTile` | Planned | Compact quantitative KPI display (value, label, concise context delta) | `label` (`string`), `value` (`string \| number`), `context` (`string`), `icon` (`ComponentType`) | `Card` |
| `SessionHistoryTable` | Planned | Filterable list/table of completed and paused interview sessions | `sessions` (`Array<SessionSummary>`), `filterTrack` (`string`), `onFilterChange` (`(track) => void`), `onSelectSession` (`(sessionId) => void`) | `Card`, `Badge`, `Select`, `Button`, `EmptyState`, `utils/formatters` |
| `FocusRecommendationCard` | Planned | Highlights lowest-scoring competency and launches `/setup` pre-configured to target it | `recommendation` (`{ competency, currentScore, targetTrack, rationale }`), `onPracticeNow` (`(config) => void`) | `Card`, `Button`, `Badge` |

#### Interview Setup (`frontend/src/components/setup/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `ResumeUpload` | Implemented | Required resume intake card wrapping `FileUploadField` for PDF/DOCX validation, removal, and replacement | `file`, `error`, `onFileSelect`, `onFileRemove`, `onValidationError` | `Card`, `Badge`, `FileUploadField` |
| `TargetRoleSelector` | Implemented | Required curated target role radio-card selector with custom role input when `Custom role` is chosen | `selectedOption`, `customRole`, `onSelectOption`, `onCustomRoleChange`, `error` | `Card`, `Badge`, `Input` |
| `RoundSelector` | Implemented | Compact required multi-select interview round control (`HR`, `TR`, `MR`, `Custom`) with conditional custom round input preserving standard round selections alongside `customRoundName` | `selectedRounds`, `customRoundName`, `onToggleRound`, `onCustomRoundChange`, `error` | `Input` |
| `DifficultySelector` | Implemented | Compact 3-level difficulty segmented radio selector (`easy`, `medium`, `hard`) defaulting to `medium` with per-level description | `value`, `onChange`, `error` | None |
| `JobDescriptionInput` | Implemented | Optional dual-mode Job Description input switching between PDF/DOCX file upload (`FileUploadField`) and manual text paste (`Textarea`); supports `embedded` mode inside progressive-disclosure accordions | `mode` (`'file' \| 'text'`), `onModeChange` (`(mode) => void`), `file` (`FileMeta \| null`), `onFileSelect` (`(file) => void`), `onFileRemove` (`() => void`), `text` (`string`), `onTextChange` (`(val) => void`), `error` (`string`), `onValidationError` (`(msg) => void`), `embedded` (`boolean`) | `Card`, `Badge`, `Tabs`, `FileUploadField`, `Textarea`, `lucide-react` |
| `GitHubInput` | Implemented | Optional GitHub Repository input validating `http(s)://github.com/owner/repo` with subtle empty-state recommendation note (to become conditional after backend resume parsing) | `value`, `onChange`, `error` | `Input`, `lucide-react` |
| `SetupSummary` | Implemented | Sticky right-column Preparation summary showing required/optional field status (including `roundTypes` + `customRoundName`, `difficulty`, and `additionalInstructions`) and `Continue to interview` CTA | `resumeFile`, `resolvedTargetRole`, `roundTypes`, `customRoundName`, `difficulty`, `additionalInstructions`, `jobDescriptionMode`, `jobDescriptionFile`, `jobDescriptionText`, `companyName`, `githubUrl`, `canContinue`, `isSubmitting`, `submitError`, `onSubmit` | `Card`, `Badge`, `Button`, `utils/formatters`, `lucide-react` |
| `OptionSelectorGroup` | Planned | Accessible radio-card / segmented selector group for single-choice config (Level, Format, Duration) | `legend` (`string`), `options` (`Array<{ value, label, description? }>`), `value` (`string`), `onChange` (`(val) => void`), `columns` (`1 \| 2 \| 3`) | None |
| `CompetencyToggleGroup` | Planned | Multi-select pill/chip selector for focus competencies with min/max guidance | `legend` (`string`), `options` (`Array<{ value, label }>`), `selected` (`Array<string>`), `onToggle` (`(val) => void`) | None |
| `SessionBriefPanel` | Planned | Sticky right-column blueprint summary showing mandatory inputs (Resume, Target Role), optional context (JD, Company, GitHub project URL), question count, timing, rubric weights, and launch CTA | `config` (`SetupConfig`), `canLaunch` (`boolean`), `missingRequirements` (`Array<string>`), `onLaunch` (`() => void`), `isLaunching` (`boolean`) | `Card`, `Badge`, `Button`, `lucide-react` |

#### Interview Room (`frontend/src/components/interview/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `InterviewContextPanel` | Implemented | Compact dark-booth overview of target role, optional company, interview type, resume filename (with analysis pending indicator), and session status | `session` (`SessionRecord`), `isPaused` (`boolean`) | `Badge`, `lucide-react` |
| `QuestionPanel` | Implemented | Dark-booth active question stage displaying question number, category, difficulty badge, prompt text, and optional code/scenario context | `question` (`QuestionItem`), `currentIndex` (`number`), `totalQuestions` (`number`) | None |
| `AnswerEditor` | Implemented | Dark-booth multiline response editor with character count, saved status, Clear/Save actions, and disabled state with resume prompt when paused | `value`, `onChange`, `onClear`, `onSave`, `isPaused`, `onResume`, `isSaving`, `isDirty`, `lastSavedAt` | `Button`, `lucide-react` |
| `InterviewProgress` | Implemented | Displays current question, answered count, accessible `role="progressbar"`, and interactive question map pills | `questions`, `currentIndex`, `answersById`, `onSelectQuestion`, `isPaused` | None |
| `InterviewControls` | Implemented | Footer action bar handling Previous, Save answer, End interview, and Next / Finish interview transition | `currentIndex`, `totalQuestions`, `isPaused`, `isSaving`, `isBusy`, `onPrevious`, `onNext`, `onSave`, `onRequestEnd` | `Button`, `lucide-react` |
| `AcousticStage` | Planned | Low-glare slate panel (`booth` surface) displaying the active question, category, AI state pill, and optional hint disclosure | `question` (`QuestionItem`), `questionIndex` (`number`), `totalQuestions` (`number`), `aiStatus` (`'idle' \| 'prompting' \| 'listening' \| 'evaluating'`), `showHint` (`boolean`), `onToggleHint` (`() => void`) | `Card`, `Badge`, `Button`, `lucide-react` |
| `ResponseWorkspace` | Planned | Candidate response area combining `Textarea` (with optional code-style monospace toggle) and simulated audio controls | `answerText` (`string`), `onChangeText` (`(val) => void`), `inputMode` (`'text' \| 'audio'`), `onChangeMode` (`(mode) => void`), `isRecording` (`boolean`), `onToggleRecording` (`() => void`), `isCodeMode` (`boolean`), `onToggleCodeMode` (`() => void`), `onSubmit` (`() => void`), `onSaveDraft` (`() => void`), `isSubmitting` (`boolean`) | `Textarea`, `Button`, `AudioLevelMeter`, `lucide-react` |
| `AudioLevelMeter` | Planned | Calm, realistic simulated microphone status & pulsing bar indicator when recording is active | `isRecording` (`boolean`), `elapsedSeconds` (`number`) | `framer-motion` |
| `QuestionQueueDrawer` | Planned | Collapsible side/bottom rail listing all session questions, answered status, and private scratchpad notes | `questions` (`Array<QuestionItem>`), `currentIndex` (`number`), `answersById` (`Record<string, AnswerDraft>`), `scratchpad` (`string`), `onChangeScratchpad` (`(val) => void`), `onSelectQuestion` (`(index) => void`) | `Card`, `Badge`, `Textarea` |

#### Interview Results (`frontend/src/components/results/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `ResultsHeader` | Implemented | Top assessment header displaying role, company, date, duration, answered count, and `Illustrative evaluation` badge | `metadata`, `isIllustrative` | `Card`, `Badge`, `utils/formatters`, `lucide-react` |
| `ReadinessScore` | Implemented | Displays illustrative overall score out of 100, `ProgressBar`, band badge, interpretation, and AI disclaimer | `readiness` | `Card`, `Badge`, `ProgressBar`, `utils/formatters`, `lucide-react` |
| `PerformanceBreakdown` | Implemented | Displays scores across Technical knowledge, Problem-solving approach, Answer structure, and Communication | `breakdown` | `Card`, `Badge`, `ProgressBar` |
| `StrengthsSection` | Implemented | Lists 3 illustrative candidate strengths with short explanations | `strengths` | `Card`, `Badge`, `lucide-react` |
| `ImprovementAreas` | Implemented | Lists 3 prioritized improvement areas with explanations and suggested actions | `areas` | `Card`, `Badge`, `lucide-react` |
| `QuestionReview` | Implemented | Expandable `AccordionItem` review of every session question, exact saved answer (or `Not answered`), sample feedback, and suggested improvement | `questionReviews` | `Card`, `Badge`, `AccordionItem` |
| `NextSteps` | Implemented | Recommended next steps with expandable tips plus `Back to dashboard` (`/dashboard`) and `Start another interview` (`/setup`) actions | `steps` | `Card`, `Button`, `react-router-dom`, `lucide-react` |
| `DossierHeader` | Planned | Legacy planned dossier header (superseded by `ResultsHeader` in Phase 5B) | `session` (`SessionResult`), `onRetake` (`() => void`), `onBackToDashboard` (`() => void`) | `Card`, `Badge`, `Button`, `utils/formatters` |
| `EvaluationSummary` | Planned | High-level strengths, priority improvement area, and `CompetencyChart` | `summary` (`{ overview, topStrength, priorityGap, competencies }`) | `Card`, `CompetencyChart`, `lucide-react` |
| `QuestionFeedbackList` | Planned | List of `AccordionItem` entries unpacking each question's response, score, what worked, missed signals, and suggested reframing | `evaluations` (`Array<QuestionEvaluation>`) | `AccordionItem`, `Badge`, `Card` |

---

## 4. Upload Validation & Error State Rules

All file uploads (`FileUploadField` + `DocumentCard`, validated via `utils/validators.js`) share consistent client-side rules:
- **Mandatory vs. Optional Scope**: **Resume**, **Target Role**, **Interview Rounds** (at least 1 round; custom name non-empty if `Custom` selected), and **Difficulty** (default `medium`) are required inputs in Interview Setup. **Job Description** (PDF/DOCX upload or manual text), **Company Name**, **GitHub repository URL**, and **Additional Preparation Instructions** (`max 300` chars) are strictly **optional**—their absence never blocks starting an interview, and all cards clearly indicate `Required` or `Optional` badges.
- **Accepted Types**: `.pdf` (`application/pdf`) and `.docx` (`application/vnd.openxmlformats-officedocument.wordprocessingml.document`). Any other extension or MIME type triggers an explicit inline error: `"Unsupported file format. Upload a PDF or DOCX file."`
- **File Size Bounds**: Reject empty files (`0 B`: `"Selected file is empty."`) and files exceeding `5 MB` (`5 * 1024 * 1024` bytes: `"File exceeds the 5 MB size limit."`).
- **Required Field Enforcement**: On Interview Setup submission, if mandatory **Resume** or **Target Role** is missing, highlight the specific field/dropzone with crimson error styling (`aria-invalid="true"`, `aria-describedby`) and move focus or scroll cleanly to the first invalid field.
- **Optional URL Validation**: If a GitHub repository/project URL is entered, validate that it is a valid `http(s)://github.com/...` URL; if left blank, skip validation.
- **Safe Removal & Replacement**: Clicking **Remove** on `DocumentCard` clears the attached file state immediately and restores the dropzone without resetting unrelated form fields; clicking **Replace** triggers the hidden file input directly to swap in a validated new file.

---

## 5. Pre-Creation Checklist (Required Before Adding Any Component)

Before creating a new file under `frontend/src/components/`:
1. **Search `components.md`**: Does an existing primitive (`ui/`) or feature component already solve 80%+ of this need?
2. **Avoid Unnecessary Components**: Do not build components upfront before the screen/phase needs them, and do not extract simple layout markup that has no reuse or distinct state.
3. **Verify Props & Flow**: Ensure it takes data via props rather than reaching directly into `data/*.js`.
4. **Update This File**: Mark implemented components as `Implemented` and add/update any changed props or dependencies in Section 3.
