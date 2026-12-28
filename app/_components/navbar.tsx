import Link from "next/link";

export interface NavbarQuizProps {
  title: string;
  correct: number;
  answered: number;
  elapsedTime: string;
  exitHref?: string;
  onExit?: () => void;
}

export interface NavbarProps {
  quiz?: NavbarQuizProps;
}

export default function Navbar({ quiz }: NavbarProps) {
  if (quiz) {
    const accuracy =
      quiz.answered > 0 ? Math.round((quiz.correct / quiz.answered) * 100) : 0;

    return (
      <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#fcfbf9]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fcfbf9]/85">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-stone-900 transition-opacity hover:opacity-85"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2b4c7e] text-sm font-bold leading-none text-white shadow-xs"
            >
              か
            </span>
            <span className="text-sm font-bold tracking-tight">
              かな QUIZ{" "}
              <span className="hidden font-semibold text-stone-500 sm:inline">
                /
              </span>{" "}
              <span className="hidden sm:inline">KANA QUIZ</span>
            </span>
          </Link>

          <p className="hidden truncate text-xs font-medium text-stone-600 md:block sm:text-sm">
            {quiz.title}
          </p>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <span className="hidden text-xs text-stone-600 lg:inline sm:text-sm">
              Accuracy:{" "}
              <span className="font-semibold text-stone-900">{accuracy}%</span>{" "}
              ({quiz.correct} / {quiz.answered})
            </span>

            {quiz.onExit ? (
              <button
                type="button"
                onClick={quiz.onExit}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-stone-500"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2.5H3.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1H6" />
                  <path d="M10.5 11l3-3-3-3" />
                  <path d="M13.5 8H6" />
                </svg>
                <span>Exit Quiz</span>
              </button>
            ) : (
              <Link
                href={quiz.exitHref ?? "/"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-stone-500"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2.5H3.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1H6" />
                  <path d="M10.5 11l3-3-3-3" />
                  <path d="M13.5 8H6" />
                </svg>
                <span>Exit Quiz</span>
              </Link>
            )}

            <span className="rounded-full bg-[#efeae1] px-2.5 py-1 text-xs font-medium tabular-nums text-stone-700">
              {quiz.elapsedTime}
            </span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#fcfbf9]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fcfbf9]/85">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-stone-900 transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2b4c7e] text-sm font-bold leading-none text-white shadow-xs"
          >
            か
          </span>
          <span className="text-sm font-bold tracking-tight">
            かな QUIZ{" "}
            <span className="hidden font-semibold text-stone-500 sm:inline">
              /
            </span>{" "}
            <span className="hidden sm:inline">KANA QUIZ</span>
          </span>
        </Link>

        <div className="flex items-center gap-5 sm:gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            Home
          </Link>
          <Link
            href="/hiragana"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            Hiragana
          </Link>
          <Link
            href="/katakana"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            Katakana
          </Link>
          <Link
            href="/hirakata"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            Hiragana & Katakana
          </Link>
          {/*<Link
            href="/about"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            About
          </Link>
          <Link
            href="/stats"
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/80 hover:text-stone-900"
          >
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5 text-stone-500"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <rect x="2" y="9" width="2.5" height="5" rx="0.75" />
              <rect x="6.75" y="6" width="2.5" height="8" rx="0.75" />
              <rect x="11.5" y="2.5" width="2.5" height="11.5" rx="0.75" />
            </svg>
            <span>Stats</span>
          </Link>*/}
        </div>
      </nav>
    </header>
  );
}
