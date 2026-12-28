# Learn Japanese — Kana Quiz Web App (Stage 1)

A Next.js (App Router) + TypeScript web application for practicing Japanese **Hiragana** and **Katakana** with multiple-choice and typing modes.

> **Current Phase:** Stage 1 (session-only kana quiz engine; no accounts, auth, database, or `localStorage` score/history persistence). Structured so Stage 2 (accounts, auth, DB, scoreboard) can plug in without rewriting the quiz engine.

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router) + React `19.3.1` + TypeScript
- **Styling:** Tailwind CSS `4.3.3`
- **State:** Zustand (session state only — no `localStorage` persistence in Stage 1)
- **Typing Input:** `wanakana` (real-time rōmaji-to-kana conversion and answer normalization)
- **Testing:** Vitest (data validation, filtering, Fisher-Yates shuffle, distractor generation, answer grading)
- **Containerization:** Multi-stage `Dockerfile` (Node.js Alpine + `output: 'standalone'`)
- **Package Manager:** `pnpm` (`pnpm@12.18.0`)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `pnpm dev` — Start the Next.js development server
- `pnpm build` — Build for production
- `pnpm start` — Start the production server
- `pnpm lint` — Run ESLint

## Source Data & Sanitization Pipeline

Raw source files live in `data/`:

- `data/hiragana.sql`
- `data/katakana.sql`
- `data/kana.json`
- `data/learn_kanji.db` (kept isolated; **do not** mix `kanji_jlpt` into Stage 1 kana quizzes)

Planned build-time sanitizer/validation script: `scripts/validate-kana.ts` → outputs typed static dataset `src/data/kana.ts`.

Validation rules enforced:

1. Strip non-kana metadata/credit entries (such as index `0` in `kana.json`).
2. Deduplicate `(script, kana)` pairs and fail/report conflicting `romaji` (e.g., `ドィ` having `dwi` vs `du` in `kana.json` / `katakana.sql`).
3. Catch cross-script typos (e.g., `ゼぃ` in `hiragana.sql` / `kana.json`).
4. Normalize placeholder romaji like `(pause)`, `(wa)`, `(wu)` into `acceptedRomaji` aliases + `displayNote`.
5. Validate Unicode script ranges per `script` (`hiragana` vs `katakana`).

## Canonical Data Model (`src/types/kana.ts`)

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

## Roadmap

- **Stage 1 (Current):** Data sanitizer (`scripts/validate-kana.ts`), typed dataset (`src/data/kana.ts`), canonical types (`src/types/kana.ts`), decoupled quiz engine, Zustand session store, `wanakana` typing input, Vitest test suite, and multi-stage standalone `Dockerfile`.
- **Stage 2 (Planned):** Accounts, authentication, database persistence, and scoreboard plugged into the Stage 1 quiz engine.

## Credits & License

See [CREDITS.md](./CREDITS.md) and [LICENSE](./LICENSE).
