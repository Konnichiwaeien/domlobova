"use client";

import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const query = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
function subscribe(update: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
  return (
    <>
      {enabled && <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }} />}
      {children}
    </>
  );
}
