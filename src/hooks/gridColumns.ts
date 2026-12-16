"use client";

import { useSyncExternalStore } from "react";

// Keep in sync with grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4.
const BREAKPOINTS = [
  "(min-width: 40rem)",
  "(min-width: 48rem)",
  "(min-width: 64rem)",
] as const;

function subscribe(onChange: () => void): () => void {
  const queries = BREAKPOINTS.map((breakpoint) => window.matchMedia(breakpoint));
  queries.forEach((query) => query.addEventListener("change", onChange));

  return () => {
    queries.forEach((query) => query.removeEventListener("change", onChange));
  };
}

function getSnapshot(): number {
  if (window.matchMedia(BREAKPOINTS[2]).matches) return 4;
  if (window.matchMedia(BREAKPOINTS[1]).matches) return 3;
  if (window.matchMedia(BREAKPOINTS[0]).matches) return 2;
  return 1;
}

function getServerSnapshot(): null {
  return null;
}

/** Returns null during SSR and hydration, before the viewport is known. */
export function useGridColumns(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
