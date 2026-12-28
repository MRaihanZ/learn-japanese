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

Follow the approved scope and architecture below without inventing unrequested features.

### 1. Tech Stack & Constraints
- **Framework:** Next.js (App Router, `16.5.3`) + TypeScript + Tailwind CSS (`4.3.3`).
- **Package Manager:** `pnpm` (`pnpm@12.18.0`).
- **State Management:** Zustand (session state only; **no** `localStorage` score/history persistence in Stage 1).
- **Typing Input:** `wanakana` for real-time rōmaji-to-kana conversion and answer normalization.
- **Testing:** Vitest for data validation, filtering, Fisher-Yates shuffle, distractor generation, and answer grading.
- **Containerization:** Multi-stage `Dockerfile` (Node.js Alpine + `output: 'standalone'`), structured so Stage 2 (accounts, auth, DB, scoreboard) can plug in without rewriting the quiz engine.

### 2. Source Data & Known Bugs to Fix
Raw source files in `data/`:
- `data/hiragana.sql`
- `data/katakana.sql`
- `data/kana.json`
- `data/learn_kanji.db` (alongside `data/kanji_jlpt.sql` and `data/all.json` — keep `kanji_jlpt` isolated; do not mix kanji into Stage 1 kana quizzes).

Build a build-time sanitizer/validation script (`scripts/validate-kana.ts`) that outputs a typed static dataset (`src/data/kana.ts`) and enforces:
1. Strip non-kana metadata/credit entries (such as index 0 in `kana.json`).
2. Deduplicate `(script, kana)` pairs and fail/report conflicting `romaji` (e.g., `ドィ` having `dwi` vs `du` in `kana.json` / `katakana.sql`).
3. Catch cross-script typos (e.g., `ゼぃ` in `hiragana.sql` / `kana.json`).
4. Normalize placeholder romaji like `(pause)`, `(wa)`, `(wu)` into `acceptedRomaji` aliases + `displayNote`.
5. Validate Unicode script ranges per `script` (`hiragana` vs `katakana`).

### 3. Canonical Data Model (`src/types/kana.ts`)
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

### 4. Stage 1 Scope Guardrails
- Keep the quiz engine decoupled from persistence/auth so Stage 2 can plug in cleanly.
- Do **not** add `localStorage` score/history persistence in Stage 1.
- Do **not** mix kanji (`kanji_jlpt`, `learn_kanji.db`) into Stage 1 kana quizzes.
- Do **not** invent unrequested features beyond the approved Stage 1 scope.
