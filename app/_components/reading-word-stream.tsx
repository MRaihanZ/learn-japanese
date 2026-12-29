"use client";

import { useEffect, useRef } from "react";
import type { QuizDirection } from "../_types/kana";
import type { ReadingWord, ReadingWordResult } from "../_types/reading";

export interface ReadingWordStreamProps {
  words: readonly ReadingWord[];
  results: readonly ReadingWordResult[];
  currentIndex: number;
  direction: QuizDirection;
  isInputPrefixValid: boolean;
  onFocusInput?: () => void;
}

export default function ReadingWordStream({
  words,
  results,
  currentIndex,
  direction,
  isInputPrefixValid,
  onFocusInput,
}: ReadingWordStreamProps) {
  const activeWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    activeWordRef.current?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [currentIndex]);

  const isRomajiPrompt = direction === "romaji-to-kana";

  return (
    <div
      onClick={onFocusInput}
      className="cursor-text rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="max-h-60 overflow-y-auto pr-1">
        <div
          className={`flex flex-wrap items-center gap-x-3 gap-y-2.5 leading-relaxed ${
            isRomajiPrompt
              ? "text-xl tracking-wide sm:text-2xl"
              : "text-2xl tracking-wider sm:text-3xl"
          }`}
        >
          {words.map((word, index) => {
            const result = results[index];
            const isActive = index === currentIndex && !result;

            let wordClasses = "text-stone-400";

            if (result) {
              if (result.isCorrect) {
                wordClasses = "bg-emerald-50 text-emerald-700";
              } else if (result.isSkipped) {
                wordClasses =
                  "bg-amber-50 text-amber-700 line-through decoration-amber-400";
              } else {
                wordClasses =
                  "bg-rose-50 text-rose-700 line-through decoration-rose-400";
              }
            } else if (isActive) {
              wordClasses = isInputPrefixValid
                ? "bg-[#2b4c7e]/10 font-semibold text-[#2b4c7e] ring-1 ring-[#2b4c7e]/35"
                : "bg-rose-50 font-semibold text-rose-700 ring-1 ring-rose-400";
            }

            const title = result
              ? result.isSkipped
                ? `Skipped (expected: ${word.expected})`
                : result.isCorrect
                  ? `Correct: ${word.expected}`
                  : `Typed "${result.submittedAnswer}" (expected: ${word.expected})`
              : undefined;

            return (
              <span
                key={word.id}
                ref={isActive ? activeWordRef : undefined}
                title={title}
                className={`select-none rounded-lg px-2 py-0.5 transition-colors ${wordClasses}`}
              >
                {word.prompt}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
