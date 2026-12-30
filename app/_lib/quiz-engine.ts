import { toHiragana, toKatakana } from "wanakana";
import type {
  ChoiceKey,
  KanaItem,
  KanaScript,
  QuizAnswerRecord,
  QuizChoiceOption,
  QuizConfig,
  QuizDirection,
  QuizQuestion,
  QuizStats,
} from "../_types/kana";

export type RandomFn = () => number;

const CHOICE_KEYS: readonly ChoiceKey[] = ["A", "B", "C", "D"];

const HIRAGANA_KANA_MAP = { dzu: "づ" };
const KATAKANA_KANA_MAP = { dzu: "ヅ" };

export type KanaPoolFilterConfig = Pick<
  QuizConfig,
  | "scripts"
  | "selectedGroups"
  | "selectedRows"
  | "customIds"
  | "includeArchaic"
  | "archaicIds"
>;

export function filterKanaPool(
  items: readonly KanaItem[],
  config: KanaPoolFilterConfig,
): KanaItem[] {
  const scriptSet = new Set(config.scripts);
  const groupSet = new Set(config.selectedGroups);
  const rowSet = new Set(config.selectedRows);
  const customIdSet = new Set(config.customIds);
  const archaicIdSet = new Set(config.archaicIds);

  return items.filter((item) => {
    if (!scriptSet.has(item.script)) {
      return false;
    }

    if (customIdSet.has(item.id)) {
      return true;
    }

    if (item.isArchaic) {
      if (!config.includeArchaic) {
        return false;
      }
      return archaicIdSet.size === 0 || archaicIdSet.has(item.id);
    }

    if (!groupSet.has(item.group)) {
      return false;
    }

    return rowSet.size === 0 || rowSet.has(item.row);
  });
}

export function fisherYatesShuffle<T>(
  items: readonly T[],
  rng: RandomFn = Math.random,
): T[] {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }

  return copy;
}

export function getExpectedDisplayAnswer(
  item: KanaItem,
  direction: QuizDirection,
): string {
  return direction === "kana-to-romaji" ? item.romaji : item.kana;
}

export function generateDistractors(
  target: KanaItem,
  activePool: readonly KanaItem[],
  fallbackPool: readonly KanaItem[],
  direction: QuizDirection,
  count = 3,
  rng: RandomFn = Math.random,
): KanaItem[] {
  const usedLabels = new Set<string>([
    getExpectedDisplayAnswer(target, direction),
  ]);
  const usedIds = new Set<string>([target.id]);
  const distractors: KanaItem[] = [];

  const addFromCandidates = (candidates: readonly KanaItem[]) => {
    for (const candidate of fisherYatesShuffle(candidates, rng)) {
      if (distractors.length >= count) {
        return;
      }
      if (candidate.script !== target.script || usedIds.has(candidate.id)) {
        continue;
      }

      const label = getExpectedDisplayAnswer(candidate, direction);
      if (usedLabels.has(label)) {
        continue;
      }

      usedIds.add(candidate.id);
      usedLabels.add(label);
      distractors.push(candidate);
    }
  };

  // Prefer distractors from the active quiz pool first
  addFromCandidates(activePool);

  // If active pool is smaller than 4 distinct options (e.g. Archaic or Y-row only),
  // fall back to same-group items in the full script pool, then any item in that script
  if (distractors.length < count) {
    const sameGroupFallback = fallbackPool.filter(
      (item) => item.script === target.script && item.group === target.group,
    );
    addFromCandidates(sameGroupFallback);
  }

  if (distractors.length < count) {
    addFromCandidates(fallbackPool);
  }

  return distractors;
}

