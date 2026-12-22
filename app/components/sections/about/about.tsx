"use client";

import type { Feature } from "../../../services/landing.service";

import { useRef, useEffect, useMemo } from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  HeartHandshake,
  Users,
  Clock,
  Home,
} from "lucide-react";
import { renderHighlightedTitle } from "../../../utils/text-parser";
import { FeaturesMarquee } from "../features-marquee/features-marquee";
import { AnimatedCounter } from "../../ui/animated-counter";

function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const words = useMemo(() => Array.from(text.matchAll(/\S+|\s+/g)), [text]);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    const spans = node.querySelectorAll("span");
    let first = 0;
    let furthest = 0;
    let frame = 0;
    function measure() {
      frame = 0;
      if (!node) return;
      const { top, height } = node.getBoundingClientRect();
      const progress = (innerHeight * 0.8 - top) / (height + innerHeight * 0.2);
      if (progress <= furthest) return;
      furthest = progress;
      // Only touch words in the moving reveal band. Completed words stay visible.
      for (let i = first; i < spans.length; i++) {
        const span = spans[i];
        const start = Number(span.dataset.start);
        if (progress <= start) break;
        const amount = Math.min(1, (progress - start) / Math.min(0.08, 1 - start));
        span.style.opacity = String(0.15 + 0.85 * amount);
        if (amount === 1) first = i + 1;
      }
      if (first === spans.length) stop();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        schedule();
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        if (entry.boundingClientRect.bottom < 0) schedule();
      }
    });
    observer.observe(node);
    return stop;
  }, [text, reduced]);

  return (
    <div ref={ref} className="w-full whitespace-pre-wrap text-[#4A3F35]">
      {words.map(({ 0: word, index }) => word.trim() ? (
        <span key={index} data-start={index / text.length} className="motion-safe:opacity-15">{word}</span>
      ) : word)}
    </div>
  );
}

interface AboutProps {
  title?: string;
  descr?: string;
  stats?: { value?: number; suffix?: string; label?: string }[];
  features?: Feature[];
}

const About = ({ title, descr, stats, features }: AboutProps) => {
  
  return (
    <section id="about" className="relative bg-white pt-16 md:pt-24 lg:pt-28 pb-20 md:pb-28 lg:pb-36 overflow-hidden z-10 text-brand-brown content-auto">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12 relative z-20">
        <div className="flex flex-col">
          <div className="text-center mb-8 md:mb-10">

            <h3 className="font-heading text-5xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-brand-brown tracking-tighter mx-auto max-w-4xl uppercase">
              {renderHighlightedTitle(title)}
            </h3>
          </div>

          {/* Stats Section Redesigned */}
          {stats && stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto gap-4 md:gap-8 lg:gap-12 mb-5 md:mb-8 lg:mb-12"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="w-full flex flex-col items-center justify-center group">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-brand-orange/10 flex items-center justify-center mb-4 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors duration-500">
                    {(() => {
                      const icons = [HeartHandshake, Users, Clock, Home];
                      const Icon = icons[idx % icons.length];
                      return <Icon className="w-7 h-7 md:w-8 md:h-8" />;
                    })()}
                  </div>
                  <span className="font-heading lining-nums text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-brand-brown group-hover:text-brand-orange transition-colors duration-500 mb-2 flex items-center justify-center text-center">
                    <AnimatedCounter plain duration={2.5} target={stat.value || 0} suffix={stat.suffix || ""} />
                  </span>
                  <span className="text-xs md:text-sm uppercase tracking-[0.2em] font-bold text-brand-brown/60 text-center max-w-[150px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          <div className="max-w-[1200px] mx-auto pb-2 md:pb-4 lg:pb-6 pt-2 md:pt-4 flex flex-col justify-center min-h-[120px] transform-gpu">
            <div className="font-heading text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.4] lg:leading-[1.35] font-medium text-brand-brown text-center md:text-left">
              <ScrollRevealText
                text={descr?.replace(/\[IMAGE\]/g, "") || ""}
              />
            </div>
          </div>

        </div>
      </div>

      <FeaturesMarquee features={features} />
    </section>
  );
};

export { About };
