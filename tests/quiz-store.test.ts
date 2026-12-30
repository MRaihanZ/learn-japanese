import { beforeEach, describe, expect, it } from "vitest";
import { HIRAGANA_GROUPS, HIRAGANA_ITEMS } from "../app/_data/kana";
import {
  buildQuizTitle,
  formatElapsedTime,
  getGroupSubtitle,
} from "../app/_lib/quiz-format";
import {
  buildQuizConfigFromSelection,
  countSelectedCharacters,
  countTotalCharacters,
  getDefaultSelectedLabels,
  toggleCategoryLabels,
} from "../app/_lib/quiz-setup";
import { useQuizStore } from "../app/_store/quiz-store";

describe("quiz setup and formatting helpers", () => {
  it("computes default selection (104 selected, 2 archaic unselected out of 106)", () => {
    const defaults = getDefaultSelectedLabels(HIRAGANA_GROUPS);
    expect(countTotalCharacters(HIRAGANA_GROUPS)).toBe(106);
    expect(countSelectedCharacters(HIRAGANA_GROUPS, defaults)).toBe(104);

    const withArchaic = toggleCategoryLabels(defaults, HIRAGANA_GROUPS, [
      "archaic",
    ]);
    expect(countSelectedCharacters(HIRAGANA_GROUPS, withArchaic)).toBe(106);
  });

  it("formats elapsed time and avoids spoiling kana in romaji-to-kana subtitle", () => {
    expect(formatElapsedTime(0)).toBe("00:00");
    expect(formatElapsedTime(105)).toBe("01:45");
    expect(formatElapsedTime(3661)).toBe("1:01:01");

    expect(buildQuizTitle("hiragana", "classic", 46)).toBe(
      "Hiragana Quiz • Classic Mode (46 characters)",
    );

    const shi = HIRAGANA_ITEMS.find((item) => item.kana === "し")!;
    expect(
      getGroupSubtitle(shi, "kana-to-romaji", "multiple-choice", HIRAGANA_ITEMS),
    ).toContain("さ・し・す・せ・そ");
    expect(
      getGroupSubtitle(shi, "romaji-to-kana", "multiple-choice", HIRAGANA_ITEMS),
    ).not.toContain("し");
  });
});

describe("Zustand quiz session store", () => {
  beforeEach(() => {
    useQuizStore.getState().resetSession();
  });

  it("runs through a complete classic multiple-choice session", () => {
    const config = buildQuizConfigFromSelection({
      script: "hiragana",
      selectedLabels: ["Archaic"],
      mode: "classic",
      direction: "kana-to-romaji",
      inputStyle: "multiple-choice",
    });

    const started = useQuizStore.getState().startSession("hiragana", config);
    expect(started).toBe(true);
    expect(useQuizStore.getState().phase).toBe("playing");
    expect(useQuizStore.getState().queue).toHaveLength(2);

    // Answer question 1 correctly
    const q1 = useQuizStore.getState().currentQuestion!;
    useQuizStore.getState().selectChoice(q1.correctChoiceKey!);
    useQuizStore.getState().submitAnswer();

    expect(useQuizStore.getState().phase).toBe("feedback");
    expect(useQuizStore.getState().lastFeedback?.isCorrect).toBe(true);
    expect(useQuizStore.getState().streak).toBe(1);
    expect(useQuizStore.getState().bestStreak).toBe(1);

    // Advance to question 2 and skip it
    useQuizStore.getState().advanceQuestion();
    expect(useQuizStore.getState().phase).toBe("playing");
    expect(useQuizStore.getState().currentIndex).toBe(1);

    useQuizStore.getState().skipQuestion();
    expect(useQuizStore.getState().phase).toBe("feedback");
    expect(useQuizStore.getState().lastFeedback?.isSkipped).toBe(true);
    expect(useQuizStore.getState().streak).toBe(0);
    expect(useQuizStore.getState().bestStreak).toBe(1);

    // Advance finishes the classic session
    useQuizStore.getState().advanceQuestion();
    expect(useQuizStore.getState().phase).toBe("finished");
    expect(useQuizStore.getState().history).toHaveLength(2);
  });

  it("supports infinity typing mode, live conversion, and manual finish", () => {
    const config = buildQuizConfigFromSelection({
      script: "hiragana",
      selectedLabels: ["A"],
      mode: "infinity",
      direction: "romaji-to-kana",
      inputStyle: "typing",
    });

    useQuizStore.getState().startSession("hiragana", config);
    const q1 = useQuizStore.getState().currentQuestion!;

    useQuizStore.getState().setTypingValue(q1.item.romaji);
    expect(useQuizStore.getState().typingValue).toBe(q1.item.kana);

    useQuizStore.getState().submitAnswer();
    expect(useQuizStore.getState().lastFeedback?.isCorrect).toBe(true);

    useQuizStore.getState().advanceQuestion();
    expect(useQuizStore.getState().phase).toBe("playing");
    expect(useQuizStore.getState().currentIndex).toBe(1);

    useQuizStore.getState().finishSession();
    expect(useQuizStore.getState().phase).toBe("finished");
  });

  it("pauses timer and blocks answers while paused, and allows finishing classic mode early", () => {
    const config = buildQuizConfigFromSelection({
      script: "hiragana",
      selectedLabels: ["A"],
      mode: "classic",
      direction: "kana-to-romaji",
      inputStyle: "multiple-choice",
    });

    useQuizStore.getState().startSession("hiragana", config);
    useQuizStore.getState().tickTimer();
    expect(useQuizStore.getState().elapsedSeconds).toBe(1);

    // Pause freezes timer and ignores answer selection/submission
    useQuizStore.getState().togglePause();
    expect(useQuizStore.getState().isPaused).toBe(true);
    useQuizStore.getState().tickTimer();
    expect(useQuizStore.getState().elapsedSeconds).toBe(1);

    const q = useQuizStore.getState().currentQuestion!;
    useQuizStore.getState().selectChoice(q.correctChoiceKey!);
    expect(useQuizStore.getState().selectedChoiceKey).toBeNull();

    // Resume re-enables timer
    useQuizStore.getState().togglePause();
    expect(useQuizStore.getState().isPaused).toBe(false);
    useQuizStore.getState().tickTimer();
    expect(useQuizStore.getState().elapsedSeconds).toBe(2);

    // Finish early in Classic mode transitions directly to summary
    useQuizStore.getState().finishSession();
    expect(useQuizStore.getState().phase).toBe("finished");
    expect(useQuizStore.getState().isPaused).toBe(false);
  });
});
