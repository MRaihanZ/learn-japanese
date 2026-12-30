import { create } from "zustand";
import { KANA_ITEMS } from "../_data/kana";
import { convertTypingInput, filterKanaPool } from "../_lib/quiz-engine";
import { generateReadingWords, gradeReadingWord } from "../_lib/reading-engine";
import type { KanaItem, PracticeScript } from "../_types/kana";
import type {
  ReadingConfig,
  ReadingPhase,
  ReadingWord,
  ReadingWordResult,
} from "../_types/reading";

export interface ReadingSessionState {
  activeScript: PracticeScript | null;
  config: ReadingConfig | null;
  pool: KanaItem[];
  words: ReadingWord[];
  currentIndex: number;
  inputValue: string;
  results: ReadingWordResult[];
  phase: ReadingPhase;
  streak: number;
  bestStreak: number;
  startedAtMs: number | null;
  accumulatedMs: number;
  elapsedMs: number;
  isPaused: boolean;
}

export interface ReadingSessionActions {
  startSession: (script: PracticeScript, config: ReadingConfig) => boolean;
  setInputValue: (rawValue: string) => void;
  submitCurrentWord: () => void;
  skipCurrentWord: () => void;
  togglePause: () => void;
  finishSession: () => void;
  tickElapsed: () => void;
  restartSession: () => void;
  resetSession: () => void;
}

export type ReadingStore = ReadingSessionState & ReadingSessionActions;

const INITIAL_STATE: ReadingSessionState = {
  activeScript: null,
  config: null,
  pool: [],
  words: [],
  currentIndex: 0,
  inputValue: "",
  results: [],
  phase: "idle",
  streak: 0,
  bestStreak: 0,
  startedAtMs: null,
  accumulatedMs: 0,
  elapsedMs: 0,
  isPaused: false,
};

function computeCurrentElapsedMs(
  accumulatedMs: number,
  startedAtMs: number | null,
  now: number,
): number {
  if (startedAtMs === null) {
    return accumulatedMs;
  }
  return accumulatedMs + Math.max(0, now - startedAtMs);
}

