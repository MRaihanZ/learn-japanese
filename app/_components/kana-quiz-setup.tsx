"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CATEGORY_FILTERS,
  DIRECTION_OPTIONS,
  INPUT_STYLE_OPTIONS,
  MODE_OPTIONS,
  buildQuizConfigFromSelection,
  countSelectedCharacters,
  getDefaultSelectedLabels,
  isCategorySelected,
  toggleCategoryLabels,
  toggleLabel,
} from "../_lib/quiz-setup";
import {
  DEFAULT_CHARS_PER_WORD,
  DEFAULT_WORD_COUNT,
  MAX_CHARS_PER_WORD,
  MAX_WORD_COUNT,
  MIN_CHARS_PER_WORD,
  MIN_WORD_COUNT,
  clampCharsPerWord,
  clampWordCount,
} from "../_lib/reading-engine";
import {
  GAME_TYPE_OPTIONS,
  WORD_COUNT_PRESETS,
  buildReadingConfigFromSelection,
} from "../_lib/reading-setup";
import { useQuizStore } from "../_store/quiz-store";
import { useReadingStore } from "../_store/reading-store";
import type {
  InputStyle,
  KanaScript,
  QuizDirection,
  QuizMode,
} from "../_types/kana";
import type { KanaGroupCardData } from "../_types/kana-group";
import type { GameType } from "../_types/reading";
import GroupFilterButton from "./group-filter-button";
import GroupSelectionCard from "./group-selection-card";

const STANDARD_CARD_CLASS =
  "w-full sm:w-[calc(50%-0.4375rem)] xl:w-[calc(33.333%-0.5834rem)]";

export interface KanaQuizSetupProps {
  script: KanaScript;
  groups: KanaGroupCardData[];
  startLabel: string;
  startHref: string;
  readingStartLabel?: string;
  readingHref?: string;
}

