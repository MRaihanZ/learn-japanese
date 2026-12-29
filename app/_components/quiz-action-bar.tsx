export interface QuizActionBarProps {
  streak: number;
  shortcutHint?: string;
  onConfirm?: () => void;
  onSkip?: () => void;
  onFinish?: () => void;
  confirmDisabled?: boolean;
  skipDisabled?: boolean;
}

export default function QuizActionBar({
  streak,
  shortcutHint = "Keyboard shortcuts: Press [1–4] or [A–D] • [Enter] to submit",
  onConfirm,
  onSkip,
  onFinish,
  confirmDisabled = false,
  skipDisabled = false,
}: QuizActionBarProps) {
  return (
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
            disabled={confirmDisabled}
            onClick={onConfirm}
            className="flex-1 cursor-pointer rounded-lg bg-[#2b4c7e] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:text-sm"
          >
            Confirm Answer
          </button>
          <button
            type="button"
            disabled={skipDisabled}
            onClick={onSkip}
            className="flex-1 cursor-pointer rounded-lg border border-stone-200 bg-white px-4 py-2 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:text-sm"
          >
            Skip Question
          </button>
          {onFinish && (
            <button
              type="button"
              onClick={onFinish}
              className="flex-1 cursor-pointer rounded-lg border border-stone-200 bg-stone-100 px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-200/80 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 sm:flex-none sm:text-sm"
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
