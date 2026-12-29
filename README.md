# Learn Japanese — かな QUIZ (Kana Quiz Web App)

A Next.js (App Router) + TypeScript + Tailwind CSS web application for practicing Japanese **Hiragana** and **Katakana** with multiple-choice and typing modes.

> **Current Phase:** Stage 1 — In Progress (session-only kana quiz engine; no accounts, auth, database, or `localStorage` score/history persistence). Structured so Stage 2 (accounts, auth, database, scoreboard) can plug in without rewriting the quiz engine.

## Features & Status

### Implemented
- **Home & Script Selection (`/`):** Choose between Hiragana, Katakana, or mixed script practice.
- **Interactive Quiz Setup (`/hiragana`, `/katakana`):**
  - 27 selectable character groups per script (106 characters total: 46 Gojūon, 20 Dakuon, 5 Handakuon, 33 Yōon, and 2 Archaic — Archaic defaults to unselected).
  - Quick filter controls (`Select All`, `Deselect All`, `Basic (Gojūon)`, `Voiced (Dakuon)`, `Yōon (Combinations)`, `Archaic`).
  - Interactive configuration toggles for **Quiz Mode** (`Classic` / `Infinity`), **Quiz Direction** (`Kana → Rōmaji` / `Rōmaji → Kana`), and **Input Style** (`Multiple Choice` / `Typing Input`).
  - Live selection summary with selected character count and estimated question count.
- **Quiz UI Scaffolds (`/hiragana/quiz`, `/katakana/quiz`):**
  - Dedicated quiz-mode navigation bar (title, accuracy, exit action, elapsed time), progress bar, question card, 2×2 multiple-choice grid, and bottom action bar with streak indicator and shortcut hints (currently rendered with static sample data).

### In Progress / Planned for Stage 1
- Build-time data sanitization/validation script (`scripts/validate-kana.ts`) generating a canonical typed kana dataset.
- Zustand session store connecting setup configuration to the quiz pages.
- Decoupled pure quiz engine (filtering, Fisher-Yates shuffle, distractor generation, answer grading/normalization).
- Interactive quiz gameplay: live question progression, `wanakana` typing input mode, keyboard shortcuts, timer, and end-of-session results.
- Vitest test suite covering data validation and quiz engine logic.
- Multi-stage standalone `Dockerfile` (`output: 'standalone'`).

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, `cacheComponents`, `partialPrefetching`) + React `19.3.1` + TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **State:** Zustand `5` (installed; session state only in Stage 1)
- **Typing Input:** `wanakana` `5` (installed; real-time rōmaji-to-kana conversion and answer normalization)
- **Testing & Tooling:** Vitest `5`, `tsx`, ESLint `10` (`eslint-config-next`)
- **Package Manager:** `pnpm` (`pnpm@12.18.0`)

## Project Structure

```text
app/
├── globals.css                      # Tailwind CSS v4 entry
├── icon.svg                         # App icon
├── layout.tsx                       # Root layout (DefaultNavbar + Footer)
├── page.tsx                         # Home: script selection
├── hiragana/
│   ├── page.tsx                     # Hiragana quiz setup
│   └── quiz/page.tsx                # Hiragana quiz view (UI scaffold)
├── katakana/
│   ├── page.tsx                     # Katakana quiz setup
│   └── quiz/page.tsx                # Katakana quiz view (UI scaffold)
├── hirakata/
│   └── page.tsx                     # Reserved placeholder for mixed Hiragana & Katakana
├── _components/                     # Shared UI components
│   ├── default-navbar.tsx           # Hides global navbar on */quiz routes
│   ├── navbar.tsx                   # Default header & quiz HUD header
│   ├── footer.tsx                   # Site footer
│   ├── script-card.tsx              # Home script selection card
│   ├── kana-quiz-setup.tsx          # Interactive group & quiz configuration UI
│   ├── kana-group-selector.tsx      # Standalone group selector (currently unused)
│   ├── group-selection-card.tsx     # Selectable character group card
│   ├── group-filter-button.tsx      # Filter pill button
│   ├── kana-char-tile.tsx           # Individual kana/rōmaji preview tile
│   ├── quiz-progress-bar.tsx        # Question progress indicator
│   ├── quiz-question-card.tsx       # Prompt & target kana card
│   ├── quiz-multiple-choice.tsx     # 2×2 multiple-choice answer grid
│   └── quiz-action-bar.tsx          # Shortcut hints, streak, confirm/skip controls
├── _data/                           # Curated UI group datasets
│   ├── hiragana-groups.json
│   └── katakana-groups.json
└── _types/
    └── kana-group.ts                # Setup group card TypeScript interfaces
data/                                # Raw source datasets (not imported by app/)
├── hiragana.sql
├── katakana.sql
├── kana.json
├── kanji_jlpt.sql                   # Isolated (out of scope for Stage 1)
├── all.json                         # Isolated (out of scope for Stage 1)
└── learn_kanji.db                   # Isolated (out of scope for Stage 1)
```

## Routes

| Route | Status | Description |
| --- | --- | --- |
| `/` | Implemented | Home page with script selection cards |
| `/hiragana` | Implemented | Interactive Hiragana group selector and quiz configuration |
| `/hiragana/quiz` | UI scaffold | Hiragana quiz layout (currently static sample data) |
| `/katakana` | Implemented | Interactive Katakana group selector and quiz configuration |
| `/katakana/quiz` | UI scaffold | Katakana quiz layout (currently static sample data) |
| `/hirakata` | Placeholder | Reserved for combined Hiragana & Katakana practice |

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

## Source Data & Planned Sanitization Pipeline

Curated UI setup data currently lives in `app/_data/hiragana-groups.json` and `app/_data/katakana-groups.json`.

Raw source datasets live in `data/`:
- `data/hiragana.sql` and `data/katakana.sql`
- `data/kana.json`
- `data/learn_kanji.db`, `data/kanji_jlpt.sql`, and `data/all.json` (kept isolated; **do not** mix kanji into Stage 1 kana quizzes)

Planned build-time sanitizer/validation script (`scripts/validate-kana.ts`) → generates a canonical typed static dataset (`app/_data/kana.ts`) enforcing:

1. Strip non-kana metadata/credit entries (such as index `0` in `kana.json`).
2. Deduplicate `(script, kana)` pairs and fail/report conflicting `romaji` (e.g., `ドィ` having `dwi` vs `du` in `katakana.sql` / `kana.json`).
3. Catch cross-script typos (e.g., `ゼぃ` in `hiragana.sql` / `kana.json`).
4. Normalize placeholder romaji like `(pause)`, `(wa)`, `(wu)` into `acceptedRomaji` aliases + `displayNote`, and reconcile romanization inconsistencies (e.g., `フ` listed as `hu` in `katakana.sql` vs `ふ` as `fu` in `hiragana.sql`).
5. Validate Unicode script ranges per `script` (`hiragana` vs `katakana`).

## Canonical Data Model (Planned)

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

- **Stage 1 (Current):** Interactive Hiragana & Katakana setup UI, canonical sanitized kana dataset (`scripts/validate-kana.ts`), decoupled quiz engine, Zustand session store, multiple-choice & `wanakana` typing modes, Vitest test suite, and multi-stage standalone `Dockerfile`.
- **Stage 2 (Planned):** Accounts, authentication, database persistence, scoreboard/stats, and future study modules plugged into the Stage 1 quiz engine.

## Credits & License

See [CREDITS.md](./CREDITS.md) and [LICENSE](./LICENSE) (Apache License 2.0).
