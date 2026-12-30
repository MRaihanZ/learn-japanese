<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project Specification: Stage 1 Kana Quiz Web & Desktop App

Follow the approved Stage 1 scope, conventions, and architecture below without inventing unrequested features.

### 1. Current Project Status

The core **Stage 1** Hiragana, Katakana, and Mixed Kana quiz & reading experience is implemented and playable across Web, Docker, and Tauri v2 Desktop (`v1.3.1`):

- **Implemented:**
  - Root layout (`app/layout.tsx`) with warm paper theme (`bg-[#faf9f6]`, `#fcfbf9` header/footer, `#2b4c7e` accent), `#2b4c7e` `か` SVG favicon (`app/icon.svg`), `DefaultNavbar` (mobile drawer on `< md` closing on `Escape` and route change), and minimal `Footer` (brand lockup + `MRaihanZ` GitHub credit link; auto-hidden on `*/quiz` and `*/reading`).
  - Home script-selection page (`app/page.tsx`) with links to `/hiragana`, `/katakana`, and `/hirakata`.
  - Canonical types (`app/_types/kana.ts`, `app/_types/reading.ts`) and normalized curated 212-item kana dataset (`app/_data/kana.ts`, derived from `app/_data/hiragana-groups.json` & `app/_data/katakana-groups.json` — 27 groups / 106 characters per script: 46 Gojūon, 20 Dakuon, 5 Handakuon, 33 Yōon, 2 Archaic, with canonical `romaji`, `acceptedRomaji` aliases, deterministic IDs, and disambiguation notes).
  - Decoupled pure libraries in `app/_lib/`:
    - `kana-validation.ts` — Unicode range, duplicate, and alias integrity checks.
    - `quiz-engine.ts` — pool filtering (`KanaPoolFilterConfig`), Fisher-Yates shuffle, distinct distractor generation with small-pool fallback, `wanakana` typing conversion, IMEMode-first answer normalization (`nn`/`nna` safe), answer grading, and session stats.
    - `quiz-setup.ts` — single-script & mixed-script group/category selection math and `QuizConfig` builders.
    - `quiz-format.ts` — timer, title, prompt, and spoiler-free subtitle formatters.
    - `reading-engine.ts` — multi-character random kana word generation (avoiding ambiguous `ん` placement, disambiguating `ぢ`/`づ`, supporting `Random (2–5)` or `Custom (1–12)` word lengths and per-word script selection in mixed `romaji-to-kana`), `parseNumberInput` safe numeric fallback, multi-character Hepburn/Kunrei alias grading, live prefix typo validation, and WPM/CPM/accuracy stats.
    - `reading-setup.ts` & `reading-format.ts` — Reading Mode presets, `ReadingConfig` builders, and HUD title/length/hint formatters.
  - Session-only Zustand stores (`app/_store/quiz-store.ts`, `app/_store/reading-store.ts`, no `localStorage`) with **Pause / Resume** timer support (`isPaused`, `togglePause`, pause-safe accumulated elapsed time in Reading Mode) and early **Finish** (`finishSession`), paired with dedicated side-effect hooks (`app/_hooks/use-quiz-timer.ts`, `use-quiz-shortcuts.ts`, `use-quiz-auto-advance.ts`, `use-reading-timer.ts`).
  - Interactive Hiragana, Katakana, and Mixed Hiragana & Katakana setup (`app/hiragana/page.tsx`, `app/katakana/page.tsx`, `app/hirakata/page.tsx`) with a **Game Type** switcher (`Quiz Mode` | `Reading Mode`) and independent per-script Hiragana/Katakana tabs on `/hirakata`, live quiz routes (`app/hiragana/quiz/page.tsx`, `app/katakana/quiz/page.tsx`, `app/hirakata/quiz/page.tsx`) via `QuizSession` (2×2 responsive multiple choice, `wanakana` typing, completed-count progress bar, pause/resume via `SessionPausedCard`, early `Finish` in Classic & Infinity, `displayNote` disambiguation & empty-session summary), and live Monkeytype-style continuous reading routes (`app/hiragana/reading/page.tsx`, `app/katakana/reading/page.tsx`, `app/hirakata/reading/page.tsx`) via `ReadingSession` (configurable total words `1–100` with presets `10/20/30/50`, `Random (2–5)` or `Custom (1–12)` chars/word, Kana↔Rōmaji direction, live prefix validation, ASCII & full-width `\u3000` `[Space]`/`[Enter]` word advance, input refocus on Skip/New Set, pause/resume, early `Finish`, WPM/CPM/accuracy tracking, and `ReadingSummary` review).
  - Vitest configuration (`vitest.config.mts`, `pnpm test`, `pnpm test:watch`) with 32 unit tests across 6 files in `tests/`.
  - Multi-stage standalone Docker setup (`Dockerfile`, `.dockerignore`, `docker-compose.yml`, `output: "standalone"` in `next.config.ts`) exposing port `3000`.
  - Tauri v2 Rust desktop shell (`src-tauri/`, `scripts/build-tauri.mjs`, `@tauri-apps/cli`, `tauri-plugin-opener`), using `TAURI_BUILD=1` in `next.config.ts` to emit a static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, disabling `cacheComponents`/`partialPrefetching` during static export), normalizing Windows nested `__next.*` segment directories into flat dot-delimited `.txt` files, and opening external `http(s)` links in the default system browser via `on_new_window`/`on_navigation` while keeping Docker/web `standalone` builds intact.
