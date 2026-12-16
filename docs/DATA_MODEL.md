# PrepForge — Session Data Model & Persistence Architecture

> **Status:** Current Frontend Implementation (Phase 6B Audit)  
> **Scope Note:** This document describes the active client-side `localStorage` persistence model and distinguishes implemented frontend behavior from planned FastAPI + MongoDB integration.

---

## 1. Architecture Separation

PrepForge separates state and persistence responsibilities into five layers without introducing a heavy external state library:

1. **UI Components (`src/components/**`)**: Presentational, props-driven components with zero direct service or `localStorage` calls.
2. **Page Orchestration (`src/pages/**`, `src/context/InterviewContext.jsx`)**: Route-level views (`DashboardPage`, `InterviewSetupPage`, `InterviewRoomPage`, `InterviewResultsPage`) that hold transient form state (including non-serializable `File` references) and coordinate async service calls.
3. **Domain & Service Facades (`src/services/dashboardService.js`, `interviewSetupService.js`, `interviewService.js`, `authService.js`)**: Asynchronous `Promise`-returning API boundaries enforcing validation, status transitions, bounds clamping, and deterministic mock responses. Page components never read or write `localStorage` directly.
4. **Persistence Adapter (`src/services/sessionStorage.js`)**: Single unified `localStorage` adapter managing schema versioning (`schemaVersion: 2`), legacy migration, record sanitization, deduplication, `File`/`Blob` stripping, and corrupted-storage recovery.
5. **Static Fixtures (`src/data/*.js`)**: Deterministic sample datasets (`DASHBOARD_SAMPLE_SESSIONS`, `MOCK_SESSIONS`, `INTERVIEW_QUESTIONS`, `QUESTION_BANK`, `resultSamples.js`).

---

## 2. Storage Format & Versioning

Sessions are persisted under the `localStorage` key:

```text
prepforge_mock_sessions
```

### Schema v2 Envelope (Current)

```json
{
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T04:30:00.000Z",
  "sessions": [
    { ...SessionRecord }
  ]
}
```

### Migration Strategy (`v1` → `v2`)

- **Legacy v1 format**: Bare JSON array `[ ... ]` persisted prior to Phase 6B.
- **Non-destructive upgrade**: `readSessionStore()` detects an array payload at key `prepforge_mock_sessions`, sanitizes and deduplicates each record (mapping legacy `evaluations`, `durationMinutes`, and `summary` fields when missing canonical fields), upgrades it cleanly into `{ schemaVersion: 2, updatedAt, sessions }` **without discarding existing user sessions**, and persists the v2 envelope back to storage.
- **Corrupted or unsupported storage recovery**: Invalid JSON, non-object/non-array payloads, unsupported future `schemaVersion` values, or arrays containing zero valid session records trigger cleanup (`removeItem`), restore merged baseline sample sessions, and surface a non-blocking `storageWarning` string to UI pages.

---

## 3. Canonical Session Record Schema (Frontend v2)

| Group | Field | Type | Constraints / Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Metadata** | `id` | `string` | Required, unique, non-empty | Session identifier (`sess-...`). |
| | `targetRole` | `string` | Default `'Software Engineer'` | Mandatory candidate role title. |
| | `companyName` | `string` | Optional, default `''` | Optional target company framing. |
| | `interviewType` | `string` | Default `'Technical mock interview'` | Session mode label. |
| **Config** | `roundTypes` | `string[]` | Required (`>= 1` entries, default `['TR']` on legacy records) | Selected interview round types (`'HR'`, `'TR'`, `'MR'`, `'Custom'`). |
| | `customRoundName` | `string` | Required (`>= 2` chars) when `'Custom'` in `roundTypes`, else `''` | User-defined custom round label preserved alongside standard `roundTypes`. |
| | `difficulty` | `'easy' \| 'medium' \| 'hard'` | Default `'medium'` | Interview depth setting calibrated at setup; future AI prompt input. |
| | `additionalInstructions` | `string` | Optional, max `300` chars, default `''` | Candidate preparation focus notes passed as future AI generation context. |
| | `date` | `string` | `YYYY-MM-DD` or ISO timestamp | Display date for lists and headers. |
| | `createdAt` | `string` | ISO-8601 timestamp or `''` | Session creation timestamp. |
| | `updatedAt` | `string` | ISO-8601 timestamp or `''` | Last state mutation timestamp. |
| | `completedAt` | `string` | ISO-8601 timestamp or `''` | Completion timestamp (`status === 'completed'`). |
| **Materials** | `materialsUsed.resumeFileName` | `string` | Default `'Not attached'` | Original resume filename (metadata only). |
| | `materialsUsed.resumeFileSize` | `number` | `>= 0`, integer bytes | Resume byte length. |
| | `materialsUsed.resumeFileType` | `string` | MIME type or `''` | Resume MIME string. |
| | `materialsUsed.hasJobDescription` | `boolean` | `false` default | Whether optional JD was provided. |
| | `materialsUsed.jobDescriptionMode` | `'file' \| 'text' \| 'none'` | Default `'none'` | Source method of JD context. |
| | `materialsUsed.jobDescriptionFileName` | `string` | Optional, default `''` | JD filename when `mode === 'file'`. |
| | `materialsUsed.jobDescriptionFileSize` | `number` | `>= 0` | JD file byte length. |
| | `materialsUsed.jobDescriptionTextLength` | `number` | `>= 0` | JD character count when `mode === 'text'`. |
| | `materialsUsed.githubUrl` | `string` | Trimmed URL or `''` | Optional GitHub repository link. |
| **Questions** | `questionIds` | `string[]` | Deduplicated valid IDs | Ordered question identifiers for the session (`INTERVIEW_QUESTIONS` / `QUESTION_BANK`). Empty `[]` permitted only when explicitly set. |
| **Answers** | `answersById` | `Record<string, AnswerEntry>` | Keyed by valid session question ID | Candidate responses (`{ text: string, savedAt: string }`). Never altered by results generation. |
| **Progress** | `currentQuestionIndex` | `number` | Integer clamped to `[0, max(0, questionIds.length - 1)]` | Active question pointer recovered across refreshes. |
| | `elapsedSeconds` | `number` | Integer `>= 0`, monotonic | Elapsed active interview seconds. |
| | `durationSeconds` | `number` | Integer `>= elapsedSeconds` | Canonical total session duration in seconds. |
| **Lifecycle** | `status` | `'in-progress' \| 'paused' \| 'completed'` | Default `'in-progress'` | Authoritative state machine status. |
| **Results** | `overallScore` | `number \| null` | `0..100` when `completed`, `null` otherwise | Illustrative readiness score synced across Dashboard and Results. |
| | `evaluation` | `object \| undefined` | Optional illustrative fixture override | Historical baseline breakdowns (`overallScore`, `interpretation`, `breakdown`). |

