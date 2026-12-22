"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"div"> & {
  stage?: "heading" | "body" | "aside" | "card";
};

let observer: IntersectionObserver | undefined;

function enter(entries: IntersectionObserverEntry[], io: IntersectionObserver) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = matchMedia("(max-width: 767px)").matches;
  let column = 0;
  let row = -Infinity;

  for (const entry of entries) {
    const node = entry.target as HTMLElement;
    if (!entry.isIntersecting) {
      if (!reduced) node.setAttribute("data-reveal-pending", "");
      continue;
    }
    io.unobserve(node);
    const pending = node.hasAttribute("data-reveal-pending");
    node.removeAttribute("data-reveal-pending");
    // Keep restored positions, deep links and keyboard navigation immediately readable.
    const top = entry.boundingClientRect.top;
    if (!pending || reduced || top < innerHeight * 0.4 || node.matches(":focus-within")) continue;

    const stage = node.dataset.reveal;
    const heading = stage === "heading";
    let delay = heading ? 0 : 55;
    if (stage === "aside" && !mobile) delay = 145;
    if (stage === "card") {
      column = Math.abs(top - row) < 4 ? column + 1 : 0;
      row = top;
      delay += Math.min(column, 2) * 75;
    }

    const distance = (heading ? 30 : 48) * (mobile ? 0.65 : 1);
    node.animate(
      [
        { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: mobile ? 580 : 740,
        easing: "cubic-bezier(0.19, 0.82, 0.22, 1)",
        delay,
        fill: "backwards",
        id: "section-reveal",
      },
    );
  }
}

// Keep server HTML visible. Only animate an entering block, never its layout or children.
export function Reveal({ stage = "body", ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver || !node.animate) return;
    const io = (observer ??= new IntersectionObserver(enter));
    io.observe(node);
    return () => {
      io.unobserve(node);
      node.removeAttribute("data-reveal-pending");
    };
  }, []);

  return <div {...props} ref={ref} data-reveal={stage} />;
}
