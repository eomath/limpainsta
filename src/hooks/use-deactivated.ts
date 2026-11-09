import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "limpainsta-deactivated";

/**
 * Profiles the user manually marked as deactivated. Saved only in this
 * browser (localStorage); read after mount to avoid hydration mismatch.
 */
export function useDeactivated() {
  const [marked, setMarked] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const list: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) setMarked(new Set(list.filter((v): v is string => typeof v === "string")));
    } catch {
      // Storage unavailable or corrupt — start empty.
    }
  }, []);

  const toggle = useCallback((username: string) => {
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(username)) next.delete(username);
      else next.add(username);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Ignore storage errors; state still updates.
      }
      return next;
    });
  }, []);

  return { marked, toggle };
}