- **Not Yet Implemented (Remaining Stage 1 Work):**
  - Build-time raw data sanitizer/validator (`scripts/validate-kana.ts`) for `data/hiragana.sql`, `data/katakana.sql`, and `data/kana.json` (deferred for now while using the curated 106-character-per-script dataset).

### 2. Tech Stack & Configuration

- **Framework:** Next.js `16.5.3` (App Router) + React `19.3.1` + TypeScript `^5` (`strict: true`).
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` (`4.3.3`) configured in `next.config.ts` and loaded via `@import "tailwindcss";` in `app/globals.css`.
- **Next.js Config (`next.config.ts`):** Dual-target config: default web/Docker mode enables `output: "standalone"`, `cacheComponents: true`, and `partialPrefetching: true`; Tauri mode (`TAURI_BUILD=1`) switches to `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`. Both modes keep `experimental.agentFeedback: true` and `@tailwindcss/turbopack`. `app/layout.tsx` uses Next.js 16's `LayoutProps<"/">`. Always check `node_modules/next/dist/docs/` before modifying Next.js config, routing, or caching/Suspense boundaries.
- **Package Manager:** `pnpm` (`pnpm@12.18.0`); `pnpm-workspace.yaml` allows `esbuild` build scripts (`sharp` and `unrs-resolver` disabled).
- **State Management:** `zustand` (`^5.1.1`) in `app/_store/quiz-store.ts` & `app/_store/reading-store.ts` — session state only; **no** `localStorage` score/history persistence in Stage 1.
- **Typing Input:** `wanakana` (`^5.3.1`) for real-time rōmaji-to-kana conversion (`IMEMode`, `useObsoleteKana`, custom `dzu` mapping) and answer normalization.
- **Testing & Scripts:** `vitest` (`^5.1.2`, configured in `vitest.config.mts`) and `tsx` (`^4.23.16`).
- **Linting:** ESLint `^10` flat config (`eslint.config.mjs`) with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` (ignoring `src-tauri/**`).
- **Containerization:** Multi-stage `Dockerfile` (Node 22 Alpine + `output: "standalone"`, port `3000`), `.dockerignore` (excludes `src-tauri`), and `docker-compose.yml` (`3000:3000`), structured so Stage 2 (accounts, auth, DB, scoreboard) can plug in cleanly.
- **Desktop Packaging:** Tauri v2 (`src-tauri/`, `@tauri-apps/cli`) bundling the static `out/` build into native offline desktop binaries/installers.

### 3. Directory Structure & Conventions

This project uses a **root-level `app/` directory** (there is no `src/` folder; `tsconfig.json` maps `@/*` to `./*`):

- `app/` — App Router pages and layouts (keep route `page.tsx` files thin):
  - `app/page.tsx` — Home script selection
  - `app/hiragana/page.tsx`, `app/hiragana/quiz/page.tsx`, & `app/hiragana/reading/page.tsx`
  - `app/katakana/page.tsx`, `app/katakana/quiz/page.tsx`, & `app/katakana/reading/page.tsx`
  - `app/hirakata/page.tsx`, `app/hirakata/quiz/page.tsx`, & `app/hirakata/reading/page.tsx`
