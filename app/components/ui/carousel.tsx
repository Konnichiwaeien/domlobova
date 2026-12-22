"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface CarouselProps {
  kind: "stories" | "campaigns";
  children: ReactNode;
  className: string;
}

// Render all cards in the server HTML. Load gestures and controls near the viewport.
export function Carousel({ kind, children, className }: CarouselProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const section = element?.closest("section");
    if (!element || !section) return;
    let disposed = false;
    let destroy: (() => void) | undefined;

    async function init(node: HTMLDivElement, root: HTMLElement) {
      const { createCarousel } = await import("./create-carousel");
      if (disposed) return;
      const slider = createCarousel(node, root, kind);
      destroy = () => slider.destroy(true, true);
    }

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      void init(element, section).catch(error => console.warn("Ошибка загрузки слайдера", error));
    }, { rootMargin: "600px 0px" });
    observer.observe(element);

    return () => {
      disposed = true;
      observer.disconnect();
      destroy?.();
    };
  }, [kind, children]);

  return (
    <div ref={ref} data-carousel={kind} className={"swiper " + className}>
      <div className="swiper-wrapper">{children}</div>
    </div>
  );
}
