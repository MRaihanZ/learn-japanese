import { getPracticeScriptLabel } from "../_lib/quiz-format";
import type { PracticeScript } from "../_types/kana";
import type { ReadingStats, ReadingWordResult } from "../_types/reading";

export interface ReadingSummaryProps {
  script: PracticeScript;
  wordLengthLabel: string;
  stats: ReadingStats;
  bestStreak: number;
  elapsedTime: string;
  results: readonly ReadingWordResult[];
  onRestart: () => void;
  onBackToSetup: () => void;
}

export default function ReadingSummary({
  script,
  wordLengthLabel,
  stats,
  bestStreak,
  elapsedTime,
  results,
  onRestart,
  onBackToSetup,
}: ReadingSummaryProps) {
  const scriptLabel = getPracticeScriptLabel(script);
  const missedResults = results.filter((result) => !result.isCorrect);

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            {scriptLabel} • Reading Mode ({wordLengthLabel})
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Reading Drill Complete
          </h1>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Speed (WPM)</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#2b4c7e]">
              {stats.wpm}
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Accuracy</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {stats.accuracy}%
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Words</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {stats.correct} / {stats.completed}
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Time</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {elapsedTime}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-stone-600">
          <span className="rounded-full bg-stone-100 px-3 py-1 tabular-nums">
            {stats.cpm} kana/min (CPM)
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 tabular-nums">
            Best Streak: {bestStreak} 🔥
          </span>
        </div>

        {missedResults.length > 0 ? (
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-stone-900">
              Review Missed &amp; Skipped Words ({missedResults.length})
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {missedResults.map((result) => (
                <div
                  key={result.word.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/90 bg-stone-50/50 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <span className="text-lg font-semibold text-stone-900">
                      {result.word.kana}
                    </span>
                    <span className="ml-2 text-xs font-medium text-[#2b4c7e]">
                      {result.word.romaji}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                      result.isSkipped
                        ? "bg-amber-50 text-amber-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {result.isSkipped ? "Skipped" : result.submittedAnswer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : stats.completed > 0 ? (
          <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-center text-sm font-medium text-emerald-800">
            Flawless run — every word read and typed accurately!
          </p>
        ) : (
          <p className="mt-6 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-center text-sm text-stone-600">
            No words were completed in this session.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onRestart}
            className="cursor-pointer rounded-xl bg-[#2b4c7e] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
          >
            New Random Set
          </button>
          <button
            type="button"
            onClick={onBackToSetup}
            className="cursor-pointer rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
          >
            Back to {scriptLabel} Setup
          </button>
        </div>
      </div>
    </section>
  );
}
