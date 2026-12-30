"use client";

import { useEffect } from "react";
import type { ChoiceKey } from "../_types/kana";

const KEY_TO_CHOICE: Record<string, ChoiceKey> = {
  "1": "A",
  "2": "B",
  "3": "C",
  "4": "D",
  a: "A",
  b: "B",
  c: "C",
  d: "D",
};

export interface UseQuizShortcutsOptions {
  enabled: boolean;
  canConfirm: boolean;
  onSelectChoice: (key: ChoiceKey) => void;
  onConfirm: () => void;
}

export function useQuizShortcuts({
  enabled,
  canConfirm,
  onSelectChoice,
  onConfirm,
}: UseQuizShortcutsOptions): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const mappedChoice = KEY_TO_CHOICE[event.key.toLowerCase()];
      if (mappedChoice) {
        event.preventDefault();
        onSelectChoice(mappedChoice);
        return;
      }

      if (event.key === "Enter" && canConfirm) {
        const interactiveAncestor = target?.closest("button, a");
        if (
          interactiveAncestor &&
          !interactiveAncestor.hasAttribute("data-quiz-choice")
        ) {
          return;
        }
        event.preventDefault();
        onConfirm();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, canConfirm, onSelectChoice, onConfirm]);
}
