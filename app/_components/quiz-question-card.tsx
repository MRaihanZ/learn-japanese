export interface QuizQuestionCardProps {
  prompt: string;
  character: string;
  note?: string;
  isRomajiDisplay?: boolean;
  onListen?: () => void;
}

export default function QuizQuestionCard({
  prompt,
  character,
  note,
  isRomajiDisplay = false,
  onListen,
}: QuizQuestionCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center shadow-xs sm:px-10 sm:py-12">
      <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500 sm:text-xs">
        {prompt}
      </p>

      <div
        className={`my-6 select-none font-medium leading-none text-stone-900 sm:my-8 ${
          isRomajiDisplay
            ? "text-6xl tracking-tight sm:text-8xl"
            : "text-8xl sm:text-9xl"
        }`}
      >
        {character}
      </div>

      {note && (
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
          {note}
        </span>
      )}

      {onListen && (
        <button
          type="button"
          onClick={onListen}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-1"
        >
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5 text-stone-600"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.5 6.25h2.25L8 3.5v9l-3.25-2.75H2.5z" />
            <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5" />
            <path d="M12.25 3.75a6 6 0 0 1 0 8.5" />
          </svg>
          <span>Listen</span>
          <kbd className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-sans text-[10px] font-medium text-stone-500">
            Space
          </kbd>
        </button>
      )}
    </div>
  );
}
