# PrepForge — Design System Specification

> **Design Direction: Architectural Assessment Studio & Candidate Dossier**
> PrepForge (*Build and refine interview skills*) pairs the calm legibility of a structured evaluation dossier with a focused, low-glare acoustic booth inside the live Interview Room. Every visual choice prioritizes reading endurance, unambiguous hierarchy, and trust—explicitly avoiding generic SaaS card grids, neon AI gradients, and decorative clutter.

---

## 1. Light & Dark Theme Decisions

- **Primary Interface: Light-First Studio Workspace**
  - Preparation platforms involve sustained reading (questions, code snippets, long-form answers, multi-paragraph rubric feedback). A cool-mineral alabaster canvas (`#F5F6F8`) paired with crisp white work surfaces (`#FFFFFF`) and deep slate-navy ink (`#121826`) maximizes contrast without harsh pure-white glare or heavy dark-mode halation.
- **Contextual Surface Shift: Focused Acoustic Slate (Interview Room)**
  - Inside the **Interview Room** (`InterviewLayout`), the full-viewport shell and active prompt/audio stage use a dedicated dark acoustic slate surface (`#141923` / `#1D2432` with `#F8FAFC` ink). This creates an immediate psychological boundary between *preparing/reviewing* and *being in the room*, reducing peripheral visual noise during timed responses while keeping prompts and controls crisp and readable.
- **No Global Theme Toggle in Phase 1**: Maintaining one calibrated light-first studio system plus the intentional Interview Room booth surface keeps visual quality consistently high across every screen and chart without split-theme maintenance drift.

---

## 2. Color Palette

### Core Brand & Surface Tokens

| Token Name | Hex | CSS Variable | Role & Usage |
| --- | --- | --- | --- |
| **Canvas** | `#F5F6F8` | `--color-canvas` | Main page background across workspace & landing sections |
| **Surface** | `#FFFFFF` | `--color-surface` | Primary content containers, forms, table surfaces, modals |
| **Surface Muted** | `#ECEFF4` | `--color-surface-muted` | Subtle inset wells, code/scratchpad backgrounds, inactive pills |
| **Border Hairline** | `#DCE1EA` | `--color-border` | Primary 1px structural dividers and container borders |
| **Border Strong** | `#B8C2D1` | `--color-border-strong` | Hover borders, interactive input edges, focus-adjacent outlines |
| **Ink Primary** | `#121826` | `--color-ink` | Headings, primary body copy, active navigation labels |
| **Ink Secondary** | `#475467` | `--color-ink-secondary` | Supporting descriptions, table metadata, form hints |
| **Ink Muted** | `#667085` | `--color-ink-muted` | Placeholders, timestamps, subtle captions |

### Action & Semantic Tokens

| Token Name | Hex | CSS Variable | Role & Usage |
| --- | --- | --- | --- |
| **Cobalt Primary** | `#1D4ED8` | `--color-primary` | Primary CTAs, active navigation indicators, focus rings |
| **Cobalt Hover** | `#1E40AF` | `--color-primary-hover` | Hover/pressed state for primary actions |
| **Cobalt Soft** | `#EFF4FF` | `--color-primary-soft` | Subtle active row backgrounds, selected option tint |
| **Signal Emerald** | `#0F766E` | `--color-success` | Strong readiness scores (`80+`), passed checks, active mic indicator |
| **Emerald Soft** | `#ECFDF5` | `--color-success-soft` | Positive feedback callouts and high-readiness badges |
| **Amber Cue** | `#B45309` | `--color-warning` | Mid-band scores (`60–79`), pacing alerts, coaching opportunities |
| **Amber Soft** | `#FFFBEB` | `--color-warning-soft` | Missed-signal callouts and pause banners |
| **Crimson Alert** | `#B91C1C` | `--color-danger` | Form validation errors, destructive actions (`End session`), low band (`<60`) |
| **Crimson Soft** | `#FEF2F2` | `--color-danger-soft` | Error summary banners and destructive hover washes |

### Interview Booth Tokens (Interview Room Stage Only)

