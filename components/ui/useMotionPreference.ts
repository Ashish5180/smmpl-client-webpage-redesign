"use client";

import { useSyncExternalStore } from "react";

// Where motion changes actual text or controls, the first client render
// must agree with the HTML from the server, which has no media queries.
let preference: MediaQueryList | undefined;

function subscribe(changed: () => void) {
  preference ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", changed);
  return () => preference?.removeEventListener("change", changed);
}

const snapshot = () => preference?.matches ?? false;
const serverSnapshot = () => false;

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
