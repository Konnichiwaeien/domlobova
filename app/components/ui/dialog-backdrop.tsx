"use client";

import { useIsPresent } from "framer-motion";

// An ancestor with animated opacity isolates the blur from the page until opacity reaches 1.
// Fade the filtered layer itself so the browser can reuse the same blur throughout.
export function DialogBackdrop({ onClose }: { onClose: () => void }) {
  const present = useIsPresent();

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-[320ms] ease-[ease] motion-reduce:transition-none ${
        present ? "starting:opacity-0" : "opacity-0"
      }`}
      onClick={onClose}
    />
  );
}
