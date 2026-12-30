import { beforeEach, describe, expect, it } from "vitest";
import { HIRAGANA_ITEMS, KATAKANA_ITEMS } from "../app/_data/kana";
import {
  RANDOM_MAX_CHARS_PER_WORD,
  RANDOM_MIN_CHARS_PER_WORD,
  clampCharsPerWord,
  clampWordCount,
  computeReadingStats,
  generateReadingWords,
  gradeReadingWord,
  isReadingInputPrefixValid,
  parseNumberInput,
} from "../app/_lib/reading-engine";
import {
  buildReadingTitle,
  formatWordLengthLabel,
} from "../app/_lib/reading-format";
import { buildReadingConfigFromSelection } from "../app/_lib/reading-setup";
import { useReadingStore } from "../app/_store/reading-store";
import type { ReadingWord } from "../app/_types/reading";

function makeSeededRng(seed = 101): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("reading engine", () => {
  it("clamps word count and characters per word cleanly", () => {
    expect(clampWordCount(20)).toBe(20);
    expect(clampWordCount(0)).toBe(1);
    expect(clampWordCount(999)).toBe(100);
    expect(clampWordCount(Number.NaN)).toBe(20);
    expect(clampWordCount(parseNumberInput(""))).toBe(20);
    expect(clampWordCount(parseNumberInput("   "))).toBe(20);

    expect(clampCharsPerWord(4)).toBe(4);
    expect(clampCharsPerWord(-2)).toBe(1);
    expect(clampCharsPerWord(99)).toBe(12);
    expect(clampCharsPerWord(Number.NaN)).toBe(4);
    expect(clampCharsPerWord(parseNumberInput(""))).toBe(4);
  });

  it("generates exact word count and character length from selected pool", () => {
    const aRow = HIRAGANA_ITEMS.filter((item) => item.row === "a");
    const words = generateReadingWords(
      aRow,
      15,
      4,
      "kana-to-romaji",
      makeSeededRng(7),
    );

    expect(words).toHaveLength(15);
    for (const word of words) {
      expect(word.items).toHaveLength(4);
      expect(word.prompt).toBe(word.kana);
      expect(word.expected).toBe(word.romaji);
      expect(word.items.every((item) => item.row === "a")).toBe(true);
    }
  });

  it("avoids leading ん in multi-character words when other characters exist", () => {
    const wnRow = HIRAGANA_ITEMS.filter(
      (item) => !item.isArchaic && item.row === "w",
    );
    const words = generateReadingWords(
      wnRow,
      20,
      4,
      "romaji-to-kana",
      makeSeededRng(19),
    );

    expect(words.every((word) => word.items[0].kana !== "ん")).toBe(true);
  });

  it("grades multi-character words with Hepburn, Kunrei, and IME aliases", () => {
    const shi = HIRAGANA_ITEMS.find((item) => item.kana === "し")!;
    const chi = HIRAGANA_ITEMS.find((item) => item.kana === "ち")!;
    const du = HIRAGANA_ITEMS.find((item) => item.kana === "づ")!;

    const word: ReadingWord = {
      id: "word-test",
      items: [shi, chi, du],
      kana: "しちづ",
      romaji: "shichidu",
      prompt: "しちづ",
      expected: "shichidu",
      targetScript: "hiragana",
    };

    expect(
      gradeReadingWord(word, "shichizu", "hiragana", "kana-to-romaji")
        .isCorrect,
    ).toBe(true);
    expect(
      gradeReadingWord(word, "sitidu", "hiragana", "kana-to-romaji").isCorrect,
    ).toBe(true);
    expect(
      gradeReadingWord(word, "shichidzu", "hiragana", "kana-to-romaji")
        .isCorrect,
    ).toBe(true);
    expect(
      gradeReadingWord(word, "shichita", "hiragana", "kana-to-romaji")
        .isCorrect,
    ).toBe(false);

    expect(
      gradeReadingWord(word, "shichidzu", "hiragana", "romaji-to-kana")
        .isCorrect,
    ).toBe(true);
    expect(
      gradeReadingWord(word, "しちづ", "hiragana", "romaji-to-kana").isCorrect,
    ).toBe(true);
  });

  it("validates live input prefixes accurately in both directions", () => {
    const shi = HIRAGANA_ITEMS.find((item) => item.kana === "し")!;
    const chi = HIRAGANA_ITEMS.find((item) => item.kana === "ち")!;
    const word: ReadingWord = {
      id: "word-prefix",
      items: [shi, chi],
      kana: "しち",
      romaji: "shichi",
      prompt: "しち",
      expected: "shichi",
      targetScript: "hiragana",
    };

    expect(
      isReadingInputPrefixValid(word, "sh", "hiragana", "kana-to-romaji"),
    ).toBe(true);
    expect(
      isReadingInputPrefixValid(word, "sit", "hiragana", "kana-to-romaji"),
    ).toBe(true);
    expect(
      isReadingInputPrefixValid(word, "sa", "hiragana", "kana-to-romaji"),
    ).toBe(false);

    expect(
      isReadingInputPrefixValid(word, "しt", "hiragana", "romaji-to-kana"),
    ).toBe(true);
    expect(
      isReadingInputPrefixValid(word, "しch", "hiragana", "romaji-to-kana"),
    ).toBe(true);
    expect(
      isReadingInputPrefixValid(word, "さ", "hiragana", "romaji-to-kana"),
    ).toBe(false);
  });

  it("computes WPM, CPM, and accuracy accurately", () => {
    const kaRow = KATAKANA_ITEMS.filter((item) => item.row === "k");
    const [w1, w2] = generateReadingWords(
      kaRow,
      2,
      4,
      "kana-to-romaji",
      makeSeededRng(5),
    );

    const stats = computeReadingStats(
      [
        { word: w1, submittedAnswer: w1.romaji, isCorrect: true, isSkipped: false },
        { word: w2, submittedAnswer: "wrong", isCorrect: false, isSkipped: false },
      ],
      60000,
    );

    expect(stats).toEqual({
      completed: 2,
      correct: 1,
      incorrect: 1,
      skipped: 0,
      accuracy: 50,
      wpm: 1,
      cpm: 4,
      correctKanaChars: 4,
    });

    expect(buildReadingTitle("katakana", 20, 4)).toBe(
      "Katakana Reading • 20 words (4 chars/word)",
    );
    expect(buildReadingTitle("hiragana", 20, 4, "random")).toBe(
      "Hiragana Reading • 20 words (2–5 chars/word)",
    );
    expect(formatWordLengthLabel("random", 4)).toBe("2–5 chars/word");
    expect(formatWordLengthLabel("fixed", 1)).toBe("1 char/word");
  });

  it("varies word length randomly within 2–5 characters in random length mode", () => {
    const aRow = HIRAGANA_ITEMS.filter((item) => item.row === "a");
    const words = generateReadingWords(
      aRow,
      30,
      4,
      "kana-to-romaji",
      makeSeededRng(42),
      "random",
    );

    expect(words).toHaveLength(30);
    const lengths = new Set(words.map((word) => word.items.length));
    for (const length of lengths) {
      expect(length).toBeGreaterThanOrEqual(RANDOM_MIN_CHARS_PER_WORD);
      expect(length).toBeLessThanOrEqual(RANDOM_MAX_CHARS_PER_WORD);
    }
    expect(lengths.size).toBeGreaterThan(1);
  });
});

