import type { KanaItem, KanaScript, QuizDirection } from "../_types/kana";
import type {
  ReadingStats,
  ReadingWord,
  ReadingWordResult,
  WordLengthMode,
} from "../_types/reading";
import {
  type RandomFn,
  convertTypingInput,
  normalizeSubmittedAnswer,
} from "./quiz-engine";

export const DEFAULT_WORD_COUNT = 20;
export const MIN_WORD_COUNT = 1;
export const MAX_WORD_COUNT = 100;

export const DEFAULT_CHARS_PER_WORD = 4;
export const MIN_CHARS_PER_WORD = 1;
export const MAX_CHARS_PER_WORD = 12;

export const RANDOM_MIN_CHARS_PER_WORD = 2;
export const RANDOM_MAX_CHARS_PER_WORD = 5;

const AMBIGUOUS_AFTER_N_REGEX = /^[aiueoyn]/;

export function pickRandomWordLength(rng: RandomFn = Math.random): number {
  const span = RANDOM_MAX_CHARS_PER_WORD - RANDOM_MIN_CHARS_PER_WORD + 1;
  return RANDOM_MIN_CHARS_PER_WORD + Math.floor(rng() * span);
}

export function parseNumberInput(raw: string): number {
  const trimmed = raw.trim();
  return trimmed === "" ? Number.NaN : Number(trimmed);
}

export function clampWordCount(value: number): number {
  if (!Number.isFinite(value)) {
    return DEFAULT_WORD_COUNT;
  }
  return Math.min(
    MAX_WORD_COUNT,
    Math.max(MIN_WORD_COUNT, Math.round(value)),
  );
}

export function clampCharsPerWord(value: number): number {
  if (!Number.isFinite(value)) {
    return DEFAULT_CHARS_PER_WORD;
  }
  return Math.min(
    MAX_CHARS_PER_WORD,
    Math.max(MIN_CHARS_PER_WORD, Math.round(value)),
  );
}

function isSyllabicN(item: KanaItem): boolean {
  return item.kana === "ん" || item.kana === "ン";
}

function getUnambiguousRomajiToken(item: KanaItem): string {
  if (item.kana === "ぢ" || item.kana === "ヂ") {
    return "di";
  }
  if (item.kana === "づ" || item.kana === "ヅ") {
    return "du";
  }
  return item.romaji;
}

function buildRomajiPrompt(items: readonly KanaItem[]): string {
  let output = "";

  for (let i = 0; i < items.length; i += 1) {
    const current = items[i];
    const token = getUnambiguousRomajiToken(current);
    const prev = i > 0 ? items[i - 1] : undefined;

    if (prev && isSyllabicN(prev) && AMBIGUOUS_AFTER_N_REGEX.test(token)) {
      output += `'${token}`;
    } else {
      output += token;
    }
  }

  return output;
}

function pickRandomItem(
  candidates: readonly KanaItem[],
  rng: RandomFn,
): KanaItem {
  const index = Math.floor(rng() * candidates.length);
  return candidates[index];
}