| Token Name | Hex | CSS Variable | Role & Usage |
| --- | --- | --- | --- |
| **Booth Deep** | `#141923` | `--color-booth-bg` | Interview Room active stage canvas |
| **Booth Elevated** | `#1D2432` | `--color-booth-surface` | Prompt container & interviewer status bar inside room |
| **Booth Border** | `#2D3748` | `--color-booth-border` | Subtle 1px dark separators inside stage |
| **Booth Ink** | `#F8FAFC` | `--color-booth-ink` | High-contrast prompt text inside acoustic stage |

### Contrast & Restraint Rules
- **WCAG AA Minimum**: All body text (`14px–16px`) must maintain `>= 4.5:1` contrast (`#121826` on `#FFFFFF` is `16.4:1`; `#475467` on `#FFFFFF` is `7.5:1`).
- **No Gradient Fills**: Never use multi-color purple/blue/teal gradient washes on buttons, hero text, or background blobs.

---

## 3. Typography

### Font Families
- **UI & Display Sans**: `'IBM Plex Sans', system-ui, -apple-system, sans-serif`
  - Chosen for crisp studio legibility, balanced apertures, and native tabular figures.
- **Technical / Data Mono**: `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`
  - **Strictly reserved** for countdown timers (`14:22`), code-mode response blocks, and exact numeric score readouts (`84/100`). Never use monospace for generic decorative eyebrow labels.

### Type Scale & Hierarchy

| Role | Size / Line-Height | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- |
| **Display Hero** | `2.75rem` (`44px`) / `1.1` | `600` | `-0.025em` | Landing Page primary `h1` (`clamp(2.125rem, 4vw, 3rem)`) |
| **Page Title (`h1`)** | `1.75rem` (`28px`) / `1.2` | `600` | `-0.02em` | Workspace page titles (Dashboard, Setup, Results) |
| **Section Heading (`h2`)** | `1.25rem` (`20px`) / `1.3` | `600` | `-0.015em` | Major panel & dossier section headings |
| **Card / Group Title (`h3`)** | `1rem` (`16px`) / `1.4` | `600` | `-0.01em` | Form group legends, accordion headers, sub-panels |
| **Body Default** | `0.9375rem` (`15px`) / `1.6` | `400` | `0` | Interview prompts, evaluation feedback, prose |
| **Body Compact / UI** | `0.875rem` (`14px`) / `1.45` | `400` / `500` | `0` | Buttons, table cells, navigation links, inputs |
| **Caption / Meta** | `0.75rem` (`12px`) / `1.4` | `500` | `0` | Form hints, timestamps, chart axis labels |

### Typographic Discipline
- **Line Length**: Cap prose blocks, interview prompts, and evaluation feedback at `65ch–72ch` (always `< 80ch`).
- **Sentence Case Everywhere**: Headings, badges, navigation items, and buttons use natural sentence case. Never use `uppercase tracking-widest` eyebrow labels.
- **No Single-Word Accent Hacks**: Never color or italicize a single word inside a headline for artificial emphasis.
- **Numeric Alignment**: Apply `tabular-nums` to all timers, scores, percentages, and table columns.

---

## 4. Spacing & Layout System

Built on a strict **4px base unit** (`4, 8, 12, 16, 24, 32, 48, 64, 96`).

| Token | Value | Typical Application |
| --- | --- | --- |
| `space-1` | `4px` | Icon-to-text micro gaps, tight badge padding |
| `space-2` | `8px` | Stacked form label-to-input gap, inline button gaps |
| `space-3` | `12px` | Compact list row spacing, chip gaps |
| `space-4` | `16px` | Standard card internal padding (compact), form field vertical rhythm |
| `space-6` | `24px` | Default container padding, grid gutters between workspace panels |
| `space-8` | `32px` | Major layout section separation inside app pages |
| `space-12` | `48px` | Landing section vertical padding (mobile) |
| `space-16+` | `64px–88px` | Landing section rhythm (desktop) |

### Container Widths
- **Marketing / Landing (`PublicLayout`)**: `max-w-6xl` (`1152px`) centered with `px-4 sm:px-6 lg:px-8`.
- **Authenticated Workspace (`AppLayout`)**: Fixed `240px` desktop left sidebar + fluid main stage capped at `max-w-6xl` (`1152px`) with `24px–32px` outer padding.
- **Interview Room (`InterviewLayout`)**: Full-height viewport (`min-h-screen`) with `max-w-7xl` (`1280px`) two-pane stage (`60%` prompt & response / `40%` collapsible queue & scratchpad on desktop).

---

