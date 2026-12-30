export interface QuizProgressBarProps {
  currentQuestion: number;
  totalQuestions?: number;
  completedCount?: number;
  unitLabel?: string;
}

export default function QuizProgressBar({
  currentQuestion,
  totalQuestions,
  completedCount,
  unitLabel = "Question",
}: QuizProgressBarProps) {
  const isFinite = typeof totalQuestions === "number" && totalQuestions > 0;
  const filledUnits =
    typeof completedCount === "number"
      ? completedCount
      : Math.max(0, currentQuestion - 1);
  const progress = isFinite
    ? Math.min(100, Math.max(0, (filledUnits / totalQuestions) * 100))
    : 100;

  return (
    <div className="w-full border-b border-stone-200/70 bg-[#faf7f2] px-4 py-2 sm:px-6">
      <div className="relative mx-auto flex h-5 max-w-7xl items-center justify-center overflow-hidden rounded-full bg-[#efe9df]">
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 rounded-full transition-all duration-300 ${
            isFinite ? "bg-[#2b4c7e]/20" : "bg-[#2b4c7e]/15"
          }`}
          style={{ width: `${progress}%` }}
        />
        <span className="relative z-10 text-[11px] font-medium text-stone-700">
          {isFinite
            ? `${unitLabel} ${currentQuestion} of ${totalQuestions}`
            : `${unitLabel} ${currentQuestion} • Infinity Mode`}
        </span>
      </div>
    </div>
  );
}
