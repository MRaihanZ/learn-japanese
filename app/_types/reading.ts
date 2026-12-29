import type { KanaItem, KanaScript, QuizConfig } from "./kana";

export type GameType = "quiz" | "reading";
export type WordLengthMode = "random" | "fixed";

export interface ReadingConfig
  extends Pick<
    QuizConfig,
    | "scripts"
    | "selectedGroups"
    | "selectedRows"
    | "customIds"
    | "includeArchaic"
    | "archaicIds"
    | "direction"
  > {
  wordCount: number;
  wordLengthMode: WordLengthMode;
  charsPerWord: number;
}

export interface ReadingWord {
  id: string;
  items: KanaItem[];
  kana: string;
  romaji: string;
  prompt: string;
  expected: string;
  targetScript: KanaScript;
}

export interface ReadingWordResult {
  word: ReadingWord;
  submittedAnswer: string;
  isCorrect: boolean;
  isSkipped: boolean;
}

export type ReadingPhase = "idle" | "playing" | "finished";

export interface ReadingStats {
  completed: number;
  correct: number;
  incorrect: number;
  skipped: number;
  accuracy: number;
  wpm: number;
  cpm: number;
  correctKanaChars: number;
}
