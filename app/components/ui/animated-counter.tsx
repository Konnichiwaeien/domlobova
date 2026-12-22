"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion, animate } from "framer-motion";

interface AnimatedCounterProps {
  /** Target number to count up to */
  target: number;
  /** Number of decimal places (e.g. 1 for "1.5") */
  decimals?: number;
  /** Text to show after the number (e.g. "+", " млн ₽") */
  suffix?: string;
  /** Text to show before the number */
  prefix?: string;
  /** Duration of animation in seconds */
  duration?: number;
  /** Locale for number formatting */
  locale?: string;
  plain?: boolean;
  /** Keep adjacent currency symbols still while counting whole amounts. */
  reserveIntegerWidth?: boolean;
  /** Additional className for the number span */
  className?: string;
}

const AnimatedCounter = ({
  target,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 2,
  locale = "ru-RU",
  plain = false,
  reserveIntegerWidth = false,
  className,
}: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const number = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = number.current?.firstChild;
    if (!node || !isInView) return;
    const formatter = new Intl.NumberFormat(locale);
    function write(value: number) {
      const text = plain ? String(Math.floor(value)) : decimals > 0
        ? value.toFixed(decimals).replace(".", ",")
        : formatter.format(Math.round(value));
      if (node && node.nodeValue !== text) node.nodeValue = text;
    }

    if (reduced || duration === 0 || target === 0) {
      write(target);
      return;
    }

    // Keep the text node stable. Updating digits at display refresh rate
    // forces layout and paint even on 120/144 Hz displays.
    let last = -Infinity;
    const controls = animate(0, target, {
      duration,
      delay: plain ? 0.2 : 0,
      ease: plain ? "easeOut" : [0.16, 1, 0.3, 1],
      onUpdate(value) {
        const now = performance.now();
        if (now - last < 1000 / 30) return;
        last = now;
        write(value);
      },
      onComplete: () => write(target),
    });
    return () => controls.stop();
  }, [isInView, reduced, duration, target, locale, decimals, plain]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {reserveIntegerWidth ? (
        <span className="inline-grid tabular-nums">
          <span aria-hidden="true" className="invisible col-start-1 row-start-1">
            {Math.round(target).toLocaleString(locale)}
          </span>
          <span ref={number} className="col-start-1 row-start-1 text-left">0</span>
        </span>
      ) : <span ref={number}>0</span>}
      {suffix && <span>{suffix}</span>}
    </span>
  );
};

export { AnimatedCounter };
