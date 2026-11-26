"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Read a localStorage value without a hydration mismatch: null on the server, the stored string in the browser. */
export function useLocalValue(key: string): string | null | undefined {
  return useSyncExternalStore(
    noop,
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => undefined,
  );
}
