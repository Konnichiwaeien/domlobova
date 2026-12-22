"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback, memo } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useInView } from "framer-motion";
import { Heart } from "lucide-react";
import Image, { getImageProps } from "next/image";

const MorphStyles = memo(() => (
  <style>{`
    @keyframes morph1 {
      0%   { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
      50%  { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
      100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    }
    @keyframes morph2 {
      0%   { border-radius: 40% 60% 60% 40% / 70% 30% 70% 30%; }
      50%  { border-radius: 70% 30% 40% 60% / 30% 70% 30% 70%; }
      100% { border-radius: 40% 60% 60% 40% / 70% 30% 70% 30%; }
    }
    @keyframes morph3 {
      0%   { border-radius: 70% 30% 30% 70% / 60% 40% 60% 40%; }
      50%  { border-radius: 30% 70% 70% 30% / 40% 60% 40% 60%; }
      100% { border-radius: 70% 30% 30% 70% / 60% 40% 60% 40%; }
    }
    @keyframes morph4 {
      0%   { border-radius: 40% 60% 70% 30% / 40% 40% 60% 50%; }
      50%  { border-radius: 60% 40% 50% 50% / 50% 50% 50% 60%; }
      100% { border-radius: 40% 60% 70% 30% / 40% 40% 60% 50%; }
    }
    @keyframes morph5 {
      0%   { border-radius: 50% 50% 40% 60% / 60% 40% 70% 30%; }
      50%  { border-radius: 40% 60% 50% 50% / 40% 60% 40% 60%; }
      100% { border-radius: 50% 50% 40% 60% / 60% 40% 70% 30%; }
    }

    @keyframes float-organic-1 {
      0%   { transform: translate3d(0, 0, 0) scale(1); }
      50%  { transform: translate3d(15px, -20px, 0) scale(1.03); }
      100% { transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes float-organic-2 {
      0%   { transform: translate3d(0, 0, 0) scale(1); }
      50%  { transform: translate3d(-20px, 15px, 0) scale(0.97); }
      100% { transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes float-organic-3 {
      0%   { transform: translate3d(0, 0, 0) scale(1); }
      50%  { transform: translate3d(12px, 18px, 0) scale(1.04); }
      100% { transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes float-organic-4 {
      0%   { transform: translate3d(0, 0, 0) scale(1); }
      50%  { transform: translate3d(-15px, -15px, 0) scale(0.98); }
      100% { transform: translate3d(0, 0, 0) scale(1); }
    }

    .blob-1 { animation: morph1 12s ease-in-out infinite, float-organic-1 16s ease-in-out infinite; will-change: border-radius, transform; }
    .blob-2 { animation: morph2 15s ease-in-out infinite reverse, float-organic-2 20s ease-in-out infinite; will-change: border-radius, transform; }
    .blob-3 { animation: morph3 10s ease-in-out infinite, float-organic-3 14s ease-in-out infinite; will-change: border-radius, transform; }
    .blob-4 { animation: morph2 14s ease-in-out infinite, float-organic-4 18s ease-in-out infinite; will-change: border-radius, transform; }
    .blob-5 { animation: morph4 11s ease-in-out infinite alternate, float-organic-1 15s ease-in-out infinite alternate; will-change: border-radius, transform; }
    .blob-6 { animation: morph5 13s ease-in-out infinite alternate-reverse, float-organic-2 17s ease-in-out infinite alternate-reverse; will-change: border-radius, transform; }
    .lenis-scrolling #hero { --portrait-morph: paused; }
    @media (prefers-reduced-motion: no-preference) {
      .hero-intro { animation: hero-intro .9s cubic-bezier(.22,1,.36,1) backwards; }
      .hero-portrait { animation: hero-portrait 1.6s cubic-bezier(.22,1,.36,1) backwards; }
    }
    @keyframes hero-intro { from { translate: 0 16px; } }
    @keyframes hero-portrait { from { scale: .82; } }
  `}</style>
));
MorphStyles.displayName = "MorphStyles";

interface HeroTransitionProps {
  titleTop?: string;
  titleBottom?: string;
  heroDescription?: string;
  heroPhotos?: { url: string }[];
}

const DEFAULT_IMAGES = [
  "/images/7.jpg",
  "/images/8.jpg",
  "/images/9.jpg",
  "/images/10.jpg",
  "/images/11.jpg",
  "/images/12.jpg",
  "/images/13.jpg",
];

