# PrepForge — Frontend Architecture & Product Specification

## 1. Project Overview

**PrepForge** (*Build and refine interview skills*) is an AI-powered interview preparation platform designed to help candidates practice, structure, and evaluate their performance across technical, behavioral, and role-specific interviews.

This repository currently covers **Phase 1: Frontend Application Only**. The backend will be implemented separately in a future phase using **Python and FastAPI**. All application flows in this phase operate entirely on structured mock data, deterministic mock service simulations, and local browser state (`React Context` + `localStorage` persistence where helpful for session continuity).

### Product Positioning
PrepForge is designed as a calm, focused **assessment studio and candidate dossier** to build and refine interview skills, not a noisy gamified dashboard. Every screen prioritizes reading clarity, structured evaluation feedback, low cognitive friction during timed practice, and clear next-step coaching.

---

## 2. Product Goals

1. **Realistic Practice Environment**: Provide an uncluttered, distraction-free Interview Room with realistic pacing, question progression, response drafting/voice-toggle simulation, and contextual rubric cues.
2. **Actionable Diagnostic Feedback**: Turn practice sessions into structured scorecards (overall readiness, competency breakdowns, per-question strengths, missed signals, and concrete reframing suggestions).
3. **Configurable Session Blueprints**: Allow candidates to tailor interviews by role track, seniority/difficulty, interview format (Behavioral, Technical, System Design, Mixed), focus areas, and duration before entering the room.
4. **Longitudinal Progress Visibility**: Surface readiness trends, recent session history, and targeted weak-area recommendations on the Dashboard.
5. **Backend-Ready Frontend Architecture**: Isolate all data access, session scoring, and auth state behind clean `services/` interfaces so swapping mock adapters for FastAPI REST/WebSocket endpoints requires minimal UI changes.

---

## 3. Functional Requirements by Screen

### 3.1 Landing Page (`/`)
- **Hero Section**: Left-aligned product thesis, clear value proposition in plain language, primary CTA (`Start practice session` / `Create free account`), secondary CTA (`Explore sample report`), paired with an interactive **Live Rubric & Prompt Specimen** showing a realistic interview prompt and structured evaluation breakdown.
- **Core Capabilities**: Focused overview of how PrepForge structures preparation (Session Configuration, Timed Practice Room, Rubric-Based Evaluation) without generic marketing fluff.
- **Role Track Showcase**: Interactive preview tabs for sample tracks (Frontend Engineering, Backend & APIs, Product Management, Behavioral Leadership) showing example prompt types and evaluated competencies.
- **Footer**: Clean navigation links, product scope note, and sign-in/registration entry points.

### 3.2 Login (`/login`)
- Split studio layout pairing a concise context panel (what awaits inside) with a focused sign-in form.
- Email and password inputs with client-side validation, password visibility toggle, inline field-level error messaging, and accessible labels.
- Demo quick-fill or one-click simulated sign-in option clearly labeled as local preview access.
- Link to Registration (`/register`) and return link to Landing Page (`/`).
- Redirects authenticated mock user to `/dashboard` (or intended protected route).

### 3.3 Registration (`/register`)
- Matching split studio layout for visual continuity with Login.
- Fields: Full name, Email address, Target role track (optional initial preference), Password, and Confirm password.
- Client-side validation (email format, password length/strength indicator, matching confirmation).
- Simulated account creation via `authService` storing mock user profile in `AuthContext` and routing directly to `/dashboard` (or onboarding defaults).

### 3.4 Dashboard (`/dashboard`)
- **Workspace Header**: Contextual greeting, active target track indicator, and direct `New interview` primary action.
- **Readiness Snapshot**: Key metrics (Average readiness score, Completed sessions, Current streak/practice cadence, Primary focus area) presented cleanly without visual clutter.
- **Performance Trajectory & Competency Balance**: Recharts visualizations showing readiness score trend over recent sessions and competency balance across Communication, Technical Depth, Structure, and Problem Solving.
- **Session History**: Filterable/searchable list of past mock interviews showing role, format, date, duration, score badge, and direct action (`View report` or `Resume`).
- **Recommended Practice**: Targeted next-session suggestions based on lowest-scoring competencies in mock history, linking directly to `/setup` with pre-filled parameters.