- `app/_components/` — Private folder for presentation-focused UI components (kebab-case filenames, PascalCase default exports):
  - Navigation/Chrome: `default-navbar.tsx` (Client Component hiding global navbar on `*/quiz` and `*/reading`), `navbar.tsx` (default nav + mobile drawer + quiz/reading HUD with pause/resume control), `footer.tsx` (minimal brand & credit bar; hidden on `*/quiz` and `*/reading`), `session-paused-card.tsx` (shared paused overlay card for quiz & reading sessions)
  - Home/Setup: `script-card.tsx`, `kana-quiz-setup.tsx`, `setup-config-sidebar.tsx`, `group-selection-card.tsx`, `group-filter-button.tsx`, `kana-char-tile.tsx`
  - Quiz UI: `quiz-session.tsx`, `quiz-progress-bar.tsx`, `quiz-question-card.tsx`, `quiz-multiple-choice.tsx`, `quiz-typing-input.tsx`, `quiz-action-bar.tsx`, `quiz-summary.tsx`
  - Reading UI: `reading-session.tsx`, `reading-word-stream.tsx`, `reading-typing-input.tsx`, `reading-summary.tsx`
- `app/_lib/` — Pure, framework-agnostic quiz & reading engines, validation, setup helpers, and formatters (`kana-validation.ts`, `quiz-engine.ts`, `quiz-setup.ts`, `quiz-format.ts`, `reading-engine.ts`, `reading-setup.ts`, `reading-format.ts`).
- `app/_store/` — Zustand session stores (`quiz-store.ts`, `reading-store.ts`).
- `app/_hooks/` — Focused client side-effect hooks (`use-quiz-timer.ts`, `use-quiz-shortcuts.ts`, `use-quiz-auto-advance.ts`, `use-reading-timer.ts`).
- `app/_data/` — Curated UI group JSONs (`hiragana-groups.json`, `katakana-groups.json`) and canonical normalized dataset (`kana.ts`).
- `app/_types/` — Shared TypeScript types (`kana-group.ts`, `kana.ts`, `reading.ts`).
- `tests/` — Vitest unit tests (`build-tauri.test.ts`, `kana-data.test.ts`, `quiz-engine.test.ts`, `quiz-store.test.ts`, `reading-engine.test.ts`, `hirakata.test.ts`).
- `scripts/` — Build helper scripts (`build-tauri.mjs`).
- `src-tauri/` — Tauri v2 Rust desktop shell (`Cargo.toml`, `Cargo.lock`, `build.rs`, `tauri.conf.json`, `capabilities/default.json`, `icons/`, `src/lib.rs`, `src/main.rs`). `.gitignore` ignores `/src-tauri/target/` and `/src-tauri/gen/schemas/`.
- `data/` — Raw external datasets (currently untracked in git; not imported directly by `app/`).

Keep UI components clean and thin; put pure logic in `app/_lib/`, session state in `app/_store/`, and side-effects in `app/_hooks/`.

### 4. Known Issues & Important Notes

