import { describe, expect, it } from "vitest";
import { HIRAGANA_ITEMS, KANA_ITEMS, KATAKANA_ITEMS } from "../app/_data/kana";
import {
  buildQuestion,
  computeQuizStats,
  convertTypingInput,
  filterKanaPool,
  fisherYatesShuffle,
  generateDistractors,
  gradeAnswer,
  normalizeSubmittedAnswer,
  pickNextInfinityItem,
} from "../app/_lib/quiz-engine";
import type { QuizConfig } from "../app/_types/kana";

function makeSeededRng(seed = 42): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("quiz engine", () => {
  it("filters kana pool by script, groups, rows, and archaic toggles", () => {
    const basicConfig: QuizConfig = {
      scripts: ["hiragana"],
      selectedGroups: ["gojuuon"],
      selectedRows: ["a", "k"],
      customIds: [],
      includeArchaic: false,
      archaicIds: [],
      mode: "classic",
      direction: "kana-to-romaji",
      inputStyle: "multiple-choice",
    };

    const basicPool = filterKanaPool(KANA_ITEMS, basicConfig);
    expect(basicPool).toHaveLength(10);
    expect(basicPool.every((item) => item.script === "hiragana")).toBe(true);

    const archaicOnlyConfig: QuizConfig = {
      scripts: ["katakana"],
      selectedGroups: [],
      selectedRows: [],
      customIds: [],
      includeArchaic: true,
      archaicIds: ["k-gojuuon-wi", "k-gojuuon-we"],
      mode: "classic",
      direction: "kana-to-romaji",
      inputStyle: "multiple-choice",
    };

    const archaicPool = filterKanaPool(KANA_ITEMS, archaicOnlyConfig);
    expect(archaicPool.map((item) => item.kana)).toEqual(["ヰ", "ヱ"]);
  });

  it("shuffles without mutating original array and preserves all elements", () => {
    const original = [1, 2, 3, 4, 5, 6, 7, 8];
    const shuffled = fisherYatesShuffle(original, makeSeededRng(7));

    expect(original).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(shuffled).toHaveLength(original.length);
    expect([...shuffled].sort((a, b) => a - b)).toEqual(original);
    expect(shuffled).not.toEqual(original);
  });

  it("generates 3 distinct distractors even for tiny active pools (e.g. 2 archaic chars)", () => {
    const archaicPool = HIRAGANA_ITEMS.filter((item) => item.isArchaic);
    expect(archaicPool).toHaveLength(2);

    const question = buildQuestion(
      archaicPool[0],
      archaicPool,
      HIRAGANA_ITEMS,
      { direction: "kana-to-romaji", inputStyle: "multiple-choice" },
      makeSeededRng(123),
    );

    expect(question.choices).toHaveLength(4);
    expect(question.correctChoiceKey).toBeDefined();
    const uniqueLabels = new Set(question.choices.map((c) => c.label));
    expect(uniqueLabels.size).toBe(4);
  });

  it("never produces duplicate romaji choice labels for homophones like じ and ぢ", () => {
    const ji = HIRAGANA_ITEMS.find((item) => item.kana === "じ")!;
    const di = HIRAGANA_ITEMS.find((item) => item.kana === "ぢ")!;
    const distractors = generateDistractors(
      ji,
      [ji, di],
      HIRAGANA_ITEMS,
      "kana-to-romaji",
      3,
      makeSeededRng(99),
    );

    expect(distractors).toHaveLength(3);
    expect(distractors.some((item) => item.romaji === "ji")).toBe(false);
  });

  it("avoids repeating the previous item in infinity mode when pool size > 1", () => {
    const twoItems = HIRAGANA_ITEMS.slice(0, 2);
    for (let i = 0; i < 10; i += 1) {
      const next = pickNextInfinityItem(
        twoItems,
        twoItems[0].id,
        makeSeededRng(i + 1),
      );
      expect(next.id).toBe(twoItems[1].id);
    }
  });

  it("grades kana-to-romaji answers with Hepburn & Kunrei aliases and case normalization", () => {
    const shi = HIRAGANA_ITEMS.find((item) => item.kana === "し")!;
    const fu = KATAKANA_ITEMS.find((item) => item.kana === "フ")!;
    const di = HIRAGANA_ITEMS.find((item) => item.kana === "ぢ")!;

    expect(gradeAnswer(shi, "  SHI ", "kana-to-romaji").isCorrect).toBe(true);
    expect(gradeAnswer(shi, "si", "kana-to-romaji").isCorrect).toBe(true);
    expect(gradeAnswer(shi, "sa", "kana-to-romaji").isCorrect).toBe(false);
    expect(gradeAnswer(fu, "hu", "kana-to-romaji").isCorrect).toBe(true);
    expect(gradeAnswer(di, "di", "kana-to-romaji").isCorrect).toBe(true);
    expect(gradeAnswer(di, "ji", "kana-to-romaji").isCorrect).toBe(true);
  });

  it("converts and grades romaji-to-kana via wanakana including n, archaic, and dzu", () => {
    expect(convertTypingInput("shi", "hiragana", "romaji-to-kana")).toBe("し");
    expect(convertTypingInput("shi", "katakana", "romaji-to-kana")).toBe("シ");
    expect(convertTypingInput("n", "hiragana", "romaji-to-kana")).toBe("n");
    expect(convertTypingInput("na", "hiragana", "romaji-to-kana")).toBe("な");
    expect(convertTypingInput("wi", "hiragana", "romaji-to-kana")).toBe("ゐ");
    expect(convertTypingInput("we", "katakana", "romaji-to-kana")).toBe("ヱ");
    expect(convertTypingInput("dzu", "hiragana", "romaji-to-kana")).toBe("づ");
    expect(convertTypingInput("dzu", "katakana", "romaji-to-kana")).toBe("ヅ");

    const nItem = HIRAGANA_ITEMS.find((item) => item.kana === "ん")!;
    const wiItem = KATAKANA_ITEMS.find((item) => item.kana === "ヰ")!;
    const dzuItem = HIRAGANA_ITEMS.find((item) => item.kana === "づ")!;

    expect(gradeAnswer(nItem, "n", "romaji-to-kana").isCorrect).toBe(true);
    expect(gradeAnswer(nItem, "nn", "romaji-to-kana").isCorrect).toBe(true);
    expect(gradeAnswer(nItem, "n'", "romaji-to-kana").isCorrect).toBe(true);
    expect(gradeAnswer(nItem, "ん", "romaji-to-kana").isCorrect).toBe(true);
    expect(
      normalizeSubmittedAnswer("kann", "hiragana", "romaji-to-kana"),
    ).toBe("かん");
    expect(
      normalizeSubmittedAnswer("kanna", "hiragana", "romaji-to-kana"),
    ).toBe("かんあ");
    expect(
      normalizeSubmittedAnswer("kann", "katakana", "romaji-to-kana"),
    ).toBe("カン");
    expect(gradeAnswer(wiItem, "wi", "romaji-to-kana").isCorrect).toBe(true);
    expect(gradeAnswer(dzuItem, "dzu", "romaji-to-kana").isCorrect).toBe(true);
    expect(gradeAnswer(dzuItem, "du", "romaji-to-kana").isCorrect).toBe(true);
  });

  it("computes accuracy and counts accurately", () => {
    const [a, i, u] = HIRAGANA_ITEMS;
    const stats = computeQuizStats([
      {
        item: a,
        submittedAnswer: "a",
        expectedAnswer: "a",
        isCorrect: true,
        isSkipped: false,
      },
      {
        item: i,
        submittedAnswer: "e",
        expectedAnswer: "i",
        isCorrect: false,
        isSkipped: false,
      },
      {
        item: u,
        submittedAnswer: "",
        expectedAnswer: "u",
        isCorrect: false,
        isSkipped: true,
      },
    ]);

    expect(stats).toEqual({
      answered: 3,
      correct: 1,
      incorrect: 1,
      skipped: 1,
      accuracy: 33,
    });
  });
});
