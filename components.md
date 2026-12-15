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
| `Button` | Implemented | Standardized interactive button or anchor-styled trigger | `variant` (`'primary' \| 'secondary' \| 'ghost' \| 'danger'`), `size` (`'sm' \| 'md' \| 'lg'`), `loading` (`boolean`), `disabled` (`boolean`), `leftIcon` (`ReactNode`), `rightIcon` (`ReactNode`), `type` (`'button' \| 'submit'`), `className`, `children`, `...props` | `lucide-react` (Loader2 for loading) |
| `Input` | Implemented | Accessible single-line form field with label, hint, and error state | `id`, `label`, `type`, `value`, `onChange`, `placeholder`, `error` (`string`), `hint` (`string`), `required` (`boolean`), `rightElement` (`ReactNode`), `className`, `...props` | `fieldUtils` |
| `Textarea` | Implemented | Multi-line text input for written interview responses, notes, and manual JD entry | `id`, `label`, `value`, `onChange`, `placeholder`, `rows` (`number`), `maxLength` (`number`), `showCount` (`boolean`), `monospace` (`boolean`), `error`, `hint`, `className`, `...props` | `fieldUtils` |
| `Select` | Implemented | Accessible native styled select dropdown for track/level choices | `id`, `label`, `value`, `onChange`, `options` (`Array<{ value, label }>`), `placeholder`, `error`, `hint`, `className`, `...props` | `fieldUtils`, `lucide-react` (ChevronDown) |
| `FileUploadField` | Planned | Reusable drag-and-drop & browse file uploader with PDF/DOCX type/size validation, clear required/optional labeling, and inline error feedback; renders `DocumentCard` when attached and supports file removal/replacement | `id`, `label`, `file` (`{ name, type, size, lastModified } \| null`), `onFileSelect` (`(file) => void`), `onFileRemove` (`() => void`), `accept` (`string`, default `'.pdf,.docx'`), `maxSizeBytes` (`number`, default `5242880`), `required` (`boolean`, default `false`), `hint` (`string`), `error` (`string`), `onValidationError` (`(message) => void`), `className` | `DocumentCard`, `Badge`, `lucide-react` (Upload, AlertCircle), `utils/validators`, `utils/formatters` |
| `DocumentCard` | Planned | Compact attached-document summary card displaying filename, normalized file type badge (`PDF`/`DOCX`), formatted size, and accessible remove/replace controls | `file` (`{ name, type, size }`), `onRemove` (`() => void`), `onReplace` (`() => void`, optional), `error` (`string`), `disabled` (`boolean`), `className` | `Badge`, `Button`, `lucide-react` (FileText, RefreshCw, X), `utils/formatters` |
| `Card` | Implemented | Structural surface container with hairline border and optional header/footer slots | `variant` (`'default' \| 'muted' \| 'booth'`), `padding` (`'none' \| 'sm' \| 'md' \| 'lg'`), `header` (`ReactNode`), `footer` (`ReactNode`), `className`, `children` | None |
| `Badge` | Implemented | Compact status, format, file type, or readiness band indicator | `tone` (`'neutral' \| 'cobalt' \| 'emerald' \| 'amber' \| 'crimson'`), `size` (`'sm' \| 'md'`), `className`, `children` | None |
| `Modal` | Implemented | Accessible dialog overlay with Escape close, backdrop click, scroll lock, and focus trapping/restoration | `isOpen` (`boolean`), `onClose` (`() => void`), `title` (`string`), `description` (`string`), `children`, `footer` (`ReactNode`), `size` (`'sm' \| 'md' \| 'lg'`), `className` | `framer-motion`, `lucide-react` (X), `Button` |
| `Tabs` | Implemented | Keyboard-accessible horizontal tab switcher (`ArrowLeft`/`ArrowRight`/`Home`/`End`) with optional badges and `role="tabpanel"` rendering | `items` (`Array<{ id, label, badge?, content? }>`), `activeId` (`string`), `onChange` (`(id) => void`), `ariaLabel` (`string`), `className`, `panelClassName`, `children` | `Badge` |
| `AccordionItem` | Implemented | Expandable disclosure row with reduced-motion support used for per-question feedback and FAQs | `title` (`ReactNode`), `meta` (`ReactNode`), `isOpen` (`boolean`), `onToggle` (`() => void`), `children`, `className` | `framer-motion`, `lucide-react` (ChevronDown) |
| `EmptyState` | Implemented | Direct, actionable empty state when lists or history have zero items | `icon` (`ComponentType`), `title` (`string`), `description` (`string`), `actionLabel` (`string`), `onAction` (`() => void`) | `Button` |
| `ProgressBar` | Implemented | Linear completion or competency score bar | `value` (`number` 0–100), `label` (`string`), `tone` (`'cobalt' \| 'emerald' \| 'amber' \| 'crimson'`), `showValue` (`boolean`) | None |

---

