"use client";

import { type KeyboardEvent, type RefObject, useEffect } from "react";
import type { KanaScript, QuizDirection } from "../_types/kana";

export interface ReadingTypingInputProps {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  script: KanaScript;
  direction: QuizDirection;
  isPrefixValid: boolean;
  activePrompt: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function ReadingTypingInput({
  inputRef,
  value,
  script,
  direction,
  isPrefixValid,
  activePrompt,
  onChange,
  onSubmit,
}: ReadingTypingInputProps) {
  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) {
      return;
    }

    if (event.key === " " || event.key === "\u3000" || event.key === "Enter") {
      event.preventDefault();
      if (value.trim().length > 0) {
        onSubmit();
      }
    }
  }

  function handleChange(nextRaw: string) {
    // Handle mobile/IME space (ASCII or full-width Japanese space) as word submit
    if (nextRaw.endsWith(" ") || nextRaw.endsWith("\u3000")) {
      const stripped = nextRaw.trim();
      if (stripped.length > 0) {
        onChange(stripped);
        onSubmit();
      }
      return;
    }

    onChange(nextRaw);
  }

  const placeholder =
    direction === "kana-to-romaji"
      ? `Type rōmaji for "${activePrompt}"...`
      : `Type ${script} for "${activePrompt}"...`;

  const borderStyle = isPrefixValid
    ? "border-stone-200 bg-white focus:border-[#2b4c7e] focus:ring-2 focus:ring-[#2b4c7e]/20"
    : "border-rose-400 bg-rose-50/50 text-rose-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20";

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        aria-label="Type the highlighted word"
        className={`w-full rounded-xl border px-5 py-4 text-center text-2xl font-semibold tracking-wide text-stone-900 shadow-2xs outline-none transition-all placeholder:text-base placeholder:font-normal placeholder:text-stone-400 ${borderStyle}`}
      />
    </div>
  );
}
