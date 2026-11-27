"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 30_000);
  return () => clearInterval(id);
};

// Whole minutes, so the snapshot stays stable between ticks.
const nowMinutes = () => Math.floor(Date.now() / 60_000);

/** Current time (updated every 30 s); null during server render. */
export function useNow() {
  const m = useSyncExternalStore(subscribe, nowMinutes, () => null);
  return m === null ? null : new Date(m * 60_000);
}
