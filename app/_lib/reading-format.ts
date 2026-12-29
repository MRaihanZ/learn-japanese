import type { PracticeScript, QuizDirection } from "../_types/kana";
import type { WordLengthMode } from "../_types/reading";
import {
  RANDOM_MAX_CHARS_PER_WORD,
  RANDOM_MIN_CHARS_PER_WORD,
} from "./reading-engine";

const SCRIPT_LABELS: Record<PracticeScript, string> = {
  hiragana: "Hiragana",
  katakana: "Katakana",
  hirakata: "Hiragana & Katakana",
};

export function formatWordLengthLabel(
  wordLengthMode: WordLengthMode,
  charsPerWord: number,
): string {
  if (wordLengthMode === "random") {
    return `${RANDOM_MIN_CHARS_PER_WORD}–${RANDOM_MAX_CHARS_PER_WORD} chars/word`;
  }

  return `${charsPerWord} ${charsPerWord === 1 ? "char" : "chars"}/word`;
}

export function buildReadingTitle(
  script: PracticeScript,
  wordCount: number,
  charsPerWord: number,
  wordLengthMode: WordLengthMode = "fixed",
): string {
  const scriptLabel = SCRIPT_LABELS[script];
  const lengthLabel = formatWordLengthLabel(wordLengthMode, charsPerWord);
  return `${scriptLabel} Reading • ${wordCount} ${wordCount === 1 ? "word" : "words"} (${lengthLabel})`;
}

export function getReadingShortcutHint(direction: QuizDirection): string {
  return direction === "romaji-to-kana"
    ? "Type rōmaji (auto-converts to kana) • Press [Space] or [Enter] for next word"
    : "Type rōmaji for the highlighted word • Press [Space] or [Enter] for next word";
}
