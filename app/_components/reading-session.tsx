"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { useReadingTimer } from "../_hooks/use-reading-timer";
import { formatElapsedTime } from "../_lib/quiz-format";
import {
  computeReadingStats,
  isReadingInputPrefixValid,
} from "../_lib/reading-engine";
import {
  buildReadingTitle,
  formatWordLengthLabel,
  getReadingShortcutHint,
} from "../_lib/reading-format";
import { useReadingStore } from "../_store/reading-store";
import type { PracticeScript } from "../_types/kana";
import Navbar from "./navbar";
import QuizProgressBar from "./quiz-progress-bar";
import ReadingSummary from "./reading-summary";
import ReadingTypingInput from "./reading-typing-input";
import ReadingWordStream from "./reading-word-stream";
import SessionPausedCard from "./session-paused-card";

export interface ReadingSessionProps {
  script: PracticeScript;
}

export default function ReadingSession({ script }: ReadingSessionProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const activeScript = useReadingStore((state) => state.activeScript);
  const config = useReadingStore((state) => state.config);
  const words = useReadingStore((state) => state.words);
  const currentIndex = useReadingStore((state) => state.currentIndex);
  const inputValue = useReadingStore((state) => state.inputValue);
  const results = useReadingStore((state) => state.results);
  const phase = useReadingStore((state) => state.phase);
  const streak = useReadingStore((state) => state.streak);
  const bestStreak = useReadingStore((state) => state.bestStreak);
  const startedAtMs = useReadingStore((state) => state.startedAtMs);
  const elapsedMs = useReadingStore((state) => state.elapsedMs);
  const isPaused = useReadingStore((state) => state.isPaused);

  const setInputValue = useReadingStore((state) => state.setInputValue);
  const submitCurrentWord = useReadingStore((state) => state.submitCurrentWord);
  const skipCurrentWord = useReadingStore((state) => state.skipCurrentWord);
  const togglePause = useReadingStore((state) => state.togglePause);
  const finishSession = useReadingStore((state) => state.finishSession);
  const tickElapsed = useReadingStore((state) => state.tickElapsed);
  const restartSession = useReadingStore((state) => state.restartSession);
  const resetSession = useReadingStore((state) => state.resetSession);

  const hasValidSession =
    phase !== "idle" && activeScript === script && config !== null;

  useEffect(() => {
    if (!hasValidSession) {
      router.replace(`/${script}`);
    }
  }, [hasValidSession, router, script]);

  useReadingTimer(
    hasValidSession && !isPaused && phase === "playing" && startedAtMs !== null,
    tickElapsed,
  );

  const stats = useMemo(
    () => computeReadingStats(results, elapsedMs),
    [results, elapsedMs],
  );

  if (!hasValidSession || !config) {
    return null;
  }

  const elapsedTime = formatElapsedTime(Math.floor(elapsedMs / 1000));
  const wordLengthLabel = formatWordLengthLabel(
    config.wordLengthMode,
    config.charsPerWord,
  );
  const title = buildReadingTitle(
    script,
    words.length,
    config.charsPerWord,
    config.wordLengthMode,
  );

  function handleExit() {
    resetSession();
    router.push(`/${script}`);
  }

  function handleRestart() {
    restartSession();
    inputRef.current?.focus();
  }

  function handleSkipWord() {
    skipCurrentWord();
    inputRef.current?.focus();
  }

  if (phase === "finished") {
    return (
      <div className="flex flex-1 flex-col">
        <Navbar
          quiz={{
            title,
            correct: stats.correct,
            answered: stats.completed,
            elapsedTime,
            exitLabel: "Exit Reading",
            onExit: handleExit,
            onBrandClick: resetSession,
          }}
        />
        <ReadingSummary
          script={script}
          wordLengthLabel={wordLengthLabel}
          stats={stats}
          bestStreak={bestStreak}
          elapsedTime={elapsedTime}
          results={results}
          onRestart={handleRestart}
          onBackToSetup={handleExit}
        />
      </div>
    );
  }

  const activeWord = words[currentIndex];
  if (!activeWord) {
    return null;
  }

  const isMixedRomajiToKana =
    script === "hirakata" && config.direction === "romaji-to-kana";
  const isPrefixValid = isReadingInputPrefixValid(
    activeWord,
    inputValue,
    activeWord.targetScript,
    config.direction,
  );
  const shortcutHint = getReadingShortcutHint(config.direction);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar
        quiz={{
          title,
          correct: stats.correct,
          answered: stats.completed,
          elapsedTime,
          isPaused,
          onTogglePause: togglePause,
          exitLabel: "Exit Reading",
          onExit: handleExit,
          onBrandClick: resetSession,
        }}
      />
      <QuizProgressBar
        currentQuestion={Math.min(currentIndex + 1, words.length)}
        totalQuestions={words.length}
        completedCount={stats.completed}
        unitLabel="Word"
      />

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10">
        {isPaused ? (
          <SessionPausedCard
            elapsedTime={elapsedTime}
            onResume={togglePause}
            onFinish={finishSession}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-stone-600 sm:text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  {config.direction === "kana-to-romaji"
                    ? "Kana → Rōmaji"
                    : "Rōmaji → Kana"}{" "}
                  • {wordLengthLabel}
                </span>
                {isMixedRomajiToKana && (
                  <span className="inline-flex items-center rounded-full bg-[#2b4c7e]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2b4c7e]">
                    Target:{" "}
                    {activeWord.targetScript === "hiragana"
                      ? "Hiragana (あ)"
                      : "Katakana (ア)"}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <span>
                  WPM:{" "}
                  <strong className="font-semibold text-[#2b4c7e]">
                    {stats.wpm}
                  </strong>
                </span>
                <span>
                  CPM:{" "}
                  <strong className="font-semibold text-stone-900">
                    {stats.cpm}
                  </strong>
                </span>
              </div>
            </div>

            <div className="mt-4">
              <ReadingWordStream
                words={words}
                results={results}
                currentIndex={currentIndex}
                direction={config.direction}
                isInputPrefixValid={isPrefixValid}
                showScriptBadge={isMixedRomajiToKana}
                onFocusInput={() => inputRef.current?.focus()}
              />
            </div>

            <div className="mt-5">
              <ReadingTypingInput
                inputRef={inputRef}
                value={inputValue}
                script={activeWord.targetScript}
                direction={config.direction}
                isPrefixValid={isPrefixValid}
                activePrompt={activeWord.prompt}
                onChange={setInputValue}
                onSubmit={submitCurrentWord}
              />
            </div>
          </>
        )}
      </section>

      <div className="w-full border-t border-stone-200/80 bg-[#fcfbf9] px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
          <p className="text-center text-xs text-stone-500 sm:text-left">
            {shortcutHint}
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-stone-700 sm:border-l sm:border-stone-200 sm:pl-4 sm:text-sm">
            <span>Streak: {streak}</span>
            <span aria-hidden="true">🔥</span>
          </div>

          <div className="flex w-full items-center justify-center gap-2.5 sm:w-auto sm:justify-end">
            <button
              type="button"
              disabled={isPaused}
              onClick={handleSkipWord}
              className="flex-1 cursor-pointer rounded-lg border border-stone-200 bg-white px-4 py-2 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:text-sm"
            >
              Skip Word
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 cursor-pointer rounded-lg border border-stone-200 bg-white px-4 py-2 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 sm:flex-none sm:text-sm"
            >
              New Set
            </button>
            <button
              type="button"
              onClick={finishSession}
              className="flex-1 cursor-pointer rounded-lg border border-stone-200 bg-stone-100 px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-200/80 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 sm:flex-none sm:text-sm"
            >
              Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