1. **Trailing-slash-safe routing:** Because `TAURI_BUILD=1` enables `trailingSlash: true`, any `usePathname()` check (`DefaultNavbar`, `Footer`, `Navbar`, or new components) must normalize trailing slashes (`pathname.replace(/\/+$/, "")` for non-root paths) so routes behave identically in both Web (`standalone`) and Tauri (`export`) builds.
2. **Windows static export segment normalization:** Next.js `16.5.3` on Windows exports App Router per-segment prefetch payloads into nested `__next.<seg>/__PAGE__.txt` directories instead of flat `__next.<seg>.__PAGE__.txt` files. `scripts/build-tauri.mjs` flattens these nested directories after `next build` so Tauri's embedded asset protocol serves valid RSC payloads instead of falling back to `index.html`.
3. **External links in Tauri:** `src-tauri/src/lib.rs` spawns the main window (`"create": false` in `tauri.conf.json`) with `tauri-plugin-opener` + `on_new_window`/`on_navigation` so `<a target="_blank">` external links open in the system browser rather than being blocked by WebView2/WebKit.
4. **Version sync across Web & Desktop:** App version is tracked in `package.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, and `src-tauri/tauri.conf.json`. Keep all synchronized on version bumps.
5. **Audio deferred:** `QuizQuestionCard` only renders the `"Listen [Space]"` button when `onListen` is passed (hidden in Stage 1).
6. **Commented-out nav links:** `Navbar` has commented-out `/about` and `/stats` links (keep deferred out of Stage 1).

### 5. Source Data & Sanitization Pipeline

Raw source files in `data/`:
- `data/hiragana.sql` (206 rows)
- `data/katakana.sql` (206 rows)
- `data/kana.json`
- `data/learn_kanji.db`, `data/kanji_jlpt.sql`, `data/all.json` — **keep isolated; do not mix kanji into Stage 1 kana quizzes.**

Build a build-time sanitizer/validation script (`scripts/validate-kana.ts`) that outputs a canonical typed static dataset (e.g. `app/_data/kana.ts`) and enforces:
1. Strip non-kana metadata/credit entries (such as index `0` in `kana.json`).
2. Deduplicate `(script, kana)` pairs and fail/report conflicting `romaji` (e.g., `ドィ` having `dwi` vs `du` in `katakana.sql` / `kana.json`).
3. Catch cross-script typos (e.g., `ゼぃ` in `hiragana.sql` / `kana.json`).
4. Normalize placeholder romaji like `(pause)`, `(wa)`, `(wu)` into `acceptedRomaji` aliases + `displayNote`, and reconcile romanization inconsistencies (e.g., `フ` listed as `hu` in `katakana.sql` vs `ふ` as `fu` in `hiragana.sql`).
5. Validate Unicode script ranges per `script` (`hiragana` vs `katakana`).

### 6. Canonical Data Model

Current UI setup cards use `app/_types/kana-group.ts` (`KanaGroupCategory`, `KanaGroupItem`, `KanaGroupCardData`), Reading Mode extends the config in `app/_types/reading.ts` (`GameType`, `WordLengthMode`, `ReadingConfig`, `ReadingWord`), and the core canonical model lives in `app/_types/kana.ts`:

```ts
export type KanaScript = 'hiragana' | 'katakana';
export type PracticeScript = KanaScript | 'hirakata';
export type KanaGroup =
  | 'gojuuon'
  | 'dakuon'
  | 'handakuon'
  | 'sokuon'
  | 'youon'
  | 'extended'
  | 'sutegana';

export interface KanaItem {
  id: string; // deterministic, e.g. "h-gojuuon-a", "k-dakuon-ga"
  script: KanaScript;
  kana: string;
  romaji: string;
  acceptedRomaji: string[]; // e.g. ["shi", "si"], ["chi", "ti"], ["tsu", "tu"]
  group: KanaGroup;
  row: string; // e.g. "a", "k", "s", "t", "n", "h", "m", "y", "r", "w", "v", "special"
  isArchaic: boolean; // ゐ/ゑ, ヰ/ヱ
  displayNote?: string;
}

export type QuizMode = 'classic' | 'infinity';
export type QuizDirection = 'kana-to-romaji' | 'romaji-to-kana';
export type InputStyle = 'multiple-choice' | 'typing';

export interface QuizConfig {
  scripts: KanaScript[];
  selectedGroups: KanaGroup[];
  selectedRows: string[];
  customIds: string[]; // optional individual character overrides
  includeArchaic: boolean;
  archaicIds: string[]; // individual archaic toggles + select-all
  mode: QuizMode;
  direction: QuizDirection;
  inputStyle: InputStyle;
}
```

### 7. Commands

- `pnpm dev` — Start the Next.js development server
- `pnpm build` — Run production build (standalone output)
- `pnpm build:tauri` — Run static export build (`out/`) for Tauri desktop
- `pnpm start` — Start production server
- `pnpm lint` — Run ESLint
- `pnpm test` — Run Vitest unit tests once
- `pnpm test:watch` — Run Vitest in watch mode
- `pnpm tauri:dev` — Run Tauri desktop app in dev mode
- `pnpm tauri:build` — Build native Tauri desktop binary & installers
- *(Planned)* Add kana validation (`tsx scripts/validate-kana.ts`) script to `package.json` when implementing the raw `data/` pipeline.

### 8. Stage 1 Scope Guardrails

- Keep the quiz engine pure and decoupled from persistence/auth/UI so Stage 2 can plug in cleanly.
- Do **not** add `localStorage` score/history persistence in Stage 1.
- Do **not** mix kanji (`kanji_jlpt.sql`, `learn_kanji.db`, `all.json`) into Stage 1 kana quizzes.
- Do **not** implement deferred Stage 2 features (accounts, auth, DB, `/about`, `/stats`) or invent unrequested features beyond the approved Stage 1 scope.
