"use client";

import type { Feature } from "../../../services/landing.service";

import { memo, useRef } from "react";
import Image from "next/image";
import { HeartHandshake, ShieldCheck, Users, Star, ArrowRight } from "lucide-react";
import { useInView } from "framer-motion";

// Inline keyframes — bypasses Tailwind CSS processing, guaranteed to work
const MarqueeStyles = memo(() => (
  <style>{`
    @keyframes marquee-third {
      from { transform: translate3d(0, 0, 0); }
      to { transform: translate3d(-33.333%, 0, 0); }
    }
  `}</style>
));
MarqueeStyles.displayName = "MarqueeStyles";


interface FeaturesMarqueeProps {
  features?: Feature[];
}

const FeaturesMarquee = ({ features }: FeaturesMarqueeProps) => {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: false, margin: "200px" });
  const fallbackFeatures = [
    {
      title: "Комплексный уход",
      descr: "Мы обеспечиваем профессиональный медицинский уход, психологическую поддержку и помощь в решении бытовых вопросов.",
      image: { url: "/images/1.webp" }
    },
    {
      title: "Домашняя атмосфера",
      descr: "В Доме милосердия создана уютная обстановка, где каждый подопечный чувствует себя как дома, окруженный заботой.",
      image: { url: "/images/2.webp" }
    },
    {
      title: "Команда специалистов",
      descr: "С подопечными работают опытные врачи, медсестры, психологи и социальные работники, преданные своему делу.",
      image: { url: "/images/3.webp" }
    },
    {
      title: "Духовная поддержка",
      descr: "Мы с уважением относимся к духовным потребностям каждого человека, предоставляя возможность бесед со священнослужителями.",
      image: { url: "/images/4.webp" }
    }
  ];

  const displayFeatures = features?.length ? features : fallbackFeatures;

  // Duplicate for seamless infinite scrolling
  const loopFeatures = [...displayFeatures, ...displayFeatures, ...displayFeatures];

  return (
    <section ref={containerRef} className="relative z-30 pt-4 md:pt-6 pb-0 overflow-hidden pointer-events-none">
      <MarqueeStyles />
      <div className="w-full flex">
        {/* Pure CSS animation — runs on compositor thread, zero main-thread cost, optimized: paused when out of view */}
        <div
          style={{
            animation: "marquee-third 40s linear infinite",
            animationPlayState: inView ? "running" : "paused",
          }}
          className="flex gap-4 md:gap-6 pointer-events-auto w-max px-3 will-change-transform transform-gpu"
        >
          {loopFeatures.map((feature, idx) => {
            const defaultStyling = [
              { icon: HeartHandshake, color: "text-brand-orange", bgColor: "bg-[#FDFBF7]" },
              { icon: ShieldCheck, color: "text-brand-yellow", bgColor: "bg-[#FDFBF7]" },
              { icon: Users, color: "text-[#E07A5F]", bgColor: "bg-[#FDFBF7]" },
              { icon: Star, color: "text-[#81B29A]", bgColor: "bg-[#FDFBF7]" },
            ];
            const style = defaultStyling[idx % defaultStyling.length];
            const Icon = style.icon;
            const imgSrc = feature.image?.url || `/images/${(idx % 4) + 1}.webp`;

            return (
              <div
                key={idx}
                aria-hidden={idx >= displayFeatures.length}
                className={`relative h-[280px] w-[400px] md:h-[300px] md:w-[460px] shrink-0 overflow-hidden rounded-2xl md:rounded-[2rem] border border-brand-brown/5 group cursor-pointer ${style.bgColor} transform-gpu`}
              >
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none transform-gpu">
                  <Image fill sizes="(max-width: 767px) 400px, 460px"
                    src={imgSrc}
                    className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] select-none opacity-90 transform-gpu"
                    alt={feature.title}
                    decoding="async"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 pointer-events-none transform-gpu" />
                </div>

                <div className="relative z-10 w-full h-full p-5 md:p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="inline-flex rounded-full p-3 md:p-4 bg-black/20 shadow-sm border border-white/10 text-white group-hover:bg-black/30 transition-colors duration-700">
                      <Icon className="h-5 w-5 md:h-7 md:w-7" strokeWidth={1.5} />
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:bg-white/20 group-hover:text-white group-hover:-rotate-45 transition-[background,color,transform] duration-500 delay-100">
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                    </div>
                  </div>

                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <h4 className="font-heading text-xl md:text-2xl font-black mb-2 text-white leading-tight">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/90 leading-snug font-medium transition-colors duration-500 line-clamp-3">
                      {feature.descr}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export { FeaturesMarquee };
