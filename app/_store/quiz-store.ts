import { create } from "zustand";
import { KANA_ITEMS, getKanaItemsForScript } from "../_data/kana";
import {
  buildClassicQueue,
  buildQuestion,
  convertTypingInput,
  filterKanaPool,
  getExpectedDisplayAnswer,
  gradeAnswer,
  pickNextInfinityItem,
} from "../_lib/quiz-engine";
import type {
  ChoiceKey,
  KanaItem,
  PracticeScript,
  QuizAnswerFeedback,
  QuizAnswerRecord,
  QuizConfig,
  QuizPhase,
  QuizQuestion,
} from "../_types/kana";

export interface QuizSessionState {
  activeScript: PracticeScript | null;
  config: QuizConfig | null;
  pool: KanaItem[];
  queue: KanaItem[];
  currentIndex: number;
  currentQuestion: QuizQuestion | null;
  phase: QuizPhase;
  selectedChoiceKey: ChoiceKey | null;
  typingValue: string;
  lastFeedback: QuizAnswerFeedback | null;
  history: QuizAnswerRecord[];
  streak: number;
  bestStreak: number;
  elapsedSeconds: number;
  isPaused: boolean;
}

export interface QuizSessionActions {
  startSession: (script: PracticeScript, config: QuizConfig) => boolean;
  selectChoice: (key: ChoiceKey) => void;
  setTypingValue: (rawValue: string) => void;
  submitAnswer: () => void;
  skipQuestion: () => void;
  advanceQuestion: () => void;
  togglePause: () => void;
  finishSession: () => void;
  restartSession: () => void;
  tickTimer: () => void;
  resetSession: () => void;
}

export type QuizStore = QuizSessionState & QuizSessionActions;

const INITIAL_STATE: QuizSessionState = {
  activeScript: null,
  config: null,
  pool: [],
  queue: [],
  currentIndex: 0,
  currentQuestion: null,
  phase: "idle",
  selectedChoiceKey: null,
  typingValue: "",
  lastFeedback: null,
  history: [],
  streak: 0,
  bestStreak: 0,
  elapsedSeconds: 0,
  isPaused: false,
};

