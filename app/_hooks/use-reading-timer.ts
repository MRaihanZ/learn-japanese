"use client";

import { useEffect } from "react";

export function useReadingTimer(active: boolean, onTick: () => void): void {
  useEffect(() => {
    if (!active) {
      return;
    }

    const intervalId = window.setInterval(onTick, 500);
    return () => window.clearInterval(intervalId);
  }, [active, onTick]);
}
