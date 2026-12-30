"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const normalizedPath =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;

  if (
    normalizedPath?.endsWith("/quiz") ||
    normalizedPath?.endsWith("/reading")
  ) {
    return null;
  }

  return (
    <footer className="mt-12 w-full border-t border-stone-200/80 bg-[#fcfbf9]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2b4c7e] text-sm font-bold leading-none text-white shadow-xs"
          >
            か
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-stone-900">
              かな QUIZ <span className="font-semibold text-stone-400">/</span>{" "}
              KANA QUIZ
            </p>
            <p className="text-[11px] text-stone-500">
              Practice Japanese Hiragana &amp; Katakana
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-stone-500 sm:text-right">
          Created by{" "}
          <a
            href="https://github.com/MRaihanZ"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-stone-700 underline-offset-2 transition-colors hover:text-[#2b4c7e] hover:underline"
          >
            MRaihanZ
          </a>{" "}
          with Antigravity <span aria-hidden="true">•</span> Apache-2.0
        </p>
      </div>
    </footer>
  );
}