describe("Zustand reading session store", () => {
  beforeEach(() => {
    useReadingStore.getState().resetSession();
  });

  it("runs a continuous reading session from first keystroke to summary", () => {
    const config = buildReadingConfigFromSelection({
      script: "hiragana",
      selectedLabels: ["A"],
      direction: "kana-to-romaji",
      wordCount: 2,
      charsPerWord: 3,
    });

    const started = useReadingStore.getState().startSession("hiragana", config);
    expect(started).toBe(true);
    expect(useReadingStore.getState().phase).toBe("playing");
    expect(useReadingStore.getState().startedAtMs).toBeNull();
    expect(useReadingStore.getState().words).toHaveLength(2);

    // First keystroke starts the timer
    const word0 = useReadingStore.getState().words[0];
    useReadingStore.getState().setInputValue(word0.romaji);
    expect(useReadingStore.getState().startedAtMs).not.toBeNull();

    useReadingStore.getState().submitCurrentWord();
    expect(useReadingStore.getState().currentIndex).toBe(1);
    expect(useReadingStore.getState().results).toHaveLength(1);
    expect(useReadingStore.getState().results[0].isCorrect).toBe(true);
    expect(useReadingStore.getState().streak).toBe(1);
    expect(useReadingStore.getState().inputValue).toBe("");

    // Skip final word finishes session
    useReadingStore.getState().skipCurrentWord();
    expect(useReadingStore.getState().phase).toBe("finished");
    expect(useReadingStore.getState().results).toHaveLength(2);
    expect(useReadingStore.getState().results[1].isSkipped).toBe(true);
    expect(useReadingStore.getState().bestStreak).toBe(1);
  });

  it("pauses timer without counting paused duration and supports early finish", () => {
    const config = buildReadingConfigFromSelection({
      script: "hiragana",
      selectedLabels: ["A"],
      direction: "kana-to-romaji",
      wordCount: 5,
      charsPerWord: 3,
    });

    useReadingStore.getState().startSession("hiragana", config);
    const firstWord = useReadingStore.getState().words[0];
    useReadingStore.getState().setInputValue(firstWord.romaji);
    useReadingStore.getState().submitCurrentWord();
    expect(useReadingStore.getState().results).toHaveLength(1);

    // Pause freezes timer and blocks typing/skip
    useReadingStore.getState().togglePause();
    expect(useReadingStore.getState().isPaused).toBe(true);
    expect(useReadingStore.getState().startedAtMs).toBeNull();
    const frozenElapsed = useReadingStore.getState().elapsedMs;

    useReadingStore.getState().setInputValue("aaa");
    expect(useReadingStore.getState().inputValue).toBe("");
    useReadingStore.getState().skipCurrentWord();
    expect(useReadingStore.getState().results).toHaveLength(1);
    useReadingStore.getState().tickElapsed();
    expect(useReadingStore.getState().elapsedMs).toBe(frozenElapsed);

    // Resume restarts timer from accumulated elapsedMs
    useReadingStore.getState().togglePause();
    expect(useReadingStore.getState().isPaused).toBe(false);
    expect(useReadingStore.getState().startedAtMs).not.toBeNull();

    // Finish early moves straight to finished summary
    useReadingStore.getState().finishSession();
    expect(useReadingStore.getState().phase).toBe("finished");
    expect(useReadingStore.getState().isPaused).toBe(false);
    expect(useReadingStore.getState().results).toHaveLength(1);
  });
});
