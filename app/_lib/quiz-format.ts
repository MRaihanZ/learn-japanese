import type {
  InputStyle,
  KanaGroup,
  KanaItem,
  KanaScript,
  PracticeScript,
  QuizDirection,
  QuizMode,
} from "../_types/kana";

const SCRIPT_LABELS: Record<PracticeScript, string> = {
  hiragana: "Hiragana",
  katakana: "Katakana",
  hirakata: "Hiragana & Katakana",
};

const KANA_SCRIPT_LABELS: Record<KanaScript, string> = {
  hiragana: "Hiragana",
  katakana: "Katakana",
};

const GROUP_DISPLAY_NAMES: Record<KanaGroup, string> = {
  gojuuon: "Gojūon",
  dakuon: "Dakuon",
  handakuon: "Handakuon",
  sokuon: "Sokuon",
  youon: "Yōon",
  extended: "Extended",
  sutegana: "Sutegana",
};

export function getPracticeScriptLabel(script: PracticeScript): string {
  return SCRIPT_LABELS[script];
}

export function formatElapsedTime(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }

  return `${mm}:${ss}`;
}

export function buildQuizTitle(
  script: PracticeScript,
  mode: QuizMode,
  poolSize: number,
): string {
  const scriptLabel = SCRIPT_LABELS[script];
  if (mode === "infinity") {
    return `${scriptLabel} Quiz • Infinity Mode (${poolSize} chars)`;
  }

  return `${scriptLabel} Quiz • Classic Mode (${poolSize} ${poolSize === 1 ? "character" : "characters"})`;
}

export function getQuestionPrompt(
  itemScript: KanaScript,
  direction: QuizDirection,
  inputStyle: InputStyle,
): string {
  const scriptLabel = KANA_SCRIPT_LABELS[itemScript];

  if (direction === "kana-to-romaji") {
    return inputStyle === "typing"
      ? `Type the rōmaji for this ${scriptLabel.toLowerCase()} character`
      : "What is the rōmaji for this kana?";
  }

  return inputStyle === "typing"
    ? `Type the ${scriptLabel} for this rōmaji`
    : `Which ${scriptLabel} matches this rōmaji?`;
}

export function getQuestionCardNote(
  item: KanaItem,
  practiceScript: PracticeScript,
  direction: QuizDirection,
): string | undefined {
  if (direction !== "romaji-to-kana") {
    return undefined;
  }

  if (practiceScript === "hirakata") {
    const scriptLabel = KANA_SCRIPT_LABELS[item.script];
    return item.displayNote
      ? `${scriptLabel} • ${item.displayNote}`
      : scriptLabel;
  }

  return item.displayNote;
}

export function getGroupSubtitle(
  item: KanaItem,
  direction: QuizDirection,
  inputStyle: InputStyle,
  allScriptItems: readonly KanaItem[],
): string {
  const inputLabel =
    inputStyle === "multiple-choice" ? "Multiple Choice" : "Typing Input";

  if (item.isArchaic) {
    const archaicChars = allScriptItems
      .filter((candidate) => candidate.isArchaic)
      .map((candidate) => candidate.kana)
      .join("・");

    return direction === "kana-to-romaji"
      ? `Group: Archaic (${archaicChars}) • ${inputLabel}`
      : `Group: Archaic • ${inputLabel}`;
  }

  const rowTitle = `${item.row.toUpperCase()}-row`;
  const groupName = GROUP_DISPLAY_NAMES[item.group];

  if (direction === "romaji-to-kana") {
    return `Group: ${rowTitle} (${groupName}) • ${inputLabel}`;
  }

  const rowChars = allScriptItems
    .filter(
      (candidate) =>
        !candidate.isArchaic &&
        candidate.group === item.group &&
        candidate.row === item.row,
    )
    .map((candidate) => candidate.kana)
    .join("・");

  return `Group: ${rowTitle} (${rowChars}) • ${inputLabel}`;
}

export function getShortcutHint(
  inputStyle: InputStyle,
  direction: QuizDirection,
): string {
  if (inputStyle === "multiple-choice") {
    return "Keyboard shortcuts: Press [1–4] or [A–D] • [Enter] to submit";
  }

  return direction === "romaji-to-kana"
    ? "Type rōmaji (auto-converts to kana) • Press [Enter] to submit"
    : "Type rōmaji • Press [Enter] to submit";
}
