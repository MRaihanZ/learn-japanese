export type KanaScript = "hiragana" | "katakana";
export type PracticeScript = KanaScript | "hirakata";

export type KanaGroup =
  | "gojuuon"
  | "dakuon"
  | "handakuon"
  | "sokuon"
  | "youon"
  | "extended"
  | "sutegana";

export interface KanaItem {
  id: string;
  script: KanaScript;
  kana: string;
  romaji: string;
  acceptedRomaji: string[];
  group: KanaGroup;
  row: string;
  isArchaic: boolean;
  displayNote?: string;
}

export type QuizMode = "classic" | "infinity";
export type QuizDirection = "kana-to-romaji" | "romaji-to-kana";
export type InputStyle = "multiple-choice" | "typing";

export interface QuizConfig {
  scripts: KanaScript[];
  selectedGroups: KanaGroup[];
  selectedRows: string[];
  customIds: string[];
  includeArchaic: boolean;
  archaicIds: string[];
  mode: QuizMode;
  direction: QuizDirection;
  inputStyle: InputStyle;
}

export type ChoiceKey = "A" | "B" | "C" | "D";

export interface QuizChoiceOption {
  key: ChoiceKey;
  label: string;
  itemId: string;
}

export interface QuizQuestion {
  item: KanaItem;
  choices: QuizChoiceOption[];
  correctChoiceKey?: ChoiceKey;
}

export interface QuizAnswerFeedback {
  isCorrect: boolean;
  isSkipped: boolean;
  submittedAnswer: string;
  expectedAnswer: string;
  selectedChoiceKey?: ChoiceKey;
  correctChoiceKey?: ChoiceKey;
}

export interface QuizAnswerRecord {
  item: KanaItem;
  submittedAnswer: string;
  expectedAnswer: string;
  isCorrect: boolean;
  isSkipped: boolean;
}

export type QuizPhase = "idle" | "playing" | "feedback" | "finished";

export interface QuizStats {
  answered: number;
  correct: number;
  incorrect: number;
  skipped: number;
  accuracy: number;
}