### 3.2 Navigation & Shell Components (`frontend/src/components/navigation/`)

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `BrandMark` | Implemented | Crisp geometric PrepForge wordmark & emblem linking to `/` or `/dashboard`, with optional tagline | `to` (`string`), `variant` (`'light' \| 'dark'`), `compact` (`boolean`), `showTagline` (`boolean`) | `react-router-dom` |
| `PublicHeader` | Implemented | Top navigation for Landing Page with mobile menu toggle | `isAuthenticated` (`boolean`), `onOpenMenu` | `BrandMark`, `Button`, `react-router-dom`, `lucide-react` |
| `PublicFooter` | Implemented | Grounded footer for Landing Page with key links and project scope notice | None | `BrandMark`, `react-router-dom` |
| `AppSidebar` | Implemented | Persistent desktop navigation rail & responsive mobile drawer for logged-in workspace | `user` (`{ name, email, targetTrack }`), `onLogout` (`() => void`), `mobileOpen` (`boolean`), `onCloseMobile` (`() => void`) | `BrandMark`, `framer-motion`, `react-router-dom`, `lucide-react` |
| `AppTopBar` | Implemented | Compact mobile/tablet header bar inside `AppLayout` triggering sidebar drawer and quick actions | `pageTitle` (`string`), `onOpenSidebar` (`() => void`), `action` (`ReactNode`) | `lucide-react` |
| `InterviewTopBar` | Implemented | Minimal distraction-free header for Interview Room | `sessionTitle` (`string`), `currentStep` (`number`), `totalSteps` (`number`), `formattedTime` (`string`), `isPaused` (`boolean`), `onTogglePause` (`() => void`), `onRequestEnd` (`() => void`) | `BrandMark`, `Button`, `Badge`, `lucide-react` |

---

### 3.3 Layout Shells (`frontend/src/layouts/`)

| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `PublicLayout` | Implemented | Wraps public Landing Page with `PublicHeader`, `<main>`, and `PublicFooter` | `children` (or React Router `<Outlet />`) | `PublicHeader`, `PublicFooter`, `AuthContext` |
| `AuthLayout` | Implemented | Split two-column frame for Login & Registration with brand context panel | `heading` (`string`), `subheading` (`string`), `children` | `BrandMark`, `react-router-dom`, `lucide-react` |
| `AppLayout` | Implemented | Authenticated workspace grid with `AppSidebar`, `AppTopBar`, and scrollable content frame | `title` (`string`), `headerAction` (`ReactNode`), `onLogout` (`() => void`, optional), `children` | `AppSidebar`, `AppTopBar`, `AuthContext` |
| `InterviewLayout` | Implemented | Full-viewport focused workspace with `InterviewTopBar` and centered/split practice stage | `topBarProps` (`object`), `children` | `InterviewTopBar` |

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
| `HeroSpecimen` | Planned | Interactive right-hand preview on Landing hero showing a live sample prompt, pacing meter, and rubric score breakdown | `tracks` (`Array<TrackSample>`) | `Card`, `Badge`, `Tabs`, `ProgressBar` |
| `TrackPreviewSection` | Planned | Interactive role-track explorer demonstrating real question styles and evaluated criteria | `tracks` (`Array<TrackSample>`), `onStartTrack` (`(trackId) => void`) | `Tabs`, `Card`, `Badge`, `Button` |
| `WorkflowOverview` | Planned | Structured 3-step explanation of the preparation loop (Configure, Rehearse, Review Dossier) | `steps` (`Array<{ stepNumber, title, description, detail }>`) | `lucide-react` |

#### Authentication (`frontend/src/components/auth/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `PasswordField` | Planned | Specialized `Input` wrapper adding show/hide password toggle and optional strength hint | `id`, `label`, `value`, `onChange`, `error`, `showStrength` (`boolean`), `autoComplete` | `Input`, `lucide-react` (Eye, EyeOff) |
| `DemoAccessBanner` | Planned | Clear, honest notice offering one-click simulated candidate sign-in during frontend preview | `onDemoLogin` (`() => void`), `loading` (`boolean`) | `Button`, `Card` |

#### Dashboard (`frontend/src/components/dashboard/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `MetricTile` | Planned | Compact quantitative KPI display (value, label, concise context delta) | `label` (`string`), `value` (`string \| number`), `context` (`string`), `icon` (`ComponentType`) | `Card` |
| `SessionHistoryTable` | Planned | Filterable list/table of completed and paused interview sessions | `sessions` (`Array<SessionSummary>`), `filterTrack` (`string`), `onFilterChange` (`(track) => void`), `onSelectSession` (`(sessionId) => void`) | `Card`, `Badge`, `Select`, `Button`, `EmptyState`, `utils/formatters` |
| `FocusRecommendationCard` | Planned | Highlights lowest-scoring competency and launches `/setup` pre-configured to target it | `recommendation` (`{ competency, currentScore, targetTrack, rationale }`), `onPracticeNow` (`(config) => void`) | `Card`, `Button`, `Badge` |

