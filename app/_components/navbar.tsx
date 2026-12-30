"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/hiragana", label: "Hiragana" },
  { href: "/katakana", label: "Katakana" },
  { href: "/hirakata", label: "Hiragana & Katakana" },
] as const;

export interface NavbarQuizProps {
  title: string;
  correct: number;
  answered: number;
  elapsedTime: string;
  isPaused?: boolean;
  onTogglePause?: () => void;
  exitLabel?: string;
  exitHref?: string;
  onExit?: () => void;
  onBrandClick?: () => void;
}

export interface NavbarProps {
  quiz?: NavbarQuizProps;
}

export default function Navbar({ quiz }: NavbarProps) {
  const pathname = usePathname();
  const normalizedPath =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;
  const [menuOpenedAtPath, setMenuOpenedAtPath] = useState<string | null>(null);
  const mobileMenuOpen = menuOpenedAtPath === normalizedPath;

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpenedAtPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  if (quiz) {
    const accuracy =
      quiz.answered > 0 ? Math.round((quiz.correct / quiz.answered) * 100) : 0;
    const exitLabel = quiz.exitLabel ?? "Exit Quiz";

    return (
      <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#fcfbf9]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fcfbf9]/85">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <Link
            href="/"
            onClick={quiz.onBrandClick}
            className="flex shrink-0 items-center gap-2 text-stone-900 transition-opacity hover:opacity-85 sm:gap-2.5"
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <span className="hidden text-xs text-stone-600 lg:inline sm:text-sm">
              Accuracy:{" "}
              <span className="font-semibold text-stone-900">{accuracy}%</span>{" "}
              ({quiz.correct} / {quiz.answered})
            </span>

            {quiz.onExit ? (
              <button
                type="button"
                onClick={quiz.onExit}
                aria-label={exitLabel}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 sm:px-3 sm:text-sm"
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
                <span className="sm:hidden">Exit</span>
                <span className="hidden sm:inline">{exitLabel}</span>
              </button>
            ) : (
              <Link
                href={quiz.exitHref ?? "/"}
                aria-label={exitLabel}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 sm:px-3 sm:text-sm"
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
                <span className="sm:hidden">Exit</span>
                <span className="hidden sm:inline">{exitLabel}</span>
              </Link>
            )}

            {quiz.onTogglePause && (
              <button
                type="button"
                onClick={quiz.onTogglePause}
                aria-pressed={Boolean(quiz.isPaused)}
                aria-label={quiz.isPaused ? "Resume timer" : "Pause timer"}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium shadow-2xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-1 sm:px-3 sm:text-sm ${
                  quiz.isPaused
                    ? "border-[#2b4c7e]/40 bg-[#2b4c7e]/10 text-[#2b4c7e] hover:bg-[#2b4c7e]/15"
                    : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                }`}
              >
                {quiz.isPaused ? (
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M4.5 3.25a.75.75 0 0 1 1.13-.65l7.5 4.75a.75.75 0 0 1 0 1.3l-7.5 4.75A.75.75 0 0 1 4.5 12.75v-9.5z" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-stone-500"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <rect x="3.5" y="2.75" width="3" height="10.5" rx="0.75" />
                    <rect x="9.5" y="2.75" width="3" height="10.5" rx="0.75" />
                  </svg>
                )}
                <span className="hidden sm:inline">
                  {quiz.isPaused ? "Resume" : "Pause"}
                </span>
              </button>
            )}

            <span
              className={`rounded-full px-2 py-1 text-xs font-medium tabular-nums transition-colors sm:px-2.5 ${
                quiz.isPaused
                  ? "bg-amber-100/90 text-amber-800"
                  : "bg-[#efeae1] text-stone-700"
              }`}
            >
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
          onClick={() => setMenuOpenedAtPath(null)}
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

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = normalizedPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#2b4c7e]"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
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

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() =>
            setMenuOpenedAtPath((prev) =>
              prev === normalizedPath ? null : (normalizedPath ?? ""),
            )
          }
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-1 md:hidden"
        >
          {mobileMenuOpen ? (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M3.5 3.5l9 9" />
              <path d="M12.5 3.5l-9 9" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M2.5 4h11" />
              <path d="M2.5 8h11" />
              <path d="M2.5 12h11" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-stone-200/80 bg-[#fcfbf9] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = normalizedPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenedAtPath(null)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#2b4c7e]/10 text-[#2b4c7e]"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
