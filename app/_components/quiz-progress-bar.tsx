export interface QuizProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
}

export default function QuizProgressBar({
  currentQuestion,
  totalQuestions,
}: QuizProgressBarProps) {
  const progress =
    totalQuestions > 0
      ? Math.min(100, Math.max(0, (currentQuestion / totalQuestions) * 100))
      : 0;

  return (
    <div className="w-full border-b border-stone-200/70 bg-[#faf7f2] px-4 py-2 sm:px-6">
      <div className="relative mx-auto flex h-5 max-w-7xl items-center justify-center overflow-hidden rounded-full bg-[#efe9df]">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-[#2b4c7e] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
        <span className="relative z-10 text-[11px] font-medium text-stone-700">
          Question {currentQuestion} of {totalQuestions}
        </span>
      </div>
    </div>
  );
}
