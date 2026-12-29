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

## Project Specification: Stage 1 Kana Quiz Web App

Follow the approved Stage 1 scope, conventions, and architecture below without inventing unrequested features.

### 1. Current Project Status

The repository is mid-way through **Stage 1** (session-only Hiragana & Katakana quiz app):

- **Implemented:**
  - Root layout (`app/layout.tsx`) with warm paper theme (`bg-[#faf9f6]`, `#fcfbf9` header, `#2b4c7e` accent), `DefaultNavbar`, and `Footer`.
  - Home script-selection page (`app/page.tsx`) with links to `/hiragana`, `/katakana`, and `/hirakata`.
  - Interactive Hiragana & Katakana quiz setup pages (`app/hiragana/page.tsx`, `app/katakana/page.tsx`) powered by `app/_components/kana-quiz-setup.tsx` and curated group JSONs (`app/_data/hiragana-groups.json`, `app/_data/katakana-groups.json` — 27 groups / 106 characters per script: 46 Gojūon, 20 Dakuon, 5 Handakuon, 33 Yōon, 2 Archaic).
  - Static UI scaffolds for quiz play (`app/hiragana/quiz/page.tsx`, `app/katakana/quiz/page.tsx`) using `Navbar` (quiz HUD mode), `QuizProgressBar`, `QuizQuestionCard`, `QuizMultipleChoice`, and `QuizActionBar`.
- **Not Yet Implemented (Remaining Stage 1 Work):**
  - Build-time data sanitizer/validator (`scripts/validate-kana.ts`) generating the canonical typed kana dataset.
  - Zustand session store (`zustand` is installed but not yet wired) connecting `KanaQuizSetup` to the quiz routes.
  - Decoupled pure quiz engine (filtering, Fisher-Yates shuffle, distractor generation, answer grading/normalization).
  - Interactive quiz flow: live question progression, `wanakana` typing input component (`wanakana` is installed but not yet wired), keyboard shortcuts (`1–4`/`A–D`, `Enter`), elapsed timer, streak/accuracy tracking, and session summary view.
  - Vitest configuration (`vitest` is installed, no `vitest.config.*`, tests, or `test` script yet).
  - Multi-stage standalone `Dockerfile` and `output: "standalone"` in `next.config.ts`.
- **Leave Untouched For Now:**
  - `app/hirakata/page.tsx` is an empty placeholder route for combined Hiragana & Katakana practice. **Leave `app/hirakata/` alone unless explicitly asked to work on it.** (Note that an empty `page.tsx` can fail `next build` until implemented.)

### 2. Tech Stack & Configuration

