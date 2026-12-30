# Learn Japanese — かな QUIZ (Web & Desktop App)

A Next.js (App Router) + TypeScript + Tailwind CSS + Tauri v2 application for practicing Japanese **Hiragana** and **Katakana** via multiple-choice quizzes, typing drills, and continuous reading mode — runnable as a web app, Docker container, or native offline desktop app.

> **Current Phase:** Stage 1 (`v1.3.1` — session-only kana quiz & reading engines; no accounts, auth, database, or `localStorage` score/history persistence). Structured so Stage 2 (accounts, auth, database, scoreboard) can plug in cleanly.

## Download Desktop App

Prebuilt offline desktop executables and installers are available on GitHub Releases:

- **Latest Release:** [v1.3.1 — Kana Quiz Desktop (Windows, Linux & macOS)](https://github.com/MRaihanZ/learn-japanese/releases/tag/v1.3.1)

| Platform | Available Downloads |
| --- | --- |
| **Windows (x64)** | Portable (`Kana-Quiz_1.3.1_windows-x64-portable.exe`), NSIS Installer (`Kana-Quiz_1.3.1_windows-x64-setup.exe`), MSI (`Kana-Quiz_1.3.1_windows-x64.msi`) |
| **Linux (x64)** | AppImage (`Kana-Quiz_1.3.1_linux-x86_64.AppImage`), Debian/Ubuntu (`Kana-Quiz_1.3.1_linux-amd64.deb`), RPM (`Kana-Quiz_1.3.1_linux-x86_64.rpm`) |
| **macOS (Universal)** | Disk Image (`Kana-Quiz_1.3.1_macos-universal.dmg`), App Archive (`Kana-Quiz_1.3.1_macos-universal.app.tar.gz`) |
| **Checksums** | `SHA256SUMS.txt` |

## Features & Status

### Implemented
- **Home & Script Selection (`/`):** Choose between Hiragana, Katakana, or mixed script practice.
- **Interactive Setup (`/hiragana`, `/katakana`, `/hirakata`):**
  - 27 selectable character groups per script (106 characters per script; 212 total in mixed `/hirakata` mode with independent Hiragana & Katakana tabs).
  - Quick filter controls (`Select All`, `Deselect All`, `Basic (Gojūon)`, `Voiced (Dakuon)`, `Yōon (Combinations)`, `Archaic`).
  - **Game Type Switcher:**
    - **Quiz Mode:** Choose `Classic` / `Infinity`, `Kana → Rōmaji` / `Rōmaji → Kana`, and `Multiple Choice` / `Typing Input`.
    - **Reading Mode:** Choose **Total Words** (`1–100`, default `20`, with `10 / 20 / 30 / 50` quick presets), **Characters per Word** (`Random (2–5)` or `Custom` `1–12`, default `4`), and **Direction** (`Kana → Rōmaji` / `Rōmaji → Kana`).
  - Live selection summary with selected character count (plus per-script breakdown in mixed mode) and session details.
- **Playable Quiz Flow (`/hiragana/quiz`, `/katakana/quiz`, `/hirakata/quiz`):**
  - Session-only Zustand store (`app/_store/quiz-store.ts`) wired from setup to live quiz play (direct visits or refreshes without an active session redirect cleanly back to setup).
  - Decoupled pure quiz engine (`app/_lib/quiz-engine.ts`) with pool filtering, Fisher-Yates shuffle, distinct distractor generation (including small-pool fallback), Hepburn/Kunrei alias grading, and real-time `wanakana` rōmaji-to-kana typing input (automatically converting per target script in mixed mode).
  - Responsive 2×2 multiple-choice grid (mobile & desktop), keyboard shortcuts (`[1–4]` / `[A–D]` + `[Enter]`), live accuracy/streak/timer HUD with **Pause / Resume** timer control, brief 800ms inline answer feedback with auto-advance, early **Finish** button in both Classic & Infinity modes, and a post-session summary screen with missed/skipped character review.
- **Playable Reading Mode (`/hiragana/reading`, `/katakana/reading`, `/hirakata/reading`):**
  - Continuous Monkeytype-style word stream generated dynamically from the user's selected character groups (`app/_lib/reading-engine.ts`, `app/_store/reading-store.ts`), supporting mixed-script kana reading (`Kana → Rōmaji`) and script-badged per-word typing (`Rōmaji → Kana`).
  - Single typing input with live typo prefix feedback, `wanakana` conversion in `Rōmaji → Kana`, multi-character Hepburn/Kunrei alias grading in `Kana → Rōmaji`, `[Space]` / `[Enter]` immediate word progression, pause-accurate **Pause / Resume** timer (paused time excluded from WPM/CPM), early **Finish** button, live WPM/CPM/streak/accuracy tracking, and a post-drill summary with missed/skipped word review.
- **Automated Tests:** 32 Vitest unit tests across 6 test files covering dataset validation, quiz engine, reading engine, mixed-script mode, setup helpers, Zustand store transitions, and Tauri static export segment normalization (`pnpm test`).
- **Docker Containerization:** Multi-stage standalone `Dockerfile` (Node 22 Alpine, port `3000`), `.dockerignore`, and `docker-compose.yml`.
- **Desktop App (Tauri v2):** Rust-based desktop shell in `src-tauri/` (with `tauri-plugin-opener` for external links) bundling the static Next.js export (`out/`) into a native offline Windows/macOS/Linux executable & installer without affecting Docker builds.

### Remaining for Stage 1
- Build-time raw data sanitization/validation script (`scripts/validate-kana.ts`) for `data/*.sql` and `data/kana.json`.

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, `cacheComponents`, `partialPrefetching`) + React `19.3.1` + TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **State:** Zustand `5` (session state only — no `localStorage` persistence in Stage 1)
- **Typing Input:** `wanakana` `5` (real-time rōmaji-to-kana conversion and answer normalization)
- **Testing & Tooling:** Vitest `5`, `tsx`, ESLint `10` (`eslint-config-next`)
- **Desktop Shell:** Tauri v2 (`@tauri-apps/cli`, Rust `src-tauri/`)
- **Package Manager:** `pnpm` (`pnpm@12.18.0`)

