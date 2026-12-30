"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { getKanaItemsForScript } from "../_data/kana";
import { useQuizAutoAdvance } from "../_hooks/use-quiz-auto-advance";
import { useQuizShortcuts } from "../_hooks/use-quiz-shortcuts";
import { useQuizTimer } from "../_hooks/use-quiz-timer";
import { computeQuizStats } from "../_lib/quiz-engine";
import {
  buildQuizTitle,
  formatElapsedTime,
  getGroupSubtitle,
  getQuestionCardNote,
  getQuestionPrompt,
  getShortcutHint,
} from "../_lib/quiz-format";
import { useQuizStore } from "../_store/quiz-store";
import type { PracticeScript } from "../_types/kana";
import Navbar from "./navbar";
import QuizActionBar from "./quiz-action-bar";
import QuizMultipleChoice from "./quiz-multiple-choice";
import QuizProgressBar from "./quiz-progress-bar";
import QuizQuestionCard from "./quiz-question-card";
import QuizSummary from "./quiz-summary";
import QuizTypingInput from "./quiz-typing-input";
import SessionPausedCard from "./session-paused-card";

export interface QuizSessionProps {
  script: PracticeScript;
}

export default function QuizSession({ script }: QuizSessionProps) {
  const router = useRouter();

  const activeScript = useQuizStore((state) => state.activeScript);
  const config = useQuizStore((state) => state.config);
  const pool = useQuizStore((state) => state.pool);
  const queue = useQuizStore((state) => state.queue);
  const currentIndex = useQuizStore((state) => state.currentIndex);
  const currentQuestion = useQuizStore((state) => state.currentQuestion);
  const phase = useQuizStore((state) => state.phase);
  const selectedChoiceKey = useQuizStore((state) => state.selectedChoiceKey);
  const typingValue = useQuizStore((state) => state.typingValue);
  const lastFeedback = useQuizStore((state) => state.lastFeedback);
  const history = useQuizStore((state) => state.history);
  const streak = useQuizStore((state) => state.streak);
  const bestStreak = useQuizStore((state) => state.bestStreak);
  const elapsedSeconds = useQuizStore((state) => state.elapsedSeconds);
  const isPaused = useQuizStore((state) => state.isPaused);

  const selectChoice = useQuizStore((state) => state.selectChoice);
  const setTypingValue = useQuizStore((state) => state.setTypingValue);
  const submitAnswer = useQuizStore((state) => state.submitAnswer);
  const skipQuestion = useQuizStore((state) => state.skipQuestion);
  const advanceQuestion = useQuizStore((state) => state.advanceQuestion);
  const togglePause = useQuizStore((state) => state.togglePause);
  const finishSession = useQuizStore((state) => state.finishSession);
  const restartSession = useQuizStore((state) => state.restartSession);
  const tickTimer = useQuizStore((state) => state.tickTimer);
  const resetSession = useQuizStore((state) => state.resetSession);

  const hasValidSession =
    phase !== "idle" && activeScript === script && config !== null;

  useEffect(() => {
    if (!hasValidSession) {
      router.replace(`/${script}`);
    }
  }, [hasValidSession, router, script]);

  const isRunning =
    hasValidSession && !isPaused && (phase === "playing" || phase === "feedback");
  const isMultipleChoice = config?.inputStyle === "multiple-choice";
  const canConfirm =
    !isPaused &&
    phase === "playing" &&
    (isMultipleChoice
      ? selectedChoiceKey !== null
      : typingValue.trim().length > 0);

  useQuizTimer(isRunning, tickTimer);
  useQuizAutoAdvance(
    hasValidSession && !isPaused && phase === "feedback",
    advanceQuestion,
  );
  useQuizShortcuts({
    enabled: hasValidSession && !isPaused && phase === "playing" && isMultipleChoice,
    canConfirm,
    onSelectChoice: selectChoice,
    onConfirm: submitAnswer,
  });

  const stats = useMemo(() => computeQuizStats(history), [history]);

  if (!hasValidSession || !config) {
    return null;
  }

  const elapsedTime = formatElapsedTime(elapsedSeconds);
  const quizTitle = buildQuizTitle(script, config.mode, pool.length);

  function handleExit() {
    resetSession();
    router.push(`/${script}`);
  }

  if (phase === "finished") {
    return (
      <div className="flex flex-1 flex-col">
        <Navbar
          quiz={{
            title: quizTitle,
            correct: stats.correct,
            answered: stats.answered,
            elapsedTime,
            onExit: handleExit,
            onBrandClick: resetSession,
          }}
        />
        <QuizSummary
          script={script}
          mode={config.mode}
          stats={stats}
          bestStreak={bestStreak}
          elapsedTime={elapsedTime}
          history={history}
          onRestart={restartSession}
          onBackToSetup={handleExit}
        />
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const currentItemScript = currentQuestion.item.script;
  const allItemScriptItems = getKanaItemsForScript(currentItemScript);
  const isRomajiDisplay = config.direction === "romaji-to-kana";
  const displayedPrompt = getQuestionPrompt(
    currentItemScript,
    config.direction,
    config.inputStyle,
  );
  const displayedCharacter = isRomajiDisplay
    ? currentQuestion.item.romaji
    : currentQuestion.item.kana;
  const displayedNote = getQuestionCardNote(
    currentQuestion.item,
    script,
    config.direction,
  );
  const groupSubtitle = getGroupSubtitle(
    currentQuestion.item,
    config.direction,
    config.inputStyle,
    allItemScriptItems,
  );
  const shortcutHint = getShortcutHint(config.inputStyle, config.direction);
  const questionKey = `${currentIndex}-${currentQuestion.item.id}`;

  return (
    <div className="flex flex-1 flex-col">
      <Navbar
        quiz={{
          title: quizTitle,
          correct: stats.correct,
          answered: stats.answered,
          elapsedTime,
          isPaused,
          onTogglePause: togglePause,
          onExit: handleExit,
          onBrandClick: resetSession,
        }}
      />
      <QuizProgressBar
        currentQuestion={currentIndex + 1}
        totalQuestions={config.mode === "classic" ? queue.length : undefined}
        completedCount={stats.answered}
      />

      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10">
        {isPaused ? (
          <SessionPausedCard
            elapsedTime={elapsedTime}
            onResume={togglePause}
            onFinish={finishSession}
          />
        ) : (
          <>
            <p className="text-center text-xs font-medium text-stone-600 sm:text-sm">
              {groupSubtitle}
            </p>

            <div className="mt-5">
              <QuizQuestionCard
                prompt={displayedPrompt}
                character={displayedCharacter}
                note={displayedNote}
                isRomajiDisplay={isRomajiDisplay}
              />
            </div>

            <div className="mt-5">
              {isMultipleChoice ? (
                <QuizMultipleChoice
                  options={currentQuestion.choices}
                  selectedKey={selectedChoiceKey}
                  feedback={lastFeedback}
                  disabled={phase !== "playing"}
                  onSelect={selectChoice}
                />
              ) : (
                <QuizTypingInput
                  value={typingValue}
                  script={currentItemScript}
                  direction={config.direction}
                  questionKey={questionKey}
                  feedback={lastFeedback}
                  disabled={phase !== "playing"}
                  onChange={setTypingValue}
                  onSubmit={submitAnswer}
                />
              )}
            </div>
          </>
        )}
      </section>

      <QuizActionBar
        streak={streak}
        shortcutHint={shortcutHint}
        onConfirm={submitAnswer}
        onSkip={skipQuestion}
        onFinish={finishSession}
        confirmDisabled={!canConfirm}
        skipDisabled={isPaused || phase !== "playing"}
      />
    </div>
  );
}