- **Framework:** Next.js `16.5.3` (App Router) + React `19.3.1` + TypeScript `^5` (`strict: true`).
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` (`4.3.3`) configured in `next.config.ts` and loaded via `@import "tailwindcss";` in `app/globals.css`.
- **Next.js Config (`next.config.ts`):** Enables `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`, and `@tailwindcss/turbopack`. `app/layout.tsx` uses Next.js 16's `LayoutProps<"/">`. Always check `node_modules/next/dist/docs/` before modifying Next.js config, routing, or caching/Suspense boundaries.
- **Package Manager:** `pnpm` (`pnpm@12.18.0`); `pnpm-workspace.yaml` allows `esbuild` build scripts (`sharp` and `unrs-resolver` disabled).
- **State Management:** `zustand` (`^5.1.1`) — session state only; **no** `localStorage` score/history persistence in Stage 1.
- **Typing Input:** `wanakana` (`^5.3.1`) for real-time rōmaji-to-kana conversion and answer normalization.
- **Testing & Scripts:** `vitest` (`^5.1.2`) and `tsx` (`^4.23.16`).
- **Linting:** ESLint `^10` flat config (`eslint.config.mjs`) with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- **Containerization (Planned):** Multi-stage `Dockerfile` (Node.js Alpine + `output: 'standalone'`), structured so Stage 2 (accounts, auth, DB, scoreboard) can plug in without rewriting the quiz engine.

### 3. Directory Structure & Conventions

This project uses a **root-level `app/` directory** (there is no `src/` folder; `tsconfig.json` maps `@/*` to `./*`):

- `app/` — App Router pages and layouts:
  - `app/page.tsx` — Home script selection
  - `app/hiragana/page.tsx` & `app/hiragana/quiz/page.tsx`
  - `app/katakana/page.tsx` & `app/katakana/quiz/page.tsx`
  - `app/hirakata/page.tsx` — Empty placeholder (leave alone for now)
- `app/_components/` — Private folder for shared UI components (kebab-case filenames, PascalCase default exports):
  - Navigation/Chrome: `default-navbar.tsx` (Client Component hiding global navbar on `*/quiz`), `navbar.tsx` (default nav + quiz HUD mode), `footer.tsx`
  - Home/Setup: `script-card.tsx`, `kana-quiz-setup.tsx`, `kana-group-selector.tsx` *(currently unused)*, `group-selection-card.tsx`, `group-filter-button.tsx`, `kana-char-tile.tsx`
  - Quiz UI: `quiz-progress-bar.tsx`, `quiz-question-card.tsx`, `quiz-multiple-choice.tsx`, `quiz-action-bar.tsx`
- `app/_data/` — Curated UI group data currently consumed by setup pages (`hiragana-groups.json`, `katakana-groups.json`).
- `app/_types/` — Shared TypeScript types (`kana-group.ts`).
- `data/` — Raw external datasets (currently untracked in git; not imported directly by `app/`).

Keep new Stage 1 modules aligned with this root-level layout (e.g., `app/_types/`, `app/_data/`, `app/_lib/` or `lib/`, `app/_store/` or `store/`, `scripts/`) rather than introducing a separate `src/` directory.

### 4. Known Issues & Technical Debt to Be Aware Of

1. **Unused component:** `app/_components/kana-group-selector.tsx` is unused; its functionality was moved into `app/_components/kana-quiz-setup.tsx`.
2. **Hardcoded setup header badge:** `app/hiragana/page.tsx` and `app/katakana/page.tsx` both display `"46 Characters Available"`, whereas the group JSON files contain 106 characters each (46 basic gojūon + 60 voiced/combinations/archaic).
3. **Romaji typo / formatting in `app/_data/*-groups.json`:** Under `D / Dakuon`, `ぢ`/`ヂ` currently has `"romaji": "ji/dzu"` (incorrect — `dzu` belongs to `づ`/`ヅ`, not `ぢ`/`ヂ`) and `づ`/`ヅ` uses `"zu/dzu"` rather than canonical `romaji` + `acceptedRomaji`.
4. **Disconnected setup & quiz pages:** `KanaQuizSetup` holds selection/configuration in local `useState` and links directly to `/hiragana/quiz` or `/katakana/quiz`, which currently render hardcoded sample quiz state (`し`/`シ`, `12/13`, `01:45`, question `14 of 46`).
5. **Unwired UI controls:** `QuizQuestionCard` renders a `"Listen [Space]"` button (`onListen` prop) with no audio handler wired; `Navbar` has commented-out `/about` and `/stats` links (keep deferred out of Stage 1).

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

Current UI setup cards use `app/_types/kana-group.ts` (`KanaGroupCategory`, `KanaGroupItem`, `KanaGroupCardData`). When implementing the sanitized dataset, Zustand store, and quiz engine, use and unify around the canonical model (`app/_types/kana.ts`):

```ts
export type KanaScript = 'hiragana' | 'katakana';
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
- `pnpm build` — Run production build
- `pnpm start` — Start production server
- `pnpm lint` — Run ESLint
- *(Planned)* Add `test` (Vitest) and kana validation (`tsx scripts/validate-kana.ts`) scripts to `package.json` when implementing those layers.

### 8. Stage 1 Scope Guardrails

- Keep the quiz engine pure and decoupled from persistence/auth/UI so Stage 2 can plug in cleanly.
- Do **not** add `localStorage` score/history persistence in Stage 1.
- Do **not** mix kanji (`kanji_jlpt.sql`, `learn_kanji.db`, `all.json`) into Stage 1 kana quizzes.
- Do **not** modify `app/hirakata/` unless explicitly requested.
- Do **not** implement deferred Stage 2 features (accounts, auth, DB, `/about`, `/stats`) or invent unrequested features beyond the approved Stage 1 scope.
