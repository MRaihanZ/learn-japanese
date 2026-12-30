export interface SessionPausedCardProps {
  elapsedTime: string;
  onResume: () => void;
  onFinish: () => void;
}

export default function SessionPausedCard({
  elapsedTime,
  onResume,
  onFinish,
}: SessionPausedCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-stone-200 bg-white px-6 py-12 text-center shadow-xs sm:px-10 sm:py-14">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-100/80 text-amber-800">
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <rect x="3.5" y="2.75" width="3" height="10.5" rx="0.75" />
          <rect x="9.5" y="2.75" width="3" height="10.5" rx="0.75" />
        </svg>
      </span>

      <h2 className="mt-4 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
        Timer Paused
      </h2>
      <p className="mt-1.5 text-sm text-stone-600">
        Paused at{" "}
        <span className="font-semibold tabular-nums text-stone-900">
          {elapsedTime}
        </span>
        . Resume whenever you&apos;re ready to continue.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResume}
          className="cursor-pointer rounded-xl bg-[#2b4c7e] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
        >
          Resume
        </button>
        <button
          type="button"
          onClick={onFinish}
          className="cursor-pointer rounded-xl border border-stone-200 bg-stone-100 px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/80 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
        >
          Finish
        </button>
      </div>
    </div>
  );
}
