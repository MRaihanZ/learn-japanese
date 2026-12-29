import type { KanaScript, QuizDirection } from "../_types/kana";

const SCRIPT_LABELS: Record<KanaScript, string> = {
  hiragana: "Hiragana",
  katakana: "Katakana",
};

export function buildReadingTitle(
  script: KanaScript,
  wordCount: number,
  charsPerWord: number,
): string {
  const scriptLabel = SCRIPT_LABELS[script];
  return `${scriptLabel} Reading • ${wordCount} ${wordCount === 1 ? "word" : "words"} (${charsPerWord} ${charsPerWord === 1 ? "char" : "chars"}/word)`;
}

export function getReadingShortcutHint(direction: QuizDirection): string {
  return direction === "romaji-to-kana"
    ? "Type rōmaji (auto-converts to kana) • Press [Space] or [Enter] for next word"
    : "Type rōmaji for the highlighted word • Press [Space] or [Enter] for next word";
}