### 3.5 Interview Setup (`/setup`)
- Two-column configuration layout:
  - **Left Column (Configuration Form)** — clearly labels required vs. optional fields so candidates know at a glance what is needed to start:
    - **Mandatory Inputs (Only Required Fields)**:
      1. **Resume Upload (Required — PDF/DOCX)**: Drag-and-drop and click-to-browse file upload with client-side file type (`.pdf`, `.docx`) and size (`> 0 B`, `<= 5 MB`) validation, inline error states, and an attached document card displaying filename, file type badge, formatted size, and **remove / replace** controls.
      2. **Target Role (Required)**: Role selection from curated tracks or direct custom role title entry (e.g., Senior Frontend Engineer, Backend API Engineer).
    - **Optional Context Inputs (Candidates may proceed without these)**:
      3. **Job Description (Optional)**: Dual-mode alternative input—either upload a **PDF/DOCX file** (reusing file validation, document card, and remove/replace controls) *or* enter/paste **manual text** directly. Leaving both blank is completely valid.
      4. **Company Name (Optional)**: Target company name to add optional framing in the session brief and interviewer prompts.
      5. **GitHub Repository / Project URL (Optional)**: Optional link to a GitHub repository or project (validated for URL format only if provided) to add simulated technical project context.
    - **Session Parameters**:
      6. Experience Level (Entry / Mid-Level / Senior / Staff).
      7. Interview Format (Behavioral, Technical Concepts, System Design, Mixed).
      8. Duration & Question Count (e.g., 15 min / 3 questions, 30 min / 5 questions, 45 min / 7 questions).
      9. Focus Competencies (multi-select chips: Communication Clarity, Architecture, Algorithms, STAR Framing, Trade-off Analysis).
      10. Input Mode Preference (Text Response / Simulated Audio Prompt & Response).
  - **Right Column (Sticky Session Brief)**: Live summary of the generated interview blueprint reflecting the mandatory Resume + Target Role plus any optional context provided (JD, Company Name, GitHub repository/project URL), estimated time, question breakdown, and evaluated rubric criteria. Allows clicking `Enter interview room` as soon as the two mandatory inputs (Resume and Target Role) are valid—never blocking users who skip optional fields. All material processing and prompt tailoring are mocked in Phase 1.

### 3.6 Interview Room (`/interview/:sessionId`)
- **Dedicated Distraction-Free Layout**: Minimal top bar only (Session title showing Target Role and optional Company Name, Question progress indicator `Question 2 of 5`, elapsed/remaining countdown timer, `Pause`, and `End session` confirmation trigger). No main app sidebar.
- **Context-Aware Mock Prompts**: Uses the configured materials from Interview Setup (mandatory Resume metadata and Target Role, plus optional Company Name, Job Description file/text, and GitHub repository/project URL when provided) via `interviewService` to tailor mock prompt selection and contextual interviewer framing.
- **Acoustic Stage & Prompt Panel**:
  - Current question prompt with clear category tag and optional `Show hint` toggle.
  - Simulated AI interviewer presence indicator (Idle, Speaking prompt, Listening, Evaluating) using subtle status indicators—never flashy neon animations.
  - **Response Workspace**: Supports structured written response editor (and optional scratchpad/code-style monospace toggle for technical prompts) plus a simulated microphone toggle with live-style audio level indicator and elapsed answer timer.
- **Navigation & Submission**:
  - `Save draft`, `Previous` (if revisiting allowed), `Submit answer` (advances to next question or triggers evaluation transition on final question).
  - Side/collapsible **Question Queue & Notes** panel for tracking completed vs. remaining prompts, reviewing attached session context summary, and jotting quick bullet points before speaking/typing.
- **End Session Guard**: Confirmation modal if ending early with unanswered questions.