## Project Structure

```text
app/
├── globals.css                      # Tailwind CSS v4 entry
├── icon.svg                         # App icon
├── layout.tsx                       # Root layout (DefaultNavbar + Footer)
├── page.tsx                         # Home: script selection
├── hiragana/
│   ├── page.tsx                     # Hiragana setup (Quiz & Reading modes)
│   ├── quiz/page.tsx                # Hiragana quiz route
│   └── reading/page.tsx             # Hiragana reading drill route
├── katakana/
│   ├── page.tsx                     # Katakana setup (Quiz & Reading modes)
│   ├── quiz/page.tsx                # Katakana quiz route
│   └── reading/page.tsx             # Katakana reading drill route
├── hirakata/
│   ├── page.tsx                     # Mixed Hiragana & Katakana setup
│   ├── quiz/page.tsx                # Mixed Hiragana & Katakana quiz route
│   └── reading/page.tsx             # Mixed Hiragana & Katakana reading drill route
├── _components/                     # Shared UI components
│   ├── default-navbar.tsx           # Hides global navbar on */quiz and */reading routes
│   ├── navbar.tsx                   # Default header, mobile drawer & quiz/reading HUD with pause
│   ├── footer.tsx                   # Minimal brand & credit footer (hidden on */quiz & */reading)
│   ├── session-paused-card.tsx      # Shared paused-timer card for Quiz & Reading sessions
│   ├── script-card.tsx              # Home script selection card
│   ├── kana-quiz-setup.tsx          # Interactive group, Quiz Mode & Reading Mode setup UI
│   ├── setup-config-sidebar.tsx     # Shared configuration & summary sidebar
│   ├── group-selection-card.tsx     # Selectable character group card
│   ├── group-filter-button.tsx      # Filter pill button
│   ├── kana-char-tile.tsx           # Individual kana/rōmaji preview tile
│   ├── quiz-session.tsx             # Interactive quiz session runner
│   ├── quiz-progress-bar.tsx        # Question/word progress indicator
│   ├── quiz-question-card.tsx       # Prompt & target kana/rōmaji card
│   ├── quiz-multiple-choice.tsx     # 2×2 multiple-choice answer grid with feedback
│   ├── quiz-typing-input.tsx        # Typing input with live wanakana conversion
│   ├── quiz-action-bar.tsx          # Shortcut hints, streak, confirm/skip/finish controls
│   ├── quiz-summary.tsx             # End-of-quiz stats & missed character review
│   ├── reading-session.tsx          # Continuous Reading Mode session runner
│   ├── reading-word-stream.tsx      # Monkeytype-style word stream with live feedback
│   ├── reading-typing-input.tsx     # Single input with Space/Enter word advance
│   └── reading-summary.tsx          # End-of-reading WPM/CPM stats & word review
├── _lib/                            # Pure quiz & reading engines, validation, setup & formatting
│   ├── kana-validation.ts
│   ├── quiz-engine.ts
│   ├── quiz-setup.ts
│   ├── quiz-format.ts
│   ├── reading-engine.ts
│   ├── reading-setup.ts
│   └── reading-format.ts
├── _store/
│   ├── quiz-store.ts                # Zustand session-only quiz store
│   └── reading-store.ts             # Zustand session-only reading store
├── _hooks/                          # Client side-effect hooks
│   ├── use-quiz-timer.ts
│   ├── use-quiz-shortcuts.ts
│   ├── use-quiz-auto-advance.ts
│   └── use-reading-timer.ts
├── _data/                           # Curated UI group JSONs & canonical normalized dataset
│   ├── hiragana-groups.json
│   ├── katakana-groups.json
│   └── kana.ts
└── _types/
    ├── kana-group.ts                # Setup group card interfaces
    ├── kana.ts                      # Canonical Stage 1 kana & quiz types
    └── reading.ts                   # Reading Mode types
tests/                               # Vitest unit test suite
├── build-tauri.test.ts
├── kana-data.test.ts
├── quiz-engine.test.ts
├── quiz-store.test.ts
├── reading-engine.test.ts
└── hirakata.test.ts
scripts/
└── build-tauri.mjs                  # Cross-platform TAURI_BUILD=1 static export & segment normalizer
src-tauri/                           # Tauri v2 Rust desktop shell
├── Cargo.toml
├── Cargo.lock
├── build.rs
├── tauri.conf.json
├── capabilities/default.json
├── icons/
└── src/
    ├── lib.rs
    └── main.rs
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
| `/hiragana` | Implemented | Interactive Hiragana group selector with Quiz Mode & Reading Mode configuration |
| `/hiragana/quiz` | Implemented | Live Hiragana quiz session (redirects to `/hiragana` if no active session) |
| `/hiragana/reading` | Implemented | Continuous Hiragana reading drill (redirects to `/hiragana` if no active session) |
| `/katakana` | Implemented | Interactive Katakana group selector with Quiz Mode & Reading Mode configuration |
| `/katakana/quiz` | Implemented | Live Katakana quiz session (redirects to `/katakana` if no active session) |
| `/katakana/reading` | Implemented | Continuous Katakana reading drill (redirects to `/katakana` if no active session) |
| `/hirakata` | Implemented | Mixed Hiragana & Katakana setup with independent per-script tabs |
| `/hirakata/quiz` | Implemented | Live mixed-script quiz session (redirects to `/hirakata` if no active session) |
| `/hirakata/reading` | Implemented | Continuous mixed-script reading drill (redirects to `/hirakata` if no active session) |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `pnpm dev` — Start the Next.js development server
- `pnpm build` — Build for production (standalone output for web/Docker)
- `pnpm build:tauri` — Build static export (`out/`) for Tauri desktop
- `pnpm start` — Start the production server
- `pnpm lint` — Run ESLint
- `pnpm test` — Run Vitest unit tests
- `pnpm test:watch` — Run Vitest in watch mode
- `pnpm tauri:dev` — Run the Tauri desktop app in development mode
- `pnpm tauri:build` — Build the native Tauri desktop executable & installer

### Running as a Desktop App (Tauri v2)

If you just want to use the desktop app without building from source, download the prebuilt executable or installer from the [v1.3.1 GitHub Release](https://github.com/MRaihanZ/learn-japanese/releases/tag/v1.3.1).

To build locally, you need Rust (`rustup` / `cargo`) and platform native build tools (MSVC C++ Build Tools + WebView2 on Windows). `pnpm tauri:build` automatically runs `pnpm build:tauri` (`TAURI_BUILD=1` static export to `out/`) without affecting Docker's `standalone` build.

```bash
# Development window (hot reloads against Next.js dev server)
pnpm tauri:dev

