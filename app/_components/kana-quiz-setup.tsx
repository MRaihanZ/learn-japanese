"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getPracticeScriptLabel } from "../_lib/quiz-format";
import {
  CATEGORY_FILTERS,
  buildMixedQuizConfigFromSelection,
  buildQuizConfigFromSelection,
  countSelectedCharacters,
  countTotalCharacters,
  getDefaultSelectedLabels,
  isCategorySelected,
  toggleCategoryLabels,
  toggleLabel,
} from "../_lib/quiz-setup";
import {
  DEFAULT_CHARS_PER_WORD,
  DEFAULT_WORD_COUNT,
  clampCharsPerWord,
  clampWordCount,
  parseNumberInput,
} from "../_lib/reading-engine";
import {
  buildMixedReadingConfigFromSelection,
  buildReadingConfigFromSelection,
} from "../_lib/reading-setup";
import { useQuizStore } from "../_store/quiz-store";
import { useReadingStore } from "../_store/reading-store";
import type {
  InputStyle,
  KanaScript,
  PracticeScript,
  QuizDirection,
  QuizMode,
} from "../_types/kana";
import type { KanaGroupCardData } from "../_types/kana-group";
import type { GameType, WordLengthMode } from "../_types/reading";
import GroupFilterButton from "./group-filter-button";
import GroupSelectionCard from "./group-selection-card";
import SetupConfigSidebar from "./setup-config-sidebar";

const STANDARD_CARD_CLASS =
  "w-full sm:w-[calc(50%-0.4375rem)] xl:w-[calc(33.333%-0.5834rem)]";

export interface KanaQuizSetupProps {
  script: PracticeScript;
  groups?: KanaGroupCardData[];
  hiraganaGroups?: KanaGroupCardData[];
  katakanaGroups?: KanaGroupCardData[];
  startLabel: string;
  startHref: string;
  readingStartLabel?: string;
  readingHref?: string;
}