### 3.7 Interview Results (`/results/:sessionId`)
- **Candidate Dossier Header**: Session metadata (target role, company name if provided, level, format, attached materials summary, date, duration), overall readiness score & band (e.g., `84 / 100 — Strong Readiness`), and actions (`Retake similar session`, `Back to dashboard`).
- **Executive Summary & Competency Breakdown**:
  - Recharts Radar or Horizontal Bar comparison across evaluated competencies (e.g., Structure, Clarity, Technical Accuracy, Depth, Trade-offs).
  - Concise narrative summary of strengths and highest-leverage improvement area.
- **Question-by-Question Evaluation**:
  - Expandable accordion/list for every question answered in the session.
  - Shows: Prompt asked, Candidate's submitted response, Question score, **What worked well**, **Missed signals**, and **Suggested reframing / stronger phrasing**.
- **Next Steps Callout**: Actionable button launching `/setup` pre-configured for the candidate's weakest competency.

---

## 4. Technology Stack

| Layer | Technology | Purpose & Constraints |
| --- | --- | --- |
| UI Library | **React** (v18+) | Functional components and hooks only |
| Build Tool | **Vite** | Fast local dev server and ES module bundling |
| Language | **JavaScript (ES2022+)** | **No TypeScript** (`.js` / `.jsx` files only; JSDoc comments optional for complex shapes) |
| Styling | **Tailwind CSS** | Utility-first styling backed by CSS custom properties defined in `design-system.md` |
| Routing | **React Router** (`react-router-dom`) | Client-side routing, protected route wrapper for authenticated app views |
| Icons | **Lucide React** | Consistent `1.5px`–`1.75px` stroke icons sized cleanly to UI scale |
| Charts | **Recharts** | Readiness trajectory line/area chart and competency breakdown charts |
| Motion | **Framer Motion** | Restraint-driven transitions (question transitions, drawers, accordions, modal presence) |

### Dependency Discipline
- Do **not** install component libraries (MUI, Chakra, AntD, Shadcn CLI bundles), state managers (Redux, Zustand), or CSS-in-JS libraries unless explicitly approved later.
- Keep `package.json` lean with only the listed stack plus standard Tailwind/Vite dev tooling.

---

## 5. Proposed Repository & Frontend Folder Structure

The repository root will eventually be organized into separate `frontend/` and `backend/` directories, with all current frontend application files and frontend planning documentation housed inside `frontend/`:

