"use client";

import { useEffect } from "react";

export const FEEDBACK_AUTO_ADVANCE_MS = 800;

export function useQuizAutoAdvance(
  active: boolean,
  onAdvance: () => void,
  delayMs = FEEDBACK_AUTO_ADVANCE_MS,
): void {
  useEffect(() => {
    if (!active) {
      return;
    }

    const timeoutId = window.setTimeout(onAdvance, delayMs);
    return () => window.clearTimeout(timeoutId);
  }, [active, onAdvance, delayMs]);
}