#### Interview Setup (`frontend/src/components/setup/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `JobDescriptionInput` | Planned | Optional dual-mode Job Description input switching between PDF/DOCX file upload (`FileUploadField`) and manual text paste (`Textarea`); never blocks setup when empty | `mode` (`'file' \| 'text'`), `onModeChange` (`(mode) => void`), `file` (`FileMeta \| null`), `onFileSelect` (`(file) => void`), `onFileRemove` (`() => void`), `text` (`string`), `onTextChange` (`(val) => void`), `error` (`string`), `onValidationError` (`(msg) => void`) | `Tabs`, `FileUploadField`, `Textarea` |
| `OptionSelectorGroup` | Planned | Accessible radio-card / segmented selector group for single-choice config (Level, Format, Duration) | `legend` (`string`), `options` (`Array<{ value, label, description? }>`), `value` (`string`), `onChange` (`(val) => void`), `columns` (`1 \| 2 \| 3`) | None |
| `CompetencyToggleGroup` | Planned | Multi-select pill/chip selector for focus competencies with min/max guidance | `legend` (`string`), `options` (`Array<{ value, label }>`), `selected` (`Array<string>`), `onToggle` (`(val) => void`) | None |
| `SessionBriefPanel` | Planned | Sticky right-column blueprint summary showing mandatory inputs (Resume, Target Role), optional context (JD, Company, GitHub project URL), question count, timing, rubric weights, and launch CTA | `config` (`SetupConfig`), `canLaunch` (`boolean`), `missingRequirements` (`Array<string>`), `onLaunch` (`() => void`), `isLaunching` (`boolean`) | `Card`, `Badge`, `Button`, `lucide-react` |

#### Interview Room (`frontend/src/components/room/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `AcousticStage` | Planned | Low-glare slate panel (`booth` surface) displaying the active question, category, AI state pill, and optional hint disclosure | `question` (`QuestionItem`), `questionIndex` (`number`), `totalQuestions` (`number`), `aiStatus` (`'idle' \| 'prompting' \| 'listening' \| 'evaluating'`), `showHint` (`boolean`), `onToggleHint` (`() => void`) | `Card`, `Badge`, `Button`, `lucide-react` |
| `ResponseWorkspace` | Planned | Candidate response area combining `Textarea` (with optional code-style monospace toggle) and simulated audio controls | `answerText` (`string`), `onChangeText` (`(val) => void`), `inputMode` (`'text' \| 'audio'`), `onChangeMode` (`(mode) => void`), `isRecording` (`boolean`), `onToggleRecording` (`() => void`), `isCodeMode` (`boolean`), `onToggleCodeMode` (`() => void`), `onSubmit` (`() => void`), `onSaveDraft` (`() => void`), `isSubmitting` (`boolean`) | `Textarea`, `Button`, `AudioLevelMeter`, `lucide-react` |
| `AudioLevelMeter` | Planned | Calm, realistic simulated microphone status & pulsing bar indicator when recording is active | `isRecording` (`boolean`), `elapsedSeconds` (`number`) | `framer-motion` |
| `QuestionQueueDrawer` | Planned | Collapsible side/bottom rail listing all session questions, answered status, and private scratchpad notes | `questions` (`Array<QuestionItem>`), `currentIndex` (`number`), `answersById` (`Record<string, AnswerDraft>`), `scratchpad` (`string`), `onChangeScratchpad` (`(val) => void`), `onSelectQuestion` (`(index) => void`) | `Card`, `Badge`, `Textarea` |

#### Interview Results (`frontend/src/components/results/`)
| Component | Status | Responsibility | Expected Props | Dependencies |
| --- | --- | --- | --- | --- |
| `DossierHeader` | Planned | Top evaluation banner showing overall readiness score, band badge, session metadata, and retake/return actions | `session` (`SessionResult`), `onRetake` (`() => void`), `onBackToDashboard` (`() => void`) | `Card`, `Badge`, `Button`, `utils/formatters` |
| `EvaluationSummary` | Planned | High-level strengths, priority improvement area, and `CompetencyChart` | `summary` (`{ overview, topStrength, priorityGap, competencies }`) | `Card`, `CompetencyChart`, `lucide-react` |
| `QuestionFeedbackList` | Planned | List of `AccordionItem` entries unpacking each question's response, score, what worked, missed signals, and suggested reframing | `evaluations` (`Array<QuestionEvaluation>`) | `AccordionItem`, `Badge`, `Card` |

---

## 4. Upload Validation & Error State Rules

All file uploads (`FileUploadField` + `DocumentCard`, validated via `utils/validators.js`) share consistent client-side rules:
- **Mandatory vs. Optional Scope**: **Resume** and **Target Role** are the **only** mandatory inputs in Interview Setup. **Job Description** (PDF/DOCX upload or manual text), **Company Name**, and **GitHub repository/project URL** are strictly **optional**—their absence never blocks starting an interview, and all fields clearly indicate `(Required)` or `(Optional)` in their labels.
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
