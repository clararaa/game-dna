"use client";

import { useState, useEffect, useCallback } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, [key]);

  const set = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof newValue === "function" ? (newValue as (p: T) => T)(prev) : newValue;
        localStorage.setItem(key, JSON.stringify(resolved));
        // Dispatch storage event for cross-component sync
        window.dispatchEvent(new Event("local-storage-change"));
        return resolved;
      });
    },
    [key]
  );

  // Listen for changes from other components
  useEffect(() => {
    const handler = () => {
      try {
        const stored = localStorage.getItem(key);
        if (stored) setValue(JSON.parse(stored));
      } catch {
        // ignore
      }
    };
    window.addEventListener("local-storage-change", handler);
    return () => window.removeEventListener("local-storage-change", handler);
  }, [key]);

  return [value, set] as const;
}