```text
InterveuAI/
├── README.md
├── backend/                          # Future Phase 2 Python + FastAPI + MongoDB service (not created yet)
└── frontend/                         # All current frontend files & documentation reside here
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── prompt.md
    ├── components.md
    ├── design-system.md
    └── src/
        ├── main.jsx                  # Application entry point & global CSS import
        ├── App.jsx                   # Router configuration & top-level providers
        ├── index.css                 # Tailwind directives, font imports, CSS design tokens
        ├── assets/                   # Static brand marks, SVG illustrations (if any)
        ├── components/               # Reusable & feature-scoped UI components (created incrementally as needed)
        │   ├── ui/                   # Foundational primitives (Button, Input, FileUploadField, DocumentCard, etc.)
        │   ├── navigation/           # Header, AppSidebar, MobileNav, InterviewTopBar
        │   ├── charts/               # Recharts wrappers (ReadinessTrendChart, CompetencyChart)
        │   ├── landing/              # Landing-specific sections & interactive preview specimen
        │   ├── auth/                 # PasswordField, DemoAccessBanner
        │   ├── dashboard/            # MetricTile, SessionHistoryTable, FocusRecommendationCard
        │   ├── setup/                # JobDescriptionInput, OptionSelectorGroup, SessionBriefPanel
        │   ├── room/                 # AcousticStage, ResponseWorkspace, AudioLevelMeter, QuestionQueueDrawer
        │   └── results/              # DossierHeader, QuestionFeedbackList, EvaluationSummary
        ├── context/                  # Global React Context providers
        │   ├── AuthContext.jsx       # Mock user session state & login/logout/register actions
        │   └── InterviewContext.jsx  # Active interview config, uploaded materials metadata, drafts, timer state
        ├── data/                     # Static mock datasets & domain constants
        │   ├── tracks.js             # Role tracks, difficulty levels, formats, competencies
        │   ├── questionBank.js       # Curated mock questions with hints & evaluation rubrics
        │   ├── mockSessions.js       # Pre-populated historical sessions & detailed results
        │   └── mockUser.js           # Default demo user profile
        ├── hooks/                    # Custom reusable React hooks
        │   ├── useTimer.js           # Countdown / elapsed timer with pause & reset
        │   ├── useLocalStorage.js    # Safe localStorage persistence helper
        │   └── useDocumentTitle.js   # Updates page <title> per route for accessibility
        ├── layouts/                  # Page shell wrappers separated from page logic
        │   ├── PublicLayout.jsx      # Marketing/landing header + footer shell
        │   ├── AuthLayout.jsx        # Split-screen authentication shell
        │   ├── AppLayout.jsx         # Authenticated workspace shell (Sidebar + Header + Outlet)
        │   └── InterviewLayout.jsx   # Distraction-free room shell (Minimal TopBar + Full Stage)
        ├── pages/                    # Route-level page components (compose layouts, hooks & features)
        │   ├── LandingPage.jsx
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── InterviewSetupPage.jsx
        │   ├── InterviewRoomPage.jsx
        │   ├── InterviewResultsPage.jsx
        │   └── NotFoundPage.jsx
        ├── services/                 # Mock async service adapters (FastAPI integration boundary)
        │   ├── authService.js        # Mock login, register, logout, getCurrentUser
        │   ├── sessionStorage.js     # Shared localStorage session store, baseline seeding, and sanitization
        │   ├── interviewSetupService.js # Mock interview setup validation and prepared session creation
        │   ├── interviewService.js   # Session lifecycle guards, questions, answers, pause/resume, results
        │   └── dashboardService.js   # Fetch dashboard stats, session history, recommendations
        └── utils/                    # Pure helper functions (no React or side effects)
            ├── formatters.js         # Duration, date, file size, score band, and progress formatters
            ├── validators.js         # Auth, setup, URL, and PDF/DOCX file validation rules
            └── scoring.js            # Deterministic mock rubric evaluator for submitted answers
```

---

## 6. Architecture & Coding Conventions

1. **JavaScript Standards**:
   - Use `.jsx` for files returning JSX and `.js` for pure logic, services, data, and utilities.
   - Use named exports for reusable components and utilities; default exports may be used for route pages if desired, or consistent named exports across the board (prefer consistent named exports for components and default/named consistently for pages).
2. **Separation of Concerns**:
   - **Layouts** (`layouts/`) define structural chrome and responsive shells; they do not fetch domain data.
   - **Pages** (`pages/`) orchestrate route params, call hooks/services, and pass data down to presentational components.
   - **Components** (`components/`) render UI cleanly from props; keep files focused and concise (target `< 200` lines per component).
   - **Services** (`services/`) encapsulate async boundaries (`Promise`-based, optional realistic `250ms–450ms` simulated delay) so future FastAPI calls drop in seamlessly.
   - **Data** (`data/`) holds static mock fixtures; never hardcode large mock arrays inside JSX files.
3. **Accessibility Floor**:
   - Semantic HTML (`<main>`, `<nav>`, `<header>`, `<section>`, `<button>` vs `<a>`).
   - Explicit `<label htmlFor="...">` associations on every form field; `aria-describedby` for errors and hints.
   - Visible keyboard focus rings (`focus-visible`) on every interactive control.
   - Respect `prefers-reduced-motion` for all Framer Motion transitions.
   - Proper heading hierarchy (`h1` -> `h2` -> `h3`) without skipping levels.
4. **Copy & Tone**:
   - Sentence case for headings, labels, and buttons (never all-caps decorative labels).
   - Active-voice button text (`Start practice session`, `Submit answer`, `Save draft`).
   - Honest, clear error and empty states that tell the user what happened and how to proceed.