# Production desktop binary & installers
pnpm tauri:build
```

Windows build outputs:
- Portable executable: `src-tauri/target/release/learn-japanese.exe`
- NSIS installer: `src-tauri/target/release/bundle/nsis/Kana Quiz_<version>_x64-setup.exe`
- MSI installer: `src-tauri/target/release/bundle/msi/Kana Quiz_<version>_x64_en-US.msi`

*(Tip: on a clean Rust compile, you can cap CPU usage with `CARGO_BUILD_JOBS=4` — e.g. `$env:CARGO_BUILD_JOBS=4; pnpm tauri:build` in PowerShell.)*

Automated GitHub Releases (`.github/workflows/release.yml`) build and publish **Windows** (Portable `.exe`, NSIS, MSI), **Linux** (`.AppImage`, `.deb`, `.rpm`), and **macOS Universal** (`.dmg`, `.app.tar.gz`) binaries plus `SHA256SUMS.txt` whenever a `v*` tag is pushed.

### Running with Docker

```bash
# Build and run with Docker Compose (exposes port 3000)
docker compose up --build

# Or build and run directly with Docker
docker build -t learn-japanese .
docker run -p 3000:3000 learn-japanese
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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

## Canonical Data Model (`app/_types/kana.ts`)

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

## Roadmap

- **Stage 1 (Current):** Playable Hiragana, Katakana & Mixed `/hirakata` Quiz and Reading modes, decoupled engines, Zustand session stores, `wanakana` typing input, pause/resume & finish controls, Vitest test suite, multi-stage standalone Docker setup, and Tauri v2 offline desktop app. *(Remaining: build-time raw `data/` sanitizer `scripts/validate-kana.ts`.)*
- **Stage 2 (Planned):** Accounts, authentication, database persistence (and/or local SQLite via Tauri for offline desktop), scoreboard/stats, and future study modules plugged into the Stage 1 engines.

## Credits & License

See [CREDITS.md](./CREDITS.md) and [LICENSE](./LICENSE) (Apache License 2.0).