## 5. Border Radius Hierarchy

Avoid applying one identical radius across every element. Use tiered radii tied to element scale:

| Element Tier | Radius | Tailwind Class |
| --- | --- | --- |
| **Inputs, Selects, Small Buttons, Checkboxes** | `6px` | `rounded-md` |
| **Standard Buttons, Tabs, Alerts, List Rows** | `8px` | `rounded-lg` |
| **Structural Cards, Modals, Stage Panels** | `12px` | `rounded-xl` |
| **Status Badges & Competency Chips** | `9999px` | `rounded-full` |

---

## 6. Elevation & Shadows

PrepForge uses **border-first structure** instead of soft floating SaaS shadows on every card:

- **Default Containers (`Card`)**: `0` shadow + `1px solid #DCE1EA` border. Separation comes from background contrast (`#FFFFFF` on `#F5F6F8`) and clean borders.
- **Interactive Hover (`Session row` / `Option selector`)**: Border shifts from `#DCE1EA` to `#B8C2D1` (or `#1D4ED8` when selected); no heavy lift-and-shadow animation.
- **Sticky / Elevated Overlays (`Modal`, `Mobile Drawer`, `Sticky Brief`)**:
  - Subtle crisp shadow: `0 10px 30px -10px rgba(18, 24, 38, 0.12), 0 2px 6px -2px rgba(18, 24, 38, 0.06)` + `1px solid #DCE1EA`.

---

## 7. Component Specifications

### 7.1 Buttons
- **Heights**: `sm` (`32px`), `md` (`38px` default), `lg` (`44px` hero/auth primary).
- **Variants**:
  - `primary`: `#1D4ED8` fill, `#FFFFFF` text, hover `#1E40AF`.
  - `secondary`: `#FFFFFF` fill, `#121826` text, `1px solid #DCE1EA` border, hover `#F5F6F8` / `#B8C2D1`.
  - `ghost`: Transparent fill, `#475467` text, hover `#ECEFF4` / `#121826`.
  - `danger`: `#B91C1C` fill, `#FFFFFF` text (or soft crimson outline for secondary destructive triggers like `End session`).
- **Focus**: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2`.
- **Copy Rule**: Plain active verbs (`Start practice session`, `Enter interview room`, `Submit answer`). Never append `→` arrows to button labels.

### 7.2 Inputs & Controls
- **Input / Select Height**: `40px` (`h-10`), `px-3`, `14px` text (`16px` on mobile if needed to prevent iOS zoom, or `text-sm` with `min-h-[42px]`).
- **States**:
  - Default: `#FFFFFF` bg, `#DCE1EA` border.
  - Focus: `#1D4ED8` border + subtle `3px` cobalt ring (`rgba(29, 78, 216, 0.15)`).
  - Error: `#B91C1C` border + explicit error text below (`#B91C1C`, `12px`) linked via `aria-describedby`.
- **Textarea (Response Editor)**: Minimum `160px` height (`rows={6}`), generous `15px` line-height `1.6`, optional `IBM Plex Mono` toggle for technical pseudo-code/SQL/system blocks.

### 7.3 Cards & Structural Containers
- Do **not** chop every piece of content into identical boxed cards with headers and icons.
- Use `Card` for genuine functional boundaries (e.g., Session History container, Readiness Trend chart, Session Brief panel).
- Inside lists (e.g., Session History, Question Feedback), use clean `1px` hairline dividers (`divide-y divide-[#DCE1EA]`) inside one unified container rather than N floating separate cards.

### 7.4 Navigation
- **Public Header**: `64px` height, translucent crisp white (`bg-white/90 backdrop-blur-sm`) with `1px` bottom border. Contains BrandMark, 2–3 direct anchor/route links, `Sign in`, and `Start practicing`.
- **App Sidebar (`AppLayout`)**: `240px` fixed width on `lg+`, `#FFFFFF` surface with `1px` right border. Primary items: `Dashboard`, `New interview`, plus bottom user profile summary and `Sign out`. Active item uses `#EFF4FF` fill, `#1D4ED8` text and `2px` left accent bar.
- **Interview Top Bar (`InterviewLayout`)**: `56px` height, dark acoustic booth bar (`#141923` `--color-booth-bg` with `1px` `#2D3748` `--color-booth-border` and `#F8FAFC` ink) for distraction-free contrast inside the Interview Room: compact `BrandMark` + Session title on left, `Question X of Y` + tabular `IBM Plex Mono` `MM:SS` timer centered, `Pause`/`Resume` & `End session` on right.

