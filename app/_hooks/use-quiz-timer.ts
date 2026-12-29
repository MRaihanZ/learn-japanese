"use client";

import { useEffect } from "react";

export function useQuizTimer(active: boolean, onTick: () => void): void {
  useEffect(() => {
    if (!active) {
      return;
    }

    const intervalId = window.setInterval(onTick, 1000);
    return () => window.clearInterval(intervalId);
  }, [active, onTick]);
}
