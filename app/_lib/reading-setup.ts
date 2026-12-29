import { GROUP_LABEL_META, getKanaItemsForScript } from "../_data/kana";
import type { KanaGroup, KanaScript, QuizDirection } from "../_types/kana";
import type { GameType, ReadingConfig } from "../_types/reading";
import { resolveSelectedKanaIds } from "./quiz-setup";
import { clampCharsPerWord, clampWordCount } from "./reading-engine";

export const GAME_TYPE_OPTIONS: readonly { value: GameType; label: string }[] = [
  { value: "quiz", label: "Quiz Mode" },
  { value: "reading", label: "Reading Mode" },
];

export const WORD_COUNT_PRESETS: readonly number[] = [10, 20, 30, 50];

export interface BuildReadingConfigInput {
  script: KanaScript;
  selectedLabels: readonly string[];
  direction: QuizDirection;
  wordCount: number;
  charsPerWord: number;
}

export function buildReadingConfigFromSelection({
  script,
  selectedLabels,
  direction,
  wordCount,
  charsPerWord,
}: BuildReadingConfigInput): ReadingConfig {
  const selectedGroups = new Set<KanaGroup>();
  const selectedRows = new Set<string>();
  let includeArchaic = false;

  for (const label of selectedLabels) {
    const meta = GROUP_LABEL_META[label];
    if (!meta) {
      continue;
    }

    if (meta.isArchaic) {
      includeArchaic = true;
    } else {
      selectedGroups.add(meta.group);
      selectedRows.add(meta.row);
    }
  }

  const archaicIds = includeArchaic
    ? getKanaItemsForScript(script)
        .filter((item) => item.isArchaic)
        .map((item) => item.id)
    : [];

  return {
    scripts: [script],
    selectedGroups: Array.from(selectedGroups),
    selectedRows: Array.from(selectedRows),
    customIds: [],
    includeArchaic,
    archaicIds,
    direction,
    wordCount: clampWordCount(wordCount),
    charsPerWord: clampCharsPerWord(charsPerWord),
  };
}

export interface BuildMixedReadingConfigInput {
  hiraganaLabels: readonly string[];
  katakanaLabels: readonly string[];
  direction: QuizDirection;
  wordCount: number;
  charsPerWord: number;
}

export function buildMixedReadingConfigFromSelection({
  hiraganaLabels,
  katakanaLabels,
  direction,
  wordCount,
  charsPerWord,
}: BuildMixedReadingConfigInput): ReadingConfig {
  const hiraganaIds = resolveSelectedKanaIds("hiragana", hiraganaLabels);
  const katakanaIds = resolveSelectedKanaIds("katakana", katakanaLabels);
  const scripts: KanaScript[] = [];

  if (hiraganaIds.length > 0) {
    scripts.push("hiragana");
  }
  if (katakanaIds.length > 0) {
    scripts.push("katakana");
  }

  return {
    scripts,
    selectedGroups: [],
    selectedRows: [],
    customIds: [...hiraganaIds, ...katakanaIds],
    includeArchaic: false,
    archaicIds: [],
    direction,
    wordCount: clampWordCount(wordCount),
    charsPerWord: clampCharsPerWord(charsPerWord),
  };
}