### 7.5 File Upload & Document Cards
File upload controls (`FileUploadField`, `DocumentCard`) must match the workspace's border-first studio aesthetic rather than introducing flashy gradient dropzones:
- **Dropzone Surface**:
  - Default: `#F5F6F8` or `#FFFFFF` well, `1px dashed #B8C2D1` border, `rounded-xl` (`12px`), `20px–24px` padding, centered or left-aligned concise prompt (`"Drop PDF or DOCX here, or browse"`), accepted format & max size hint in `12px` `#667085`.
  - Drag-over / Keyboard Focus: Border shifts to `1px solid #1D4ED8` with `#EFF4FF` tint and visible `focus-visible` ring.
  - Validation Error: `1px solid #B91C1C` border, `#FEF2F2` background wash, explicit error text below (`#B91C1C`, `12px`) linked via `aria-describedby`.
- **Attached Document Card (`DocumentCard`)**:
  - Container: `#FFFFFF` background, `1px solid #DCE1EA` border, `rounded-lg` (`8px`), `12px 14px` padding, `0` drop shadow.
  - Content Layout: File icon (`#475467`), single-line truncated filename (`#121826`, `14px` weight `500`), compact file-type `Badge` (`PDF` / `DOCX`, `cobalt` or `neutral` tone), and file size in `IBM Plex Mono` (`12px`, `tabular-nums`, `#667085`).
  - Actions: Accessible `Remove` icon/text button (`min-h-[32px] min-w-[32px]`, `#475467` shifting to `#B91C1C` / `#FEF2F2` on hover) plus optional `Replace` trigger.

---

## 8. Responsive Breakpoints

Using Tailwind CSS standard mobile-first breakpoints:

| Breakpoint | Width | Key Layout Adaptations |
| --- | --- | --- |
| **Base (Mobile)** | `< 640px` | Single-column stacks, `AppSidebar` collapses into slide-over drawer, `Setup` sticky brief moves below config or becomes compact bottom summary bar, `Interview Room` stacks Acoustic Stage above Response Workspace with Question Queue in a toggleable tab/drawer. |
| **`sm`** | `>= 640px` | 2-column metric tiles (`2x2`), wider button rows, auth split panel remains single-column. |
| **`md`** | `>= 768px` | Landing track explorer expands side-by-side; Session History table displays full columns instead of stacked mobile rows. |
| **`lg`** | `>= 1024px` | `AuthLayout` activates 2-column split (`45%` context / `55%` form); `AppLayout` locks `240px` left sidebar; `Setup` uses 2-column config + sticky `360px` brief; `Interview Room` activates side-by-side Stage + Queue layout. |
| **`xl`** | `>= 1280px` | Full breathing room around `max-w-6xl` / `max-w-7xl` containers; comfortable `65ch` reading columns with generous whitespace. |

---

## 9. Animation & Motion Guidelines (Framer Motion)

Motion exists strictly to **confirm user actions and preserve spatial context**, never to decorate static page loads.

### Allowed Motion Patterns
1. **Landing Hero Specimen Reveal**: One subtle initial mount transition (`opacity: 0 -> 1`, `y: 8px -> 0`, `350ms` ease-out) on the interactive preview only.
2. **Question Transition (Interview Room)**: Quick cross-fade + subtle `6px` horizontal/vertical shift (`200ms`) when advancing to the next question so the candidate clearly perceives the prompt changed.
3. **Accordion & Drawer Disclosures**: Smooth height/opacity expansion (`200ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) for Results question feedback and mobile sidebar drawer.
4. **Modal Presence**: Backdrop fade (`150ms`) + dialog scale (`0.98 -> 1`, `180ms`).

### Prohibited Motion Patterns
- **No** staggered scroll-reveal fade-ups on every landing section or dashboard card.
- **No** bouncing or lifting hover shadows on cards.
- **No** infinite decorative floating blobs or pulsing neon rings.

### Accessibility Mandate
Wrap the application root in Framer Motion's `<MotionConfig reducedMotion="user">` so users with OS-level `prefers-reduced-motion` get instant state switches with zero spatial travel.