> **Security & Serializability Rule:** Raw browser `File` and `Blob` objects are rejected by `isBrowserFile()` guards during sanitization and exist only in transient React component state during setup.

---

## 4. Data Relationships

```text
SessionRecord (1)
 ├── materialsUsed (1 embedded object — serializable setup metadata)
 ├── questionIds (Ordered references ──▶ INTERVIEW_QUESTIONS / QUESTION_BANK)
 ├── answersById (Map keyed by questionId ──▶ { text, savedAt })
 └── evaluation (Optional sample fixture ──▶ merged with resultSamples.js at read time)
```

---

## 5. Lifecycle States & Valid Transitions

```text
   [createPreparedSession]
             │
             ▼
       ┌─────────────┐  pauseInterviewSession()   ┌────────┐
       │ in-progress │ ─────────────────────────▶ │ paused │
       └─────────────┘ ◀───────────────────────── └────────┘
             │         resumeInterviewSession()       │
             │                                        │
             └───────────┐            ┌───────────────┘
                         ▼            ▼
                  endInterviewSession()
                         │
                         ▼
                   ┌───────────┐
                   │ completed │  (terminal / immutable)
                   └───────────┘
```

### Enforced Rules

1. **Creation uniqueness**: `createSessionRecord()` rejects duplicate `id` values and cannot overwrite an existing session.
2. **Completed immutability**: Once `status === 'completed'`, `assertMutableSession()` and `canTransitionSessionStatus()` block saving answers, navigating progress, pausing, resuming, and ending a second time.
3. **Results gating**: `getInterviewResults()` returns `status: 'incomplete'` whenever `session.status !== 'completed'`, preventing premature evaluation reports.
4. **Answer preservation**: `endInterviewSession()` and `getInterviewResults()` sanitize keys without mutating candidate answer text or fabricating unanswered responses.

---

## 6. Future Backend API & MongoDB Mapping (Not Implemented Yet)

| Current Frontend Service Call | Planned FastAPI Endpoint | Target MongoDB Collection(s) |
| :--- | :--- | :--- |
| `getDashboardOverview()` | `GET /api/v1/dashboard/overview` | `sessions`, `skill_recommendations` |
| `createPreparedSession(payload)` | `POST /api/v1/sessions` (multipart / JSON) | `sessions`, `documents` (accepts `targetRole`, `roundTypes`, `customRoundName`, `difficulty`, optional `additionalInstructions`, `companyName`, `githubUrl`, Resume & optional JD inputs to drive future AI question generation. Future backend resume parsing will detect repository URLs inside resumes and display the GitHub recommendation conditionally.) |
| `getInterviewSession(sessionId)` | `GET /api/v1/sessions/{sessionId}` | `sessions` |
| `getInterviewQuestions(session)` | `GET /api/v1/sessions/{sessionId}/questions` | `sessions`, `questions` |
| `saveSessionAnswer(...)` | `PUT /api/v1/sessions/{sessionId}/answers/{questionId}` | `sessions` |
| `updateQuestionProgress(...)` | `PATCH /api/v1/sessions/{sessionId}/progress` | `sessions` |
| `pauseInterviewSession(...)` | `POST /api/v1/sessions/{sessionId}/pause` | `sessions` |
| `resumeInterviewSession(...)` | `POST /api/v1/sessions/{sessionId}/resume` | `sessions` |
| `endInterviewSession(...)` | `POST /api/v1/sessions/{sessionId}/complete` | `sessions`, `evaluations` |
| `getInterviewResults(sessionId)` | `GET /api/v1/sessions/{sessionId}/results` | `sessions`, `evaluations` |

When transitioning to FastAPI + MongoDB:
1. Replace internals inside `src/services/*.js` with authenticated HTTP `fetch`/client calls targeting `/api/v1/*` while preserving the existing returned Promise shapes (`{ session }`, `{ questions }`, `{ status, session, report }`).
2. Keep `sessionStorage.js` strictly as an optional client-side draft cache rather than the source of truth once server persistence is live.
3. Enforce the same state-machine transitions (`in-progress` / `paused` / `completed`) and ownership checks server-side in FastAPI using MongoDB atomic updates (`find_one_and_update` with status preconditions).