// Individual blob — memoized to prevent re-renders when siblings change
const Blob = memo(({ blob, mouseX, mouseY, isHeroInView }: {
  blob: BlobData;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  isHeroInView: boolean;
}) => {
  const x = useTransform(mouseX, (v) => v * blob.mx);
  const y = useTransform(mouseY, (v) => v * blob.my);

  return (
    <div
      style={{
        position: "absolute",
        left: blob.cx,
        top: blob.cy,
        width: blob.w,
        height: blob.h,
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Outer element handles mouse-driven parallax */}
      <motion.div

        style={{
          animationDelay: blob.delay + "s",
          x,
          y,
          width: "100%",
          height: "100%",
          willChange: "transform",
        }}
        className="hero-portrait w-full h-full transform-gpu"
      >
        {/* Inner element handles CSS organic floating keyframes */}
        <div
          style={{
            width: "100%",
            height: "100%",
            animationPlayState: isHeroInView ? "var(--portrait-morph, running), running" : "paused",
          }}
          className={`relative w-full h-full shadow-2xl overflow-hidden transform-gpu ${blob.blobClass}`}
        >
          <Image src={blob.img} alt="" aria-hidden="true" fill sizes={blob.w} fetchPriority={blob.id <= 3 ? "high" : "auto"} className="object-cover scale-110" />
        </div>
      </motion.div>
    </div>
  );
});
Blob.displayName = "Blob";

// Static blob config — defined outside component to avoid recreation
const DESKTOP_BLOBS_CONFIG = [
  { id: 1, blobClass: "blob-1", imgIdx: 0, cx: "12vw", cy: "22vh", w: "27vw", h: "27vw", mx: -0.7, my: -0.5, delay: 0 },
  { id: 2, blobClass: "blob-4", imgIdx: 1, cx: "8vw", cy: "68vh", w: "25vw", h: "25vw", mx: -0.5, my: 0.6, delay: 0.2 },
  { id: 3, blobClass: "blob-2", imgIdx: 2, cx: "86vw", cy: "18vh", w: "24vw", h: "24vw", mx: 0.8, my: -0.6, delay: 0.1 },
  { id: 4, blobClass: "blob-3", imgIdx: 3, cx: "90vw", cy: "55vh", w: "18vw", h: "18vw", mx: 0.9, my: 0.3, delay: 0.25 },
  { id: 5, blobClass: "blob-6", imgIdx: 4, cx: "80vw", cy: "78vh", w: "26vw", h: "26vw", mx: 0.6, my: 0.7, delay: 0.15 },
  { id: 6, blobClass: "blob-5", imgIdx: 5, cx: "35vw", cy: "85vh", w: "20vw", h: "20vw", mx: -0.3, my: 0.8, delay: 0.35 },
  { id: 7, blobClass: "blob-3", imgIdx: 6, cx: "58vw", cy: "90vh", w: "14vw", h: "14vw", mx: 0.2, my: 0.9, delay: 0.4 },
] as const;

// Placeholder type for blob with resolved image
type BlobData = Omit<typeof DESKTOP_BLOBS_CONFIG[number], 'imgIdx'> & { img: string };

export const HeroTransition = ({
  titleTop,
  titleBottom,
  heroDescription,
  heroPhotos,
}: HeroTransitionProps) => {
  const [mobileSlide, setMobileSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { margin: "0px 0px -100px 0px" });

  // Motion values for mouse — update WITHOUT triggering React re-renders
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const images = useMemo(() => {
    if (!heroPhotos || heroPhotos.length === 0) return DEFAULT_IMAGES;
    // Use Strapi photos where available, fall back to local defaults for gaps
    return DEFAULT_IMAGES.map((def, i) => heroPhotos[i]?.url ?? def);
  }, [heroPhotos]);

  const mobileImage = useMemo(() => getImageProps({
    src: images[0], alt: "", fill: true, sizes: "80vw",
  }).props, [images]);

  // Resolve blob configs with actual image URLs
  const desktopBlobs = useMemo<BlobData[]>(
    () => DESKTOP_BLOBS_CONFIG.map(({ imgIdx, ...rest }) => ({ ...rest, img: images[imgIdx] })),
    [images]
  );

  const openDonation = useCallback(() => {
    window.dispatchEvent(new CustomEvent('open-donation-modal'));
  }, []);

  useEffect(() => {
    if (!isHeroInView || images.length < 2) return;
    const media = matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)");
    let timer: number | undefined;
    function update() {
      window.clearInterval(timer);
      if (media.matches && !document.hidden) {
        timer = window.setInterval(() => setMobileSlide(i => (i + 1) % images.length), 3500);
      }
    }
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [isHeroInView, images.length]);

  // Mouse handler — RAF-throttled, writes to MotionValues, zero re-renders
  const rafId = useRef<number>(0);
  useEffect(() => () => cancelAnimationFrame(rafId.current), []);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      mouseX.set((x / window.innerWidth - 0.5) * 24);
      mouseY.set((y / window.innerHeight - 0.5) * 24);
    });
  }, [mouseX, mouseY]);

  return (
    <>
      <link rel="preload" as="image" media="(max-width: 767px)"
        imageSrcSet={mobileImage.srcSet} imageSizes={mobileImage.sizes} fetchPriority="high" />
      <MorphStyles />

      <div
        ref={heroRef}
        id="hero"
        className="relative min-h-screen bg-[#FDFCF8] overflow-hidden"
        onMouseMove={handleMouseMove}
      >

        {/* ════════════════════════════════════════
            DESKTOP LAYOUT
            ════════════════════════════════════════ */}
        <div className="hidden md:flex h-screen items-center justify-center">

          {/* Desktop blobs */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {desktopBlobs.map((blob) => (
              <Blob key={blob.id} blob={blob} mouseX={mouseX} mouseY={mouseY} isHeroInView={isHeroInView} />
            ))}
          </div>

          {/* Desktop text */}
          <div
            className="hero-intro relative z-20 text-center max-w-xl px-4 pointer-events-none"
          >
            <h1 className="font-heading text-center flex flex-col items-center mb-6">
              {titleTop && (
                <span className="text-[9vw] xl:text-[100px] 2xl:text-[130px] font-black leading-none uppercase tracking-normal whitespace-nowrap text-[#1A1A1A]">
                  {titleTop}
                </span>
              )}
              {titleBottom && (
                <span className="text-[#E65C3D] italic font-bold text-[11vw] xl:text-[115px] 2xl:text-[140px] leading-none -mt-3 lg:-mt-5 tracking-tight whitespace-nowrap">
                  {titleBottom}
                </span>
              )}
            </h1>

            {heroDescription && (
              <p className="text-lg text-slate-800 font-medium max-w-lg mx-auto mb-10 pointer-events-auto leading-relaxed">
                {heroDescription}
              </p>
            )}

            <div className="pointer-events-auto flex justify-center">
              <button
                onClick={openDonation}
                className="px-10 py-5 bg-[#E65C3D] text-white rounded-full font-semibold hover:bg-[#cc492a] hover:scale-[1.02] hover:shadow-2xl hover:shadow-brand-orange/20 active:scale-[0.98] transition-all duration-300 flex items-center gap-3 group shadow-xl cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30"
              >
                <Heart size={18} className="fill-white group-hover:scale-110 transition-transform duration-300" />
                ПОМОЧЬ
              </button>
            </div>
          </div>
        </div>


        {/* ════════════════════════════════════════
            MOBILE LAYOUT
            Photo blob on top, text below — clean vertical stack
            ════════════════════════════════════════ */}
        <div className="md:hidden flex flex-col items-center justify-start h-full px-6 gap-5 pt-28">

          {/* Featured photo blob — auto-sliding */}
          <div
            className="blob-1 overflow-hidden shadow-2xl shrink-0 relative transform-gpu"
            style={{ width: "74vw", height: "74vw", willChange: "transform", animationPlayState: isHeroInView ? "var(--portrait-morph, running), running" : "paused" }}
          >
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={mobileSlide}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1.1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={images[mobileSlide]}
                  alt=""
                  aria-hidden="true"
                  fill
                  fetchPriority="high"
                  sizes="80vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text block */}
          <div
            className="hero-intro text-center"
          >
            <h1 className="font-heading text-center flex flex-col items-center mb-4">
              {titleTop && (
                <span className="text-[12vw] font-black leading-none uppercase text-[#1A1A1A]">
                  {titleTop}
                </span>
              )}
              {titleBottom && (
                <span className="text-[#E65C3D] italic font-bold text-[13.5vw] leading-none -mt-1 tracking-tight">
                  {titleBottom}
                </span>
              )}
            </h1>

            {heroDescription && (
              <p className="text-sm text-slate-800 font-medium max-w-xs mx-auto mb-6 leading-relaxed">
                {heroDescription}
              </p>
            )}

            <div className="flex flex-col items-center justify-center gap-3 pb-8">
              <button
                onClick={openDonation}
                className="w-full sm:w-auto px-8 py-4 bg-[#E65C3D] text-white rounded-full font-semibold hover:bg-[#cc492a] hover:scale-[1.02] hover:shadow-2xl hover:shadow-brand-orange/20 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30"
              >
                <Heart size={16} className="fill-white" />
                ПОМОЧЬ
              </button>
            </div>
          </div>
        </div>

      </div>

    </>
  );
};