export default function KanaQuizSetup({
  script,
  groups,
  startLabel,
  startHref,
  readingStartLabel,
  readingHref,
}: KanaQuizSetupProps) {
  const router = useRouter();
  const startQuizSession = useQuizStore((state) => state.startSession);
  const startReadingSession = useReadingStore((state) => state.startSession);

  const [gameType, setGameType] = useState<GameType>("quiz");
  const [selectedLabels, setSelectedLabels] = useState<string[]>(() =>
    getDefaultSelectedLabels(groups),
  );
  const [mode, setMode] = useState<QuizMode>("classic");
  const [direction, setDirection] = useState<QuizDirection>("kana-to-romaji");
  const [inputStyle, setInputStyle] = useState<InputStyle>("multiple-choice");
  const [wordCountInput, setWordCountInput] = useState<string>(
    String(DEFAULT_WORD_COUNT),
  );
  const [charsPerWordInput, setCharsPerWordInput] = useState<string>(
    String(DEFAULT_CHARS_PER_WORD),
  );

  const scriptLabel = script === "hiragana" ? "Hiragana" : "Katakana";
  const resolvedReadingHref = readingHref ?? `/${script}/reading`;
  const resolvedReadingStartLabel =
    readingStartLabel ?? `Start ${scriptLabel} Reading →`;

  const allSelected =
    groups.length > 0 && selectedLabels.length === groups.length;
  const selectedCount = countSelectedCharacters(groups, selectedLabels);

  const parsedWordCount = clampWordCount(Number(wordCountInput));
  const parsedCharsPerWord = clampCharsPerWord(Number(charsPerWordInput));

  const modeSummaryLabel = mode === "classic" ? "Classic" : "Infinity";
  const inputSummaryLabel =
    inputStyle === "multiple-choice" ? "Multiple Choice" : "Typing Input";
  const directionSummaryLabel =
    direction === "kana-to-romaji" ? "Kana → Rōmaji" : "Rōmaji → Kana";
  const estimatedQuestions =
    mode === "infinity" ? "∞" : String(selectedCount);

  function handleWordCountBlur() {
    setWordCountInput(String(clampWordCount(Number(wordCountInput))));
  }

  function handleCharsPerWordBlur() {
    setCharsPerWordInput(String(clampCharsPerWord(Number(charsPerWordInput))));
  }

  function handleStart() {
    if (selectedCount === 0) {
      return;
    }

    if (gameType === "reading") {
      const readingConfig = buildReadingConfigFromSelection({
        script,
        selectedLabels,
        direction,
        wordCount: parsedWordCount,
        charsPerWord: parsedCharsPerWord,
      });

      if (startReadingSession(script, readingConfig)) {
        router.push(resolvedReadingHref);
      }
      return;
    }

    const quizConfig = buildQuizConfigFromSelection({
      script,
      selectedLabels,
      mode,
      direction,
      inputStyle,
    });

    if (startQuizSession(script, quizConfig)) {
      router.push(startHref);
    }
  }

  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Select Character Groups
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GroupFilterButton
            active={allSelected}
            onClick={() => setSelectedLabels(groups.map((g) => g.label))}
          >
            Select All
          </GroupFilterButton>
          <GroupFilterButton
            active={selectedLabels.length === 0}
            onClick={() => setSelectedLabels([])}
          >
            Deselect All
          </GroupFilterButton>
          {CATEGORY_FILTERS.map((filter) => (
            <GroupFilterButton
              key={filter.label}
              active={isCategorySelected(
                selectedLabels,
                groups,
                filter.categories,
              )}
              onClick={() =>
                setSelectedLabels((prev) =>
                  toggleCategoryLabels(prev, groups, filter.categories),
                )
              }
            >
              {filter.label}
            </GroupFilterButton>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3.5">
          {groups.map((group) => (
            <GroupSelectionCard
              key={group.label}
              {...group}
              selected={selectedLabels.includes(group.label)}
              className={STANDARD_CARD_CLASS}
              onToggle={() =>
                setSelectedLabels((prev) => toggleLabel(prev, group.label))
              }
            />
          ))}
        </div>
      </div>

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
                    onClick={() => setGameType(option.value)}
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
                  <p className="text-xs font-medium text-stone-700">
                    Quiz Mode
                  </p>
                  <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                    {MODE_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={mode === option.value}
                        onClick={() => setMode(option.value)}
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
                        onClick={() => setDirection(option.value)}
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
                        onClick={() => setInputStyle(option.value)}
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
                    onChange={(event) => setWordCountInput(event.target.value)}
                    onBlur={handleWordCountBlur}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm font-semibold tabular-nums text-stone-900 outline-none transition-colors focus:border-[#2b4c7e] focus:bg-white focus:ring-2 focus:ring-[#2b4c7e]/20"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {WORD_COUNT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        aria-pressed={parsedWordCount === preset}
                        onClick={() => setWordCountInput(String(preset))}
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
                      htmlFor="reading-chars-per-word"
                      className="text-xs font-medium text-stone-700"
                    >
                      Characters per Word
                    </label>
                    <span className="text-[11px] text-stone-400">
                      {MIN_CHARS_PER_WORD}–{MAX_CHARS_PER_WORD}
                    </span>
                  </div>
                  <input
                    id="reading-chars-per-word"
                    type="number"
                    min={MIN_CHARS_PER_WORD}
                    max={MAX_CHARS_PER_WORD}
                    value={charsPerWordInput}
                    onChange={(event) =>
                      setCharsPerWordInput(event.target.value)
                    }
                    onBlur={handleCharsPerWordBlur}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2 text-sm font-semibold tabular-nums text-stone-900 outline-none transition-colors focus:border-[#2b4c7e] focus:bg-white focus:ring-2 focus:ring-[#2b4c7e]/20"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-stone-700">
                    Direction
                  </p>
                  <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                    {DIRECTION_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={direction === option.value}
                        onClick={() => setDirection(option.value)}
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
              <dd className="font-semibold text-stone-900">
                {selectedCount} Characters
              </dd>
            </div>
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
                    {parsedWordCount} ({parsedCharsPerWord} chars/word)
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
            onClick={handleStart}
            className="mt-5 block w-full cursor-pointer rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {gameType === "quiz" ? startLabel : resolvedReadingStartLabel}
          </button>

          <Link
            href="/"
            className="mt-3 block text-center text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            ← Back to Script Selection
          </Link>
        </div>
      </aside>
    </div>
  );
}