export function buildQuestion(
  target: KanaItem,
  activePool: readonly KanaItem[],
  fallbackPool: readonly KanaItem[],
  config: Pick<QuizConfig, "direction" | "inputStyle">,
  rng: RandomFn = Math.random,
): QuizQuestion {
  if (config.inputStyle === "typing") {
    return {
      item: target,
      choices: [],
    };
  }

  const distractors = generateDistractors(
    target,
    activePool,
    fallbackPool,
    config.direction,
    CHOICE_KEYS.length - 1,
    rng,
  );

  const shuffledItems = fisherYatesShuffle([target, ...distractors], rng);
  const choices: QuizChoiceOption[] = shuffledItems.map((item, index) => ({
    key: CHOICE_KEYS[index],
    label: getExpectedDisplayAnswer(item, config.direction),
    itemId: item.id,
  }));

  const correctChoice = choices.find((choice) => choice.itemId === target.id);

  return {
    item: target,
    choices,
    correctChoiceKey: correctChoice?.key,
  };
}

export function buildClassicQueue(
  pool: readonly KanaItem[],
  rng: RandomFn = Math.random,
): KanaItem[] {
  return fisherYatesShuffle(pool, rng);
}

export function pickNextInfinityItem(
  pool: readonly KanaItem[],
  previousItemId?: string,
  rng: RandomFn = Math.random,
): KanaItem {
  if (pool.length === 0) {
    throw new Error("Cannot pick a question from an empty kana pool.");
  }

  if (pool.length === 1) {
    return pool[0];
  }

  const candidates = previousItemId
    ? pool.filter((item) => item.id !== previousItemId)
    : pool;
  const source = candidates.length > 0 ? candidates : pool;
  const index = Math.floor(rng() * source.length);
  return source[index];
}

export function convertTypingInput(
  rawValue: string,
  script: KanaScript,
  direction: QuizDirection,
): string {
  if (direction === "kana-to-romaji") {
    return rawValue;
  }

  return script === "hiragana"
    ? toHiragana(rawValue, {
        IMEMode: true,
        useObsoleteKana: true,
        customKanaMapping: HIRAGANA_KANA_MAP,
      })
    : toKatakana(rawValue, {
        IMEMode: true,
        useObsoleteKana: true,
        customKanaMapping: KATAKANA_KANA_MAP,
      });
}

export function normalizeSubmittedAnswer(
  rawValue: string,
  script: KanaScript,
  direction: QuizDirection,
): string {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "";
  }

  if (direction === "kana-to-romaji") {
    return trimmed.toLowerCase();
  }

  // Convert with IMEMode first so "nn" -> "ん" and "nna" -> "んあ" instead of "んん" / "んな",
  // then finalize a trailing single "n" into "ん" / "ン".
  const converted =
    script === "hiragana"
      ? toHiragana(trimmed, {
          IMEMode: true,
          useObsoleteKana: true,
          customKanaMapping: HIRAGANA_KANA_MAP,
        })
      : toKatakana(trimmed, {
          IMEMode: true,
          useObsoleteKana: true,
          customKanaMapping: KATAKANA_KANA_MAP,
        });

  if (/n$/i.test(converted)) {
    const trailingN = script === "hiragana" ? "ん" : "ン";
    return converted.slice(0, -1) + trailingN;
  }

  return converted;
}

export function gradeAnswer(
  target: KanaItem,
  submittedRaw: string,
  direction: QuizDirection,
): { isCorrect: boolean; normalizedAnswer: string; expectedAnswer: string } {
  const expectedAnswer = getExpectedDisplayAnswer(target, direction);
  const normalizedAnswer = normalizeSubmittedAnswer(
    submittedRaw,
    target.script,
    direction,
  );

  if (!normalizedAnswer) {
    return {
      isCorrect: false,
      normalizedAnswer: "",
      expectedAnswer,
    };
  }

  const isCorrect =
    direction === "kana-to-romaji"
      ? target.acceptedRomaji.includes(normalizedAnswer)
      : normalizedAnswer === target.kana;

  return {
    isCorrect,
    normalizedAnswer,
    expectedAnswer,
  };
}

export function computeQuizStats(
  history: readonly QuizAnswerRecord[],
): QuizStats {
  const answered = history.length;
  let correct = 0;
  let skipped = 0;

  for (const record of history) {
    if (record.isCorrect) {
      correct += 1;
    } else if (record.isSkipped) {
      skipped += 1;
    }
  }

  const incorrect = answered - correct - skipped;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return {
    answered,
    correct,
    incorrect,
    skipped,
    accuracy,
  };
}
