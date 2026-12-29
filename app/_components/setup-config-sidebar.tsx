"use client";

import Link from "next/link";
import {
  DIRECTION_OPTIONS,
  INPUT_STYLE_OPTIONS,
  MODE_OPTIONS,
} from "../_lib/quiz-setup";
import {
  MAX_CHARS_PER_WORD,
  MAX_WORD_COUNT,
  MIN_CHARS_PER_WORD,
  MIN_WORD_COUNT,
  RANDOM_MAX_CHARS_PER_WORD,
  RANDOM_MIN_CHARS_PER_WORD,
} from "../_lib/reading-engine";
import { formatWordLengthLabel } from "../_lib/reading-format";
import {
  GAME_TYPE_OPTIONS,
  WORD_COUNT_PRESETS,
  WORD_LENGTH_MODE_OPTIONS,
} from "../_lib/reading-setup";
import type { InputStyle, QuizDirection, QuizMode } from "../_types/kana";
import type { GameType, WordLengthMode } from "../_types/reading";

export interface SetupConfigSidebarProps {
  gameType: GameType;
  mode: QuizMode;
  direction: QuizDirection;
  inputStyle: InputStyle;
  wordCountInput: string;
  wordLengthMode: WordLengthMode;
  charsPerWordInput: string;
  parsedWordCount: number;
  parsedCharsPerWord: number;
  selectedCount: number;
  selectionBreakdown?: string;
  startLabel: string;
  readingStartLabel: string;
  onGameTypeChange: (value: GameType) => void;
  onModeChange: (value: QuizMode) => void;
  onDirectionChange: (value: QuizDirection) => void;
  onInputStyleChange: (value: InputStyle) => void;
  onWordCountChange: (value: string) => void;
  onWordCountBlur: () => void;
  onWordLengthModeChange: (value: WordLengthMode) => void;
  onCharsPerWordChange: (value: string) => void;
  onCharsPerWordBlur: () => void;
  onStart: () => void;
}