export default function KanaQuizSetup({
  script,
  groups = [],
  hiraganaGroups = [],
  katakanaGroups = [],
  startLabel,
  startHref,
  readingStartLabel,
  readingHref,
}: KanaQuizSetupProps) {
  const router = useRouter();
  const startQuizSession = useQuizStore((state) => state.startSession);
  const startReadingSession = useReadingStore((state) => state.startSession);

  const isMixed = script === "hirakata";
  const [activeTab, setActiveTab] = useState<KanaScript>("hiragana");
  const [gameType, setGameType] = useState<GameType>("quiz");

  const [singleLabels, setSingleLabels] = useState<string[]>(() =>
    getDefaultSelectedLabels(groups),
  );
  const [hiraganaLabels, setHiraganaLabels] = useState<string[]>(() =>
    getDefaultSelectedLabels(hiraganaGroups),
  );
  const [katakanaLabels, setKatakanaLabels] = useState<string[]>(() =>
    getDefaultSelectedLabels(katakanaGroups),
  );

  const [mode, setMode] = useState<QuizMode>("classic");
  const [direction, setDirection] = useState<QuizDirection>("kana-to-romaji");
  const [inputStyle, setInputStyle] = useState<InputStyle>("multiple-choice");
  const [wordCountInput, setWordCountInput] = useState<string>(
    String(DEFAULT_WORD_COUNT),
  );
  const [wordLengthMode, setWordLengthMode] =
    useState<WordLengthMode>("random");
  const [charsPerWordInput, setCharsPerWordInput] = useState<string>(
    String(DEFAULT_CHARS_PER_WORD),
  );

  const scriptLabel = getPracticeScriptLabel(script);
  const resolvedReadingHref = readingHref ?? `/${script}/reading`;
  const resolvedReadingStartLabel =
    readingStartLabel ?? `Start ${scriptLabel} Reading →`;

  const visibleGroups = isMixed
    ? activeTab === "hiragana"
      ? hiraganaGroups
      : katakanaGroups
    : groups;
  const visibleSelectedLabels = isMixed
    ? activeTab === "hiragana"
      ? hiraganaLabels
      : katakanaLabels
    : singleLabels;

  function setVisibleLabels(updater: (prev: string[]) => string[]) {
    if (!isMixed) {
      setSingleLabels(updater);
    } else if (activeTab === "hiragana") {
      setHiraganaLabels(updater);
    } else {
      setKatakanaLabels(updater);
    }
  }

  const allVisibleSelected =
    visibleGroups.length > 0 &&
    visibleSelectedLabels.length === visibleGroups.length;

  const hiraganaSelectedCount = isMixed
    ? countSelectedCharacters(hiraganaGroups, hiraganaLabels)
    : 0;
  const katakanaSelectedCount = isMixed
    ? countSelectedCharacters(katakanaGroups, katakanaLabels)
    : 0;
  const selectedCount = isMixed
    ? hiraganaSelectedCount + katakanaSelectedCount
    : countSelectedCharacters(groups, singleLabels);

  const selectionBreakdown = isMixed
    ? `${hiraganaSelectedCount} Hiragana · ${katakanaSelectedCount} Katakana`
    : undefined;

  const parsedWordCount = clampWordCount(parseNumberInput(wordCountInput));
  const parsedCharsPerWord = clampCharsPerWord(
    parseNumberInput(charsPerWordInput),
  );

  function handleWordCountBlur() {
    setWordCountInput(
      String(clampWordCount(parseNumberInput(wordCountInput))),
    );
  }

  function handleCharsPerWordBlur() {
    setCharsPerWordInput(
      String(clampCharsPerWord(parseNumberInput(charsPerWordInput))),
    );
  }

  function handleStart() {
    if (selectedCount === 0) {
      return;
    }

    if (gameType === "reading") {
      const readingConfig = isMixed
        ? buildMixedReadingConfigFromSelection({
            hiraganaLabels,
            katakanaLabels,
            direction,
            wordCount: parsedWordCount,
            wordLengthMode,
            charsPerWord: parsedCharsPerWord,
          })
        : buildReadingConfigFromSelection({
            script,
            selectedLabels: singleLabels,
            direction,
            wordCount: parsedWordCount,
            wordLengthMode,
            charsPerWord: parsedCharsPerWord,
          });

      if (startReadingSession(script, readingConfig)) {
        router.push(resolvedReadingHref);
      }
      return;
    }

    const quizConfig = isMixed
      ? buildMixedQuizConfigFromSelection({
          hiraganaLabels,
          katakanaLabels,
          mode,
          direction,
          inputStyle,
        })
      : buildQuizConfigFromSelection({
          script,
          selectedLabels: singleLabels,
          mode,
          direction,
          inputStyle,
        });

    if (startQuizSession(script, quizConfig)) {
      router.push(startHref);
    }
  }

  const hiraganaTotal = isMixed ? countTotalCharacters(hiraganaGroups) : 0;
  const katakanaTotal = isMixed ? countTotalCharacters(katakanaGroups) : 0;

  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Select Character Groups
          </h2>

          {isMixed && (
            <div
              role="tablist"
              aria-label="Script selection"
              className="flex rounded-full border border-stone-200 bg-stone-50 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "hiragana"}
                onClick={() => setActiveTab("hiragana")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === "hiragana"
                    ? "bg-[#2b4c7e] text-white shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Hiragana ({hiraganaSelectedCount}/{hiraganaTotal})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "katakana"}
                onClick={() => setActiveTab("katakana")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === "katakana"
                    ? "bg-[#2b4c7e] text-white shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Katakana ({katakanaSelectedCount}/{katakanaTotal})
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GroupFilterButton
            active={allVisibleSelected}
            onClick={() =>
              setVisibleLabels(() => visibleGroups.map((g) => g.label))
            }
          >
            Select All
          </GroupFilterButton>
          <GroupFilterButton
            active={visibleSelectedLabels.length === 0}
            onClick={() => setVisibleLabels(() => [])}
          >
            Deselect All
          </GroupFilterButton>
          {CATEGORY_FILTERS.map((filter) => (
            <GroupFilterButton
              key={filter.label}
              active={isCategorySelected(
                visibleSelectedLabels,
                visibleGroups,
                filter.categories,
              )}
              onClick={() =>
                setVisibleLabels((prev) =>
                  toggleCategoryLabels(prev, visibleGroups, filter.categories),
                )
              }
            >
              {filter.label}
            </GroupFilterButton>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3.5">
          {visibleGroups.map((group) => (
            <GroupSelectionCard
              key={`${isMixed ? activeTab : script}-${group.label}`}
              {...group}
              selected={visibleSelectedLabels.includes(group.label)}
              className={STANDARD_CARD_CLASS}
              onToggle={() =>
                setVisibleLabels((prev) => toggleLabel(prev, group.label))
              }
            />
          ))}
        </div>
      </div>

      <SetupConfigSidebar
        gameType={gameType}
        mode={mode}
        direction={direction}
        inputStyle={inputStyle}
        wordCountInput={wordCountInput}
        wordLengthMode={wordLengthMode}
        charsPerWordInput={charsPerWordInput}
        parsedWordCount={parsedWordCount}
        parsedCharsPerWord={parsedCharsPerWord}
        selectedCount={selectedCount}
        selectionBreakdown={selectionBreakdown}
        startLabel={startLabel}
        readingStartLabel={resolvedReadingStartLabel}
        onGameTypeChange={setGameType}
        onModeChange={setMode}
        onDirectionChange={setDirection}
        onInputStyleChange={setInputStyle}
        onWordCountChange={setWordCountInput}
        onWordCountBlur={handleWordCountBlur}
        onWordLengthModeChange={setWordLengthMode}
        onCharsPerWordChange={setCharsPerWordInput}
        onCharsPerWordBlur={handleCharsPerWordBlur}
        onStart={handleStart}
      />
    </div>
  );
}
