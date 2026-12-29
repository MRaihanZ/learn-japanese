"use client";

import { type FormEvent, useEffect, useRef } from "react";
import type {
  KanaScript,
  QuizAnswerFeedback,
  QuizDirection,
} from "../_types/kana";

export interface QuizTypingInputProps {
  value: string;
  script: KanaScript;
  direction: QuizDirection;
  questionKey: string;
  feedback?: QuizAnswerFeedback | null;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function QuizTypingInput({
  value,
  script,
  direction,
  questionKey,
  feedback,
  disabled = false,
  onChange,
  onSubmit,
}: QuizTypingInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled && !feedback) {
      inputRef.current?.focus();
    }
  }, [questionKey, disabled, feedback]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!disabled && !feedback && value.trim()) {
      onSubmit();
    }
  }

  const placeholder =
    direction === "kana-to-romaji"
      ? "Type rōmaji (e.g. shi)..."
      : `Type rōmaji to convert to ${script}...`;

  let inputBorder =
    "border-stone-200 bg-white focus:border-[#2b4c7e] focus:ring-2 focus:ring-[#2b4c7e]/20";

  if (feedback) {
    if (feedback.isCorrect) {
      inputBorder =
        "border-emerald-500 bg-emerald-50/80 text-emerald-900 ring-1 ring-emerald-500";
    } else if (feedback.isSkipped) {
      inputBorder =
        "border-amber-400 bg-amber-50/80 text-amber-900 ring-1 ring-amber-400";
    } else {
      inputBorder =
        "border-rose-500 bg-rose-50/80 text-rose-900 ring-1 ring-rose-500";
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <input
        ref={inputRef}
        type="text"
        value={value}
        disabled={disabled || Boolean(feedback)}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-label="Your answer"
        className={`w-full rounded-xl border px-5 py-4 text-center text-2xl font-semibold tracking-wide text-stone-900 shadow-2xs outline-none transition-all placeholder:text-base placeholder:font-normal placeholder:text-stone-400 ${inputBorder}`}
      />

      <div
        aria-live="polite"
        className="mt-3 flex min-h-6 items-center justify-center text-sm font-medium"
      >
        {feedback?.isCorrect && (
          <span className="text-emerald-700">✓ Correct!</span>
        )}
        {feedback && !feedback.isCorrect && !feedback.isSkipped && (
          <span className="text-rose-700">
            ✕ Incorrect — Answer:{" "}
            <strong className="font-bold">{feedback.expectedAnswer}</strong>
          </span>
        )}
        {feedback?.isSkipped && (
          <span className="text-amber-700">
            Skipped — Answer:{" "}
            <strong className="font-bold">{feedback.expectedAnswer}</strong>
          </span>
        )}
      </div>
    </form>
  );
}