export function generateReadingWord(
  pool: readonly KanaItem[],
  charsPerWord: number,
  direction: QuizDirection,
  wordIndex: number,
  rng: RandomFn = Math.random,
): ReadingWord {
  if (pool.length === 0) {
    throw new Error("Cannot generate reading words from an empty kana pool.");
  }

  let activePool = pool;

  // In romaji-to-kana with both scripts in pool, pick one script per word
  // so wanakana can unambiguously convert the whole word into Hiragana or Katakana.
  if (direction === "romaji-to-kana") {
    const hiraganaPool = pool.filter((item) => item.script === "hiragana");
    const katakanaPool = pool.filter((item) => item.script === "katakana");
    if (hiraganaPool.length > 0 && katakanaPool.length > 0) {
      activePool = rng() < 0.5 ? hiraganaPool : katakanaPool;
    }
  }

  const length = clampCharsPerWord(charsPerWord);
  const items: KanaItem[] = [];

  for (let pos = 0; pos < length; pos += 1) {
    const prev = pos > 0 ? items[pos - 1] : undefined;
    let candidates = activePool;

    // Avoid starting multi-character words with ん/ン when other characters exist
    if (pos === 0 && length > 1) {
      const nonN = candidates.filter((item) => !isSyllabicN(item));
      if (nonN.length > 0) {
        candidates = nonN;
      }
    }

    // After ん/ン, prefer characters that don't start with a/i/u/e/o/y/n
    if (prev && isSyllabicN(prev)) {
      const safeAfterN = candidates.filter(
        (item) =>
          !AMBIGUOUS_AFTER_N_REGEX.test(getUnambiguousRomajiToken(item)),
      );
      if (safeAfterN.length > 0) {
        candidates = safeAfterN;
      }
    }

    // Avoid immediate repeats when pool has enough variety
    if (prev && candidates.length >= 4) {
      const nonRepeat = candidates.filter((item) => item.id !== prev.id);
      if (nonRepeat.length > 0) {
        candidates = nonRepeat;
      }
    }

    items.push(pickRandomItem(candidates, rng));
  }

  const kana = items.map((item) => item.kana).join("");
  const romaji = buildRomajiPrompt(items);
  const prompt = direction === "kana-to-romaji" ? kana : romaji;
  const expected = direction === "kana-to-romaji" ? romaji : kana;

  return {
    id: `word-${wordIndex}`,
    items,
    kana,
    romaji,
    prompt,
    expected,
    targetScript: items[0].script,
  };
}

export function generateReadingWords(
  pool: readonly KanaItem[],
  wordCount: number,
  charsPerWord: number,
  direction: QuizDirection,
  rng: RandomFn = Math.random,
  wordLengthMode: WordLengthMode = "fixed",
): ReadingWord[] {
  const safeCount = clampWordCount(wordCount);
  const words: ReadingWord[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    const length =
      wordLengthMode === "random"
        ? pickRandomWordLength(rng)
        : clampCharsPerWord(charsPerWord);
    words.push(generateReadingWord(pool, length, direction, i, rng));
  }

  return words;
}

function getAcceptedRomajiTokens(item: KanaItem, next?: KanaItem): string[] {
  if (!isSyllabicN(item)) {
    return item.acceptedRomaji;
  }

  // Before vowels/y/n, require nn or n' so ん+あ isn't confused with な
  if (next && AMBIGUOUS_AFTER_N_REGEX.test(getUnambiguousRomajiToken(next))) {
    return ["nn", "n'"];
  }

  return item.acceptedRomaji;
}

export function matchesRomajiWord(
  items: readonly KanaItem[],
  normalizedInput: string,
): boolean {
  const memo = new Map<string, boolean>();

  function dfs(itemIndex: number, offset: number): boolean {
    if (itemIndex === items.length) {
      return offset === normalizedInput.length;
    }

    const key = `${itemIndex}:${offset}`;
    const cached = memo.get(key);
    if (cached !== undefined) {
      return cached;
    }

    const tokens = getAcceptedRomajiTokens(items[itemIndex], items[itemIndex + 1]);
    for (const token of tokens) {
      if (normalizedInput.startsWith(token, offset)) {
        if (dfs(itemIndex + 1, offset + token.length)) {
          memo.set(key, true);
          return true;
        }
      }
    }

    memo.set(key, false);
    return false;
  }

  return dfs(0, 0);
}

