import { getPracticeScriptLabel } from "../_lib/quiz-format";
import type {
  PracticeScript,
  QuizAnswerRecord,
  QuizMode,
  QuizStats,
} from "../_types/kana";

export interface QuizSummaryProps {
  script: PracticeScript;
  mode: QuizMode;
  stats: QuizStats;
  bestStreak: number;
  elapsedTime: string;
  history: readonly QuizAnswerRecord[];
  onRestart: () => void;
  onBackToSetup: () => void;
}

export default function QuizSummary({
  script,
  mode,
  stats,
  bestStreak,
  elapsedTime,
  history,
  onRestart,
  onBackToSetup,
}: QuizSummaryProps) {
  const scriptLabel = getPracticeScriptLabel(script);
  const modeLabel = mode === "classic" ? "Classic Mode" : "Infinity Mode";
  const missedRecords = history.filter((record) => !record.isCorrect);

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            {scriptLabel} • {modeLabel}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Session Complete
          </h1>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Accuracy</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-[#2b4c7e]">
              {stats.accuracy}%
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Score</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {stats.correct} / {stats.answered}
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Best Streak</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {bestStreak} 🔥
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 text-center">
            <p className="text-xs font-medium text-stone-500">Time</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">
              {elapsedTime}
            </p>
          </div>
        </div>

        {missedRecords.length > 0 ? (
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-stone-900">
              Review Missed &amp; Skipped ({missedRecords.length})
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {missedRecords.map((record, index) => (
                <div
                  key={`${record.item.id}-${index}`}
                  className="flex items-center justify-between rounded-xl border border-stone-200/90 bg-stone-50/50 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div>
                      <span className="text-xl font-semibold text-stone-900">
                        {record.item.kana}
                      </span>
                      <span className="ml-2 text-sm font-medium text-[#2b4c7e]">
                        {record.item.romaji}
                      </span>
                    </div>
                    {record.item.displayNote && (
                      <p className="text-[11px] text-stone-500">
                        {record.item.displayNote}
                      </p>
                    )}
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                      record.isSkipped
                        ? "bg-amber-50 text-amber-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {record.isSkipped ? "Skipped" : record.submittedAnswer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : stats.answered > 0 ? (
          <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-center text-sm font-medium text-emerald-800">
            Perfect session — every character answered correctly!
          </p>
        ) : (
          <p className="mt-6 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-center text-sm text-stone-600">
            No questions were answered in this session.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onRestart}
            className="cursor-pointer rounded-xl bg-[#2b4c7e] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
          >
            Play Again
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
