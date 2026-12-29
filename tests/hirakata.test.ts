import { beforeEach, describe, expect, it } from "vitest";
import { KANA_ITEMS } from "../app/_data/kana";
import { filterKanaPool } from "../app/_lib/quiz-engine";
import {
  buildQuizTitle,
  getQuestionCardNote,
} from "../app/_lib/quiz-format";
import { buildMixedQuizConfigFromSelection } from "../app/_lib/quiz-setup";
import { generateReadingWords } from "../app/_lib/reading-engine";
import { buildMixedReadingConfigFromSelection } from "../app/_lib/reading-setup";
import { useQuizStore } from "../app/_store/quiz-store";
import { useReadingStore } from "../app/_store/reading-store";

function makeSeededRng(seed = 2026): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("hirakata mixed-script mode", () => {
  beforeEach(() => {
    useQuizStore.getState().resetSession();
    useReadingStore.getState().resetSession();
  });

  it("keeps per-script group selections independent without cross-script leakage", () => {
    const config = buildMixedQuizConfigFromSelection({
      hiraganaLabels: ["A"],
      katakanaLabels: ["K"],
      mode: "classic",
      direction: "kana-to-romaji",
      inputStyle: "multiple-choice",
    });

    const pool = filterKanaPool(KANA_ITEMS, config);
    expect(pool).toHaveLength(10);
    expect(
      pool.filter((item) => item.script === "hiragana").map((i) => i.kana),
    ).toEqual(["あ", "い", "う", "え", "お"]);
    expect(
      pool.filter((item) => item.script === "katakana").map((i) => i.kana),
    ).toEqual(["カ", "キ", "ク", "ケ", "コ"]);
  });

  it("converts typing input dynamically per active item script in hirakata quiz", () => {
    const config = buildMixedQuizConfigFromSelection({
      hiraganaLabels: ["A"],
      katakanaLabels: ["K"],
      mode: "classic",
      direction: "romaji-to-kana",
      inputStyle: "typing",
    });

    const started = useQuizStore.getState().startSession("hirakata", config);
    expect(started).toBe(true);
    expect(useQuizStore.getState().queue).toHaveLength(10);

    // Answer all 10 mixed items using rōmaji — wanakana converts to each item's script
    for (let i = 0; i < 10; i += 1) {
      const q = useQuizStore.getState().currentQuestion!;
      const note = getQuestionCardNote(q.item, "hirakata", "romaji-to-kana");
      expect(note).toContain(
        q.item.script === "hiragana" ? "Hiragana" : "Katakana",
      );

      useQuizStore.getState().setTypingValue(q.item.romaji);
      expect(useQuizStore.getState().typingValue).toBe(q.item.kana);

      useQuizStore.getState().submitAnswer();
      expect(useQuizStore.getState().lastFeedback?.isCorrect).toBe(true);
      useQuizStore.getState().advanceQuestion();
    }

    expect(useQuizStore.getState().phase).toBe("finished");
    expect(buildQuizTitle("hirakata", "classic", 10)).toBe(
      "Hiragana & Katakana Quiz • Classic Mode (10 characters)",
    );
  });

  it("keeps each word single-script in mixed romaji-to-kana reading mode for wanakana typing", () => {
    const config = buildMixedReadingConfigFromSelection({
      hiraganaLabels: ["A", "K"],
      katakanaLabels: ["A", "K"],
      direction: "romaji-to-kana",
      wordCount: 12,
      charsPerWord: 4,
    });

    const pool = filterKanaPool(KANA_ITEMS, config);
    const words = generateReadingWords(
      pool,
      12,
      4,
      "romaji-to-kana",
      makeSeededRng(17),
    );

    expect(words).toHaveLength(12);
    for (const word of words) {
      expect(word.items.every((item) => item.script === word.targetScript)).toBe(
        true,
      );
    }

    const scriptsUsed = new Set(words.map((word) => word.targetScript));
    expect(scriptsUsed.has("hiragana")).toBe(true);
    expect(scriptsUsed.has("katakana")).toBe(true);
  });

  it("runs a full hirakata romaji-to-kana reading session cleanly via Zustand store", () => {
    const config = buildMixedReadingConfigFromSelection({
      hiraganaLabels: ["A"],
      katakanaLabels: ["A"],
      direction: "romaji-to-kana",
      wordCount: 3,
      charsPerWord: 3,
    });

    expect(useReadingStore.getState().startSession("hirakata", config)).toBe(
      true,
    );

    for (let i = 0; i < 3; i += 1) {
      const word = useReadingStore.getState().words[i];
      useReadingStore.getState().setInputValue(word.romaji);
      expect(useReadingStore.getState().inputValue).toBe(word.kana);
      useReadingStore.getState().submitCurrentWord();
    }

    const state = useReadingStore.getState();
    expect(state.phase).toBe("finished");
    expect(state.results).toHaveLength(3);
    expect(state.results.every((r) => r.isCorrect)).toBe(true);
  });
});