---

## 7. Frontend / Backend Boundaries

| Concern | Phase 1 (Current Frontend) | Phase 2 (Future Python / FastAPI Backend) |
| --- | --- | --- |
| Authentication | Simulated in `authService.js` + `AuthContext.jsx` using `localStorage` | JWT / session cookie via `/api/v1/auth/*` endpoints |
| Document Uploads (Resume / JD) | Client-side PDF/DOCX validation (`utils/validators.js`) + file metadata & mock context extraction in `interviewService.js` | Multipart upload (`POST /api/v1/documents`) + server-side PDF/DOCX text extraction |
| Question Generation | Selected & contextualized from `data/questionBank.js` using mandatory target role + resume metadata and optional company, JD, and GitHub project URL | Dynamic LLM/database retrieval via `POST /api/v1/interviews` |
| Answer Evaluation | Deterministic heuristic scoring in `utils/scoring.js` via `interviewService.js` | FastAPI AI evaluation pipeline via `POST /api/v1/interviews/{id}/submit` |
| Audio / Speech | Simulated mic state, waveform indicator, and timer | WebRTC / WebSocket streaming or audio upload transcription |
| Persistence | Mock arrays + `localStorage` session cache | MongoDB via FastAPI (Motor / PyMongo / Beanie) |
| Secrets & Keys | **Strictly zero** API keys, tokens, or `.env` secrets in frontend | Managed server-side inside FastAPI environment |

### Integration Contract Rule
Every function in `services/` must return a `Promise` resolving to plain serializable JSON-like objects matching realistic API response shapes (e.g., `{ session, questions }`, `{ user, error }`, `{ result }`). Pages and components must never import `data/*.js` directly when a `services/` method exists for that resource.

---

## 8. Important Development Rules

1. **Frontend-only scope**: Do not create backend files, server code, database connections, or real API calls.
2. **Never duplicate an existing component.**
3. **Always inspect `components.md` before creating a component.**
4. **Build incrementally**: Do not create every component in `components.md` upfront; implement components only as their screens/phases require them, and update `components.md` as components are implemented or modified.
5. **Keep `design-system.md` synchronized with actual styling decisions** and follow the installed `frontend-design` skill.
6. **Never put API keys or secrets in frontend code.**
7. **Use mock services and local state** so future FastAPI + MongoDB integration is straightforward.
8. **Do not implement actual authentication, document parsing backends, or AI functionality.**
9. **Maintain small, focused, reusable components**, ensure responsive layouts, and prioritize accessibility.
10. **Do not overwrite existing files without inspecting them first.**

---

## 9. Implementation Phases

1. **Phase 1 — Foundation & Design Tokens**:
   - Initialize Vite + React (JS) + Tailwind CSS + core dependencies (`react-router-dom`, `lucide-react`, `recharts`, `framer-motion`).
   - Configure `index.css`, `tailwind.config.js`, and Google Fonts (`IBM Plex Sans`, `IBM Plex Mono`).
   - Implement `utils/`, `data/`, `services/`, `hooks/`, and `context/`.
2. **Phase 2 — Core UI Primitives & Layouts**:
   - Build `components/ui/` primitives, `components/navigation/`, and all four `layouts/`.
3. **Phase 3 — Public & Auth Screens**:
   - Build Landing Page (including interactive specimen), Login Page, and Registration Page.
4. **Phase 4 — Authenticated Workspace (Dashboard & Setup)**:
   - Build Dashboard (charts, session history, recommendations) and Interview Setup (config form + sticky session brief).
5. **Phase 5 — Core Practice Loop (Interview Room & Results)**:
   - Build Interview Room (timer, acoustic stage, response editor, audio simulator, question queue, end-session guard) and Interview Results (dossier header, Recharts breakdown, per-question expandable feedback).
6. **Phase 6 — Verification & Refinement**:
   - Audit against `design-system.md` and `components.md`, verify responsive layouts (`375px` to `1440px`), keyboard navigation, empty/error states, and production build (`npm run build`).
