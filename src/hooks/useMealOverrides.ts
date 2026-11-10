"use client";

import { useState, useEffect } from "react";

let globalOverrides: Record<string, string> = {};
let hasFetched = false;
const listeners = new Set<(overrides: Record<string, string>) => void>();

export function useMealOverrides() {
  const [overrides, setOverrides] = useState<Record<string, string>>(globalOverrides);

  useEffect(() => {
    const listener = (newOverrides: Record<string, string>) => {
      setOverrides(newOverrides);
    };
    listeners.add(listener);

    if (!hasFetched) {
      hasFetched = true;
      fetch("/api/meals/overrides")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.success && data.overrides) {
            globalOverrides = data.overrides;
            listeners.forEach((l) => l(globalOverrides));
          }
        })
        .catch((e) => console.warn("Failed to load meal image overrides:", e));
    }

    return () => {
      listeners.delete(listener);
    };
  }, []);

  return overrides;
}
