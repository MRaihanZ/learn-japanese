import { GROUP_LABEL_META, getKanaItemsForScript } from "../_data/kana";
import type { KanaGroup, KanaScript, QuizDirection } from "../_types/kana";
import type { GameType, ReadingConfig, WordLengthMode } from "../_types/reading";
import { resolveSelectedKanaIds } from "./quiz-setup";
import {
  RANDOM_MAX_CHARS_PER_WORD,
  RANDOM_MIN_CHARS_PER_WORD,
  clampCharsPerWord,
  clampWordCount,
} from "./reading-engine";

export const GAME_TYPE_OPTIONS: readonly { value: GameType; label: string }[] = [
  { value: "quiz", label: "Quiz Mode" },
  { value: "reading", label: "Reading Mode" },
];

export const WORD_LENGTH_MODE_OPTIONS: readonly {
  value: WordLengthMode;
  label: string;
}[] = [
  {
    value: "random",
    label: `Random (${RANDOM_MIN_CHARS_PER_WORD}–${RANDOM_MAX_CHARS_PER_WORD})`,
  },
  { value: "fixed", label: "Custom" },
];

export const WORD_COUNT_PRESETS: readonly number[] = [10, 20, 30, 50];

export interface BuildReadingConfigInput {
  script: KanaScript;
  selectedLabels: readonly string[];
  direction: QuizDirection;
  wordCount: number;
  wordLengthMode?: WordLengthMode;
  charsPerWord: number;
}

export function buildReadingConfigFromSelection({
  script,
  selectedLabels,
  direction,
  wordCount,
  wordLengthMode = "fixed",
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
    wordLengthMode,
    charsPerWord: clampCharsPerWord(charsPerWord),
  };
}

export interface BuildMixedReadingConfigInput {
  hiraganaLabels: readonly string[];
  katakanaLabels: readonly string[];
  direction: QuizDirection;
  wordCount: number;
  wordLengthMode?: WordLengthMode;
  charsPerWord: number;
}

export function buildMixedReadingConfigFromSelection({
  hiraganaLabels,
  katakanaLabels,
  direction,
  wordCount,
  wordLengthMode = "fixed",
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
    wordLengthMode,
    charsPerWord: clampCharsPerWord(charsPerWord),
  };
}