export const useReadingStore = create<ReadingStore>((set, get) => ({
  ...INITIAL_STATE,

  startSession: (script, config) => {
    const pool = filterKanaPool(KANA_ITEMS, config);

    if (pool.length === 0) {
      return false;
    }

    const words = generateReadingWords(
      pool,
      config.wordCount,
      config.charsPerWord,
      config.direction,
      Math.random,
      config.wordLengthMode,
    );

    set({
      ...INITIAL_STATE,
      activeScript: script,
      config,
      pool,
      words,
      phase: "playing",
    });

    return true;
  },

  setInputValue: (rawValue) => {
    const { phase, isPaused, config, words, currentIndex, startedAtMs } = get();
    const currentWord = words[currentIndex];
    if (isPaused || phase !== "playing" || !config || !currentWord) {
      return;
    }

    const converted = convertTypingInput(
      rawValue,
      currentWord.targetScript,
      config.direction,
    );

    const nextStartedAtMs =
      startedAtMs === null && converted.trim().length > 0
        ? Date.now()
        : startedAtMs;

    set({
      inputValue: converted,
      startedAtMs: nextStartedAtMs,
    });
  },

  submitCurrentWord: () => {
    const {
      phase,
      isPaused,
      config,
      words,
      currentIndex,
      inputValue,
      results,
      streak,
      bestStreak,
      startedAtMs,
      accumulatedMs,
    } = get();

    if (isPaused || phase !== "playing" || !config) {
      return;
    }

    const currentWord = words[currentIndex];
    if (!currentWord || !inputValue.trim()) {
      return;
    }

    const now = Date.now();
    const effectiveStart = startedAtMs ?? now;
    const nextElapsedMs = computeCurrentElapsedMs(
      accumulatedMs,
      effectiveStart,
      now,
    );

    const { isCorrect, normalizedAnswer } = gradeReadingWord(
      currentWord,
      inputValue,
      currentWord.targetScript,
      config.direction,
    );

    const nextStreak = isCorrect ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);
    const nextResults: ReadingWordResult[] = [
      ...results,
      {
        word: currentWord,
        submittedAnswer: normalizedAnswer,
        isCorrect,
        isSkipped: false,
      },
    ];

    const nextIndex = currentIndex + 1;
    const isFinished = nextIndex >= words.length;

    set({
      results: nextResults,
      currentIndex: isFinished ? currentIndex : nextIndex,
      inputValue: "",
      streak: nextStreak,
      bestStreak: nextBestStreak,
      startedAtMs: isFinished ? null : effectiveStart,
      accumulatedMs: isFinished ? nextElapsedMs : accumulatedMs,
      elapsedMs: nextElapsedMs,
      phase: isFinished ? "finished" : "playing",
    });
  },

  skipCurrentWord: () => {
    const {
      phase,
      isPaused,
      words,
      currentIndex,
      results,
      startedAtMs,
      accumulatedMs,
    } = get();
    if (isPaused || phase !== "playing") {
      return;
    }

    const currentWord = words[currentIndex];
    if (!currentWord) {
      return;
    }

    const now = Date.now();
    const effectiveStart = startedAtMs ?? now;
    const nextElapsedMs = computeCurrentElapsedMs(
      accumulatedMs,
      effectiveStart,
      now,
    );

    const nextResults: ReadingWordResult[] = [
      ...results,
      {
        word: currentWord,
        submittedAnswer: "",
        isCorrect: false,
        isSkipped: true,
      },
    ];

    const nextIndex = currentIndex + 1;
    const isFinished = nextIndex >= words.length;

    set({
      results: nextResults,
      currentIndex: isFinished ? currentIndex : nextIndex,
      inputValue: "",
      streak: 0,
      startedAtMs: isFinished ? null : effectiveStart,
      accumulatedMs: isFinished ? nextElapsedMs : accumulatedMs,
      elapsedMs: nextElapsedMs,
      phase: isFinished ? "finished" : "playing",
    });
  },

  togglePause: () => {
    const {
      phase,
      isPaused,
      startedAtMs,
      accumulatedMs,
      results,
      inputValue,
    } = get();

    if (phase !== "playing") {
      return;
    }

    const now = Date.now();

    if (!isPaused) {
      const frozenMs = computeCurrentElapsedMs(accumulatedMs, startedAtMs, now);
      set({
        isPaused: true,
        startedAtMs: null,
        accumulatedMs: frozenMs,
        elapsedMs: frozenMs,
      });
      return;
    }

    const hadActivity =
      accumulatedMs > 0 || results.length > 0 || inputValue.trim().length > 0;

    set({
      isPaused: false,
      startedAtMs: hadActivity ? now : null,
    });
  },

  finishSession: () => {
    const { phase, startedAtMs, accumulatedMs } = get();
    if (phase !== "playing") {
      return;
    }

    const frozenMs = computeCurrentElapsedMs(
      accumulatedMs,
      startedAtMs,
      Date.now(),
    );

    set({
      phase: "finished",
      isPaused: false,
      startedAtMs: null,
      accumulatedMs: frozenMs,
      elapsedMs: frozenMs,
      inputValue: "",
    });
  },

  tickElapsed: () => {
    const { phase, isPaused, startedAtMs, accumulatedMs } = get();
    if (phase === "playing" && !isPaused && startedAtMs !== null) {
      set({
        elapsedMs: computeCurrentElapsedMs(
          accumulatedMs,
          startedAtMs,
          Date.now(),
        ),
      });
    }
  },

  restartSession: () => {
    const { activeScript, config } = get();
    if (!activeScript || !config) {
      return;
    }
    get().startSession(activeScript, config);
  },

  resetSession: () => {
    set(INITIAL_STATE);
  },
}));