export function isRomajiPrefixValid(
  items: readonly KanaItem[],
  normalizedInput: string,
): boolean {
  if (!normalizedInput) {
    return true;
  }

  const memo = new Map<string, boolean>();

  function dfs(itemIndex: number, offset: number): boolean {
    if (offset >= normalizedInput.length) {
      return true;
    }
    if (itemIndex === items.length) {
      return false;
    }

    const key = `${itemIndex}:${offset}`;
    const cached = memo.get(key);
    if (cached !== undefined) {
      return cached;
    }

    const remaining = normalizedInput.slice(offset);
    const tokens = getAcceptedRomajiTokens(items[itemIndex], items[itemIndex + 1]);

    for (const token of tokens) {
      if (token.startsWith(remaining)) {
        memo.set(key, true);
        return true;
      }
      if (remaining.startsWith(token)) {
        if (dfs(itemIndex + 1, offset + token.length)) {
          memo.set(key, true);
          return true;
        }
      }
    }

    memo.set(key, false);
    return false;
  }

  return dfs(0, 0);
}

export function isReadingInputPrefixValid(
  word: ReadingWord,
  rawInput: string,
  script: KanaScript,
  direction: QuizDirection,
): boolean {
  const trimmed = rawInput.trim().toLowerCase();
  if (!trimmed) {
    return true;
  }

  if (direction === "kana-to-romaji") {
    return isRomajiPrefixValid(word.items, trimmed);
  }

  // In romaji-to-kana, input may have converted kana prefix + trailing incomplete ASCII romaji
  const converted = convertTypingInput(trimmed, script, "romaji-to-kana");
  const kanaPrefixMatch = converted.match(/^[^\x00-\x7F]+/);
  const kanaPrefix = kanaPrefixMatch ? kanaPrefixMatch[0] : "";
  const trailingRomaji = converted.slice(kanaPrefix.length);

  if (kanaPrefix && !word.kana.startsWith(kanaPrefix)) {
    return false;
  }

  if (!trailingRomaji) {
    return true;
  }

  // Find which kana items remain after the matched kana prefix
  let consumedLength = 0;
  let nextItemIndex = 0;
  while (
    nextItemIndex < word.items.length &&
    consumedLength < kanaPrefix.length
  ) {
    consumedLength += word.items[nextItemIndex].kana.length;
    nextItemIndex += 1;
  }

  if (consumedLength !== kanaPrefix.length) {
    return false;
  }

  return isRomajiPrefixValid(word.items.slice(nextItemIndex), trailingRomaji);
}

export function gradeReadingWord(
  word: ReadingWord,
  rawInput: string,
  script: KanaScript,
  direction: QuizDirection,
): { isCorrect: boolean; normalizedAnswer: string } {
  const normalizedAnswer = normalizeSubmittedAnswer(
    rawInput,
    script,
    direction,
  );

  if (!normalizedAnswer) {
    return { isCorrect: false, normalizedAnswer: "" };
  }

  const isCorrect =
    direction === "kana-to-romaji"
      ? matchesRomajiWord(word.items, normalizedAnswer)
      : normalizedAnswer === word.kana;

  return { isCorrect, normalizedAnswer };
}

export function computeReadingStats(
  results: readonly ReadingWordResult[],
  elapsedMs: number,
): ReadingStats {
  const completed = results.length;
  let correct = 0;
  let skipped = 0;
  let correctKanaChars = 0;

  for (const result of results) {
    if (result.isCorrect) {
      correct += 1;
      correctKanaChars += result.word.items.length;
    } else if (result.isSkipped) {
      skipped += 1;
    }
  }

  const incorrect = completed - correct - skipped;
  const accuracy = completed > 0 ? Math.round((correct / completed) * 100) : 0;

  const effectiveMinutes = elapsedMs > 0 ? Math.max(elapsedMs, 1000) / 60000 : 0;
  const wpm = effectiveMinutes > 0 ? Math.round(correct / effectiveMinutes) : 0;
  const cpm =
    effectiveMinutes > 0 ? Math.round(correctKanaChars / effectiveMinutes) : 0;

  return {
    completed,
    correct,
    incorrect,
    skipped,
    accuracy,
    wpm,
    cpm,
    correctKanaChars,
  };
}