export const useQuizStore = create<QuizStore>((set, get) => ({
  ...INITIAL_STATE,

  startSession: (script, config) => {
    const pool = filterKanaPool(KANA_ITEMS, config);
    if (pool.length === 0) {
      return false;
    }

    const queue = config.mode === "classic" ? buildClassicQueue(pool) : [];
    const firstItem =
      config.mode === "classic" ? queue[0] : pickNextInfinityItem(pool);
    const fallbackPool = getKanaItemsForScript(firstItem.script);
    const firstQuestion = buildQuestion(firstItem, pool, fallbackPool, config);

    set({
      ...INITIAL_STATE,
      activeScript: script,
      config,
      pool,
      queue,
      currentIndex: 0,
      currentQuestion: firstQuestion,
      phase: "playing",
    });

    return true;
  },

  selectChoice: (key) => {
    const { phase, config, isPaused } = get();
    if (
      isPaused ||
      phase !== "playing" ||
      config?.inputStyle !== "multiple-choice"
    ) {
      return;
    }

    set({ selectedChoiceKey: key });
  },

  setTypingValue: (rawValue) => {
    const { phase, config, currentQuestion, isPaused } = get();
    if (
      isPaused ||
      phase !== "playing" ||
      !config ||
      !currentQuestion ||
      config.inputStyle !== "typing"
    ) {
      return;
    }

    const converted = convertTypingInput(
      rawValue,
      currentQuestion.item.script,
      config.direction,
    );
    set({ typingValue: converted });
  },

  submitAnswer: () => {
    const {
      phase,
      isPaused,
      config,
      currentQuestion,
      selectedChoiceKey,
      typingValue,
      history,
      streak,
      bestStreak,
    } = get();

    if (isPaused || phase !== "playing" || !config || !currentQuestion) {
      return;
    }

    let isCorrect = false;
    let submittedAnswer = "";
    let expectedAnswer = getExpectedDisplayAnswer(
      currentQuestion.item,
      config.direction,
    );

    if (config.inputStyle === "multiple-choice") {
      if (!selectedChoiceKey) {
        return;
      }

      const selectedChoice = currentQuestion.choices.find(
        (choice) => choice.key === selectedChoiceKey,
      );
      if (!selectedChoice) {
        return;
      }

      submittedAnswer = selectedChoice.label;
      isCorrect = selectedChoice.key === currentQuestion.correctChoiceKey;
    } else {
      if (!typingValue.trim()) {
        return;
      }

      const graded = gradeAnswer(
        currentQuestion.item,
        typingValue,
        config.direction,
      );
      isCorrect = graded.isCorrect;
      submittedAnswer = graded.normalizedAnswer;
      expectedAnswer = graded.expectedAnswer;
    }

    const nextStreak = isCorrect ? streak + 1 : 0;
    const nextBestStreak = Math.max(bestStreak, nextStreak);

    const record: QuizAnswerRecord = {
      item: currentQuestion.item,
      submittedAnswer,
      expectedAnswer,
      isCorrect,
      isSkipped: false,
    };

    const feedback: QuizAnswerFeedback = {
      isCorrect,
      isSkipped: false,
      submittedAnswer,
      expectedAnswer,
      selectedChoiceKey: selectedChoiceKey ?? undefined,
      correctChoiceKey: currentQuestion.correctChoiceKey,
    };

    set({
      phase: "feedback",
      lastFeedback: feedback,
      history: [...history, record],
      streak: nextStreak,
      bestStreak: nextBestStreak,
    });
  },

  skipQuestion: () => {
    const { phase, isPaused, config, currentQuestion, history } = get();
    if (isPaused || phase !== "playing" || !config || !currentQuestion) {
      return;
    }

    const expectedAnswer = getExpectedDisplayAnswer(
      currentQuestion.item,
      config.direction,
    );

    const record: QuizAnswerRecord = {
      item: currentQuestion.item,
      submittedAnswer: "",
      expectedAnswer,
      isCorrect: false,
      isSkipped: true,
    };

    const feedback: QuizAnswerFeedback = {
      isCorrect: false,
      isSkipped: true,
      submittedAnswer: "",
      expectedAnswer,
      correctChoiceKey: currentQuestion.correctChoiceKey,
    };

    set({
      phase: "feedback",
      lastFeedback: feedback,
      history: [...history, record],
      streak: 0,
    });
  },

  advanceQuestion: () => {
    const {
      phase,
      isPaused,
      config,
      activeScript,
      pool,
      queue,
      currentIndex,
      currentQuestion,
    } = get();

    if (isPaused || phase !== "feedback" || !config || !activeScript) {
      return;
    }

    if (config.mode === "classic") {
      const nextIndex = currentIndex + 1;
      if (nextIndex >= queue.length) {
        set({
          phase: "finished",
          lastFeedback: null,
          selectedChoiceKey: null,
          typingValue: "",
        });
        return;
      }

      const nextItem = queue[nextIndex];
      const fallbackPool = getKanaItemsForScript(nextItem.script);
      const nextQuestion = buildQuestion(nextItem, pool, fallbackPool, config);

      set({
        currentIndex: nextIndex,
        currentQuestion: nextQuestion,
        phase: "playing",
        selectedChoiceKey: null,
        typingValue: "",
        lastFeedback: null,
      });
      return;
    }

    const nextItem = pickNextInfinityItem(pool, currentQuestion?.item.id);
    const fallbackPool = getKanaItemsForScript(nextItem.script);
    const nextQuestion = buildQuestion(nextItem, pool, fallbackPool, config);

    set({
      currentIndex: currentIndex + 1,
      currentQuestion: nextQuestion,
      phase: "playing",
      selectedChoiceKey: null,
      typingValue: "",
      lastFeedback: null,
    });
  },

  togglePause: () => {
    const { phase, isPaused } = get();
    if (phase !== "playing" && phase !== "feedback") {
      return;
    }
    set({ isPaused: !isPaused });
  },

  finishSession: () => {
    const { phase } = get();
    if (phase === "playing" || phase === "feedback") {
      set({
        phase: "finished",
        isPaused: false,
        lastFeedback: null,
        selectedChoiceKey: null,
        typingValue: "",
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

  tickTimer: () => {
    const { phase, isPaused, elapsedSeconds } = get();
    if (!isPaused && (phase === "playing" || phase === "feedback")) {
      set({ elapsedSeconds: elapsedSeconds + 1 });
    }
  },

  resetSession: () => {
    set(INITIAL_STATE);
  },
}));