export default function SetupConfigSidebar({
  gameType,
  mode,
  direction,
  inputStyle,
  wordCountInput,
  wordLengthMode,
  charsPerWordInput,
  parsedWordCount,
  parsedCharsPerWord,
  selectedCount,
  selectionBreakdown,
  startLabel,
  readingStartLabel,
  onGameTypeChange,
  onModeChange,
  onDirectionChange,
  onInputStyleChange,
  onWordCountChange,
  onWordCountBlur,
  onWordLengthModeChange,
  onCharsPerWordChange,
  onCharsPerWordBlur,
  onStart,
}: SetupConfigSidebarProps) {
  const modeSummaryLabel = mode === "classic" ? "Classic" : "Infinity";
  const inputSummaryLabel =
    inputStyle === "multiple-choice" ? "Multiple Choice" : "Typing Input";
  const directionSummaryLabel =
    direction === "kana-to-romaji" ? "Kana → Rōmaji" : "Rōmaji → Kana";
  const estimatedQuestions =
    mode === "infinity" ? "∞" : String(selectedCount);

  return (
    <aside className="flex flex-col gap-6 lg:col-span-1">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          {gameType === "quiz"
            ? "Quiz Configuration"
            : "Reading Configuration"}
        </h2>

        <div className="mt-5 flex flex-col gap-5">
          <div>
            <p className="text-xs font-medium text-stone-700">Game Type</p>
            <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
              {GAME_TYPE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={gameType === option.value}
                  onClick={() => onGameTypeChange(option.value)}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    gameType === option.value
                      ? "bg-[#2b4c7e] text-white shadow-2xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {gameType === "quiz" ? (
            <>
              <div>
                <p className="text-xs font-medium text-stone-700">Quiz Mode</p>
                <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {MODE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={mode === option.value}
                      onClick={() => onModeChange(option.value)}
                      className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        mode === option.value
                          ? "bg-[#2b4c7e] text-white shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-stone-700">
                  Quiz Direction
                </p>
                <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {DIRECTION_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={direction === option.value}
                      onClick={() => onDirectionChange(option.value)}
                      className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        direction === option.value
                          ? "bg-[#2b4c7e] text-white shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-stone-700">
                  Input Style
                </p>
                <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {INPUT_STYLE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={inputStyle === option.value}
                      onClick={() => onInputStyleChange(option.value)}
                      className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        inputStyle === option.value
                          ? "bg-[#2b4c7e] text-white shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="reading-word-count"
                    className="text-xs font-medium text-stone-700"
                  >
                    Total Words
                  </label>
                  <span className="text-[11px] text-stone-400">
                    {MIN_WORD_COUNT}–{MAX_WORD_COUNT}
                  </span>
                </div>
                <input
                  id="reading-word-count"
                  type="number"
                  min={MIN_WORD_COUNT}
                  max={MAX_WORD_COUNT}
                  value={wordCountInput}
                  onChange={(event) => onWordCountChange(event.target.value)}
                  onBlur={onWordCountBlur}
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm font-semibold tabular-nums text-stone-900 outline-none transition-colors focus:border-[#2b4c7e] focus:bg-white focus:ring-2 focus:ring-[#2b4c7e]/20"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {WORD_COUNT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={parsedWordCount === preset}
                      onClick={() => onWordCountChange(String(preset))}
                      className={`flex-1 cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                        parsedWordCount === preset
                          ? "border-[#2b4c7e] bg-[#2b4c7e] text-white"
                          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={
                      wordLengthMode === "fixed"
                        ? "reading-chars-per-word"
                        : undefined
                    }
                    className="text-xs font-medium text-stone-700"
                  >
                    Characters per Word
                  </label>
                  {wordLengthMode === "fixed" && (
                    <span className="text-[11px] text-stone-400">
                      {MIN_CHARS_PER_WORD}–{MAX_CHARS_PER_WORD}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {WORD_LENGTH_MODE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={wordLengthMode === option.value}
                      onClick={() => onWordLengthModeChange(option.value)}
                      className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        wordLengthMode === option.value
                          ? "bg-[#2b4c7e] text-white shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {wordLengthMode === "fixed" ? (
                  <input
                    id="reading-chars-per-word"
                    type="number"
                    min={MIN_CHARS_PER_WORD}
                    max={MAX_CHARS_PER_WORD}
                    value={charsPerWordInput}
                    onChange={(event) =>
                      onCharsPerWordChange(event.target.value)
                    }
                    onBlur={onCharsPerWordBlur}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm font-semibold tabular-nums text-stone-900 outline-none transition-colors focus:border-[#2b4c7e] focus:bg-white focus:ring-2 focus:ring-[#2b4c7e]/20"
                  />
                ) : (
                  <p className="mt-2 text-[11px] text-stone-500">
                    Each word varies randomly between {RANDOM_MIN_CHARS_PER_WORD}
                    –{RANDOM_MAX_CHARS_PER_WORD} characters.
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-stone-700">Direction</p>
                <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {DIRECTION_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={direction === option.value}
                      onClick={() => onDirectionChange(option.value)}
                      className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        direction === option.value
                          ? "bg-[#2b4c7e] text-white shadow-2xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Summary
        </h2>

        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-stone-500">Selected:</dt>
            <dd className="text-right font-semibold text-stone-900">
              {selectedCount} Characters
            </dd>
          </div>
          {selectionBreakdown && (
            <div className="flex items-center justify-between gap-2 text-xs">
              <dt className="text-stone-400">Breakdown:</dt>
              <dd className="font-medium text-stone-600">
                {selectionBreakdown}
              </dd>
            </div>
          )}
          {gameType === "quiz" ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Estimated Questions:</dt>
                <dd className="font-semibold text-stone-900">
                  {estimatedQuestions}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Mode:</dt>
                <dd className="font-semibold text-stone-900">
                  {modeSummaryLabel} ({inputSummaryLabel})
                </dd>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Total Words:</dt>
                <dd className="font-semibold text-stone-900">
                  {parsedWordCount} (
                  {formatWordLengthLabel(wordLengthMode, parsedCharsPerWord)})
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Mode:</dt>
                <dd className="font-semibold text-stone-900">
                  Reading ({directionSummaryLabel})
                </dd>
              </div>
            </>
          )}
        </dl>

        <button
          type="button"
          disabled={selectedCount === 0}
          onClick={onStart}
          className="mt-5 block w-full cursor-pointer rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {gameType === "quiz" ? startLabel : readingStartLabel}
        </button>

        <Link
          href="/"
          className="mt-3 block text-center text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
        >
          ← Back to Script Selection
        </Link>
      </div>
    </aside>
  );
}
