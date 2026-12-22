"use client";

import styles from "./progress.module.css";
import { Reveal } from "../../ui/reveal";

import { useRef, useState, useSyncExternalStore, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Heart, HeartHandshake, Sparkles, RefreshCw, Hand } from "lucide-react";
import { MagneticButton } from "../../ui/magnetic-button";
import { AnimatedCounter } from "../../ui/animated-counter";
import { renderHighlightedTitle } from "../../../utils/text-parser";
import { DonationRecord } from "../../../services/donation.service";

interface ElegantProgressProps {
  title?: string;
  descr?: string;
  partners?: { // Assuming 'partners' is the prop name passed from page.tsx containing campaigns
    id: number;
    name?: string;
    descr?: string;
    current?: number;
    goal?: number;
    active?: boolean;
    primary?: boolean;
    documentId?: string;
    slug?: string;
  }[];
  recentDonations?: DonationRecord[];
}

const subscribe = () => () => {};

const getTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds} сек назад`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} мин назад`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} ч назад`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} дн назад`;
};

const getDonorIcon = (idx: number) => {
  const icons = ["☀️", "✨", "🤍", "🕊️", "🌟", "🌷", "🤝", "💡", "🌱"];
  return icons[idx % icons.length];
};

const ElegantProgress = ({ title, descr, partners, recentDonations = [] }: ElegantProgressProps) => {
  // Find primary active campaign
  const primaryCampaign = partners?.find((c) => c.active && c.primary) || null;


  const goal = Number(primaryCampaign?.goal) || 0;
  const current = Number(primaryCampaign?.current) || 0;
  
  // Prevent division by zero or NaN for progress percent
  const percent = goal > 0 ? Math.min((current / goal) * 100, 100) : (current > 0 ? 100 : 0);
  
  const progressRef = useRef(null);
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useInView(sectionRef);
  const isProgressInView = useInView(progressRef, { once: true, margin: "-80px" });

  // Client-only rendering for relative time to avoid hydration mismatch
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!visible || !recentDonations.length) return;
    const interval = setInterval(() => setTick((t) => t + 1), 30_000);
    return () => clearInterval(interval);
  }, [visible, recentDonations.length]);

  return (
    <section ref={sectionRef} id="campaigns" className="relative z-30 bg-white pt-16 md:pt-24 lg:pt-28 pb-8 md:pb-12">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
        
        {/* Section Heading */}
        <Reveal stage="heading" className="mb-8 md:mb-12 lg:mb-16 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10 xl:gap-6">
          <div className="max-w-2xl text-left">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black text-brand-brown tracking-tighter leading-[0.9] uppercase">
              {renderHighlightedTitle(title || "ПОДАРИТЬ *НАДЕЖДУ*")}
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg lg:text-xl text-brand-brown-light font-medium leading-relaxed">
              {descr || "Каждый ваш перевод — это кирпичик в строительстве большого и теплого дома."}
            </p>
          </div>
        </Reveal>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Progress Block */}
          <Reveal
            className="lg:col-span-8 overflow-hidden rounded-2xl md:rounded-[3rem] bg-brand-cream hover:bg-[#F8F3EA] text-brand-brown p-5 md:p-8 lg:px-14 lg:py-12 relative flex flex-col justify-between group shadow-2xl shadow-brand-brown/10 border border-brand-brown/5 hover:border-brand-orange/20 transition-colors duration-300"
          >
            <div className={`${styles.glow} absolute -top-32 -right-32 w-96 h-96 bg-brand-orange pointer-events-none`} />
            <div className={`${styles.glow} absolute -bottom-32 -left-32 w-96 h-96 bg-brand-yellow/50 pointer-events-none`} />

            <div ref={progressRef} className="relative z-10 flex flex-col h-full justify-between">
              <div>
                {/* Expressive Heading */}
                <div className="flex flex-col gap-3 mb-8">
                  <div className="flex items-center gap-2.5 bg-brand-orange/10 border border-brand-orange/20 rounded-full px-5 py-2.5 shadow-sm shadow-brand-orange/5 w-fit">
                    <Sparkles className="w-4 h-4 text-brand-orange" />
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange">
                      Основной сбор
                    </span>
                  </div>
                  <h3 className="font-heading text-xl md:text-3xl font-black uppercase tracking-wide text-brand-brown hover:text-brand-orange transition-colors">
                    {primaryCampaign ? (
                      <Link href={`/campaigns/${primaryCampaign.slug || primaryCampaign.documentId || primaryCampaign.id}`} className="block">
                        {primaryCampaign.name}
                      </Link>
                    ) : (
                      "Спецпитание для подопечных"
                    )}
                  </h3>
                </div>
                
                <div className="flex flex-col mb-6 md:mb-12 relative z-10">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-2">Собрано</span>
                  <div className="whitespace-nowrap leading-none">
                    <AnimatedCounter
                      target={current}
                      reserveIntegerWidth
                      duration={2.5}
                      className="font-heading lining-nums tabular-nums text-[13vw] sm:text-7xl md:text-8xl lg:text-9xl font-black text-brand-brown tracking-tighter drop-shadow-sm align-baseline"
                    />
                    <span className="font-heading text-[8vw] sm:text-5xl md:text-6xl lg:text-7xl font-medium text-brand-orange opacity-90 drop-shadow-sm ml-1 md:ml-3 align-baseline">
                      ₽
                    </span>
                  </div>
                  <div className="mt-3 md:mt-4 flex items-center gap-3">
                    <div className="h-px flex-1 bg-brand-brown/10"></div>
                    <span className="text-base md:text-xl font-bold text-brand-brown-light whitespace-nowrap">
                    {goal > 0 ? (
                      <>
                        из цели{" "}
                        <AnimatedCounter
                          target={goal}
                          reserveIntegerWidth
                          duration={2.2}
                          className="font-medium"
                        />
                        {" "}₽
                      </>
                    ) : (
                      "без фиксированной цели"
                    )}
                  </span>
                    <div className="h-px flex-1 bg-brand-brown/10"></div>
                  </div>
                </div>
              </div>

              <div>
                {/* Thick Progress Bar */}
                <div className="relative h-14 md:h-16 lg:h-20 w-full transform-gpu overflow-hidden rounded-full bg-white border border-brand-brown/5 p-1.5 md:p-2 shadow-inner">
                  <motion.div
                    style={{ width: `${percent}%`, transformOrigin: "left", willChange: visible ? "transform" : undefined }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isProgressInView ? 1 : 0 }}
                    transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    className={`${styles.fill} relative h-full rounded-full flex items-center justify-end px-4 overflow-hidden shadow-lg shadow-brand-orange/20`}
                  >
                    <div
                      className={`${styles.highlight} progress-shimmer absolute inset-y-0 w-full pointer-events-none transform-gpu`}
                      style={{ animationPlayState: visible ? "running" : "paused" }}
                    />
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={isProgressInView ? { opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 2.2 }}
                      className="text-white font-black text-sm md:text-base drop-shadow-md z-10 relative"
                    >
                      {Math.round(percent)}%
                    </motion.span>
                  </motion.div>
                </div>
                
                <div className="mt-8 flex flex-col md:flex-row gap-6 items-center justify-between">
                  <div className="text-brand-brown/80 text-sm font-bold uppercase tracking-widest leading-relaxed">
                    <HeartHandshake className="inline-block w-4 h-4 mb-1 mr-2 text-brand-orange" />
                    {primaryCampaign?.descr || "Собранная сумма позволит нам непрерывно оказывать помощь."}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                    {primaryCampaign && (
                      <Link
                        href={`/campaigns/${primaryCampaign.slug || primaryCampaign.documentId || primaryCampaign.id}`}
                        className="w-full sm:w-auto bg-white border border-brand-brown/10 hover:border-brand-orange text-brand-brown hover:text-brand-orange transition-all duration-300 rounded-full px-8 py-4.5 text-sm md:text-base font-bold uppercase tracking-widest flex items-center justify-center gap-2 group shrink-0 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Подробнее
                      </Link>
                    )}
                    <MagneticButton
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent('open-donation-modal', {
                            detail: primaryCampaign ? {
                              campaignId: primaryCampaign.documentId || String(primaryCampaign.id),
                              campaignTitle: primaryCampaign.name
                            } : undefined
                          })
                        );
                      }}
                      className="w-full sm:w-auto bg-brand-orange hover:bg-white hover:text-brand-orange text-white transition-all duration-300 rounded-full px-8 py-5 text-sm md:text-base font-bold uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 group shrink-0 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Помочь <Heart className="w-5 h-5 group-hover:scale-110 transition-transform fill-current" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Recent Donations Block */}
          <div className="lg:col-span-4 relative min-h-[350px] md:min-h-[450px] lg:min-h-0">
            <Reveal stage="aside"
              className="absolute inset-0 rounded-2xl md:rounded-[3rem] bg-white hover:bg-[#FAF8F5] border border-brand-brown/5 hover:border-brand-orange/20 shadow-[0_20px_60px_rgba(74,63,53,0.05)] p-5 md:p-8 lg:p-10 flex flex-col overflow-hidden transition-colors duration-300 group/card"
            >
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-brand-cream relative z-10 shrink-0">
              <div className="flex items-center gap-3">
                <HeartHandshake className="text-brand-orange w-6 h-6 md:w-8 md:h-8" strokeWidth={1.5} />
                <h3 className="font-heading text-xl md:text-2xl lg:text-3xl font-black text-brand-brown">Нас поддержали</h3>
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden relative z-10 -mx-2 px-2">
              <div className="edge-fade absolute top-0 left-0 right-0 h-4 bg-white group-hover/card:bg-[#FAF8F5] pointer-events-none z-10 transition-colors duration-300" />
              <div className="edge-fade absolute bottom-0 left-0 right-0 h-16 -scale-y-100 bg-white group-hover/card:bg-[#FAF8F5] pointer-events-none z-10 transition-colors duration-300" />
              
              <div data-lenis-prevent="true" className="h-full overflow-y-auto space-y-4 pr-3 scrollbar-thin scrollbar-thumb-brand-cream scrollbar-track-transparent">
                  {recentDonations.length > 0 ? recentDonations.map((donation, idx) => (
                    <div 
                      key={donation.id}
                      className="group flex flex-col gap-2 p-4 rounded-2xl transition-colors duration-300"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-xl shadow-sm border border-brand-brown/5 group-hover:-rotate-6 transition-transform">
                            {getDonorIcon(idx)}
                          </div>
                          <div>
                            <div className="flex flex-col items-start gap-1 pb-1">
                              {donation.isRecurring ? (
                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase text-brand-orange bg-brand-orange/10 px-1.5 py-0.5 rounded-sm w-fit">
                                  <RefreshCw className="w-2.5 h-2.5" /> Регулярно
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase text-brand-brown/40 bg-brand-brown/5 px-1.5 py-0.5 rounded-sm w-fit">
                                  <Hand className="w-2.5 h-2.5" /> Разово
                                </span>
                              )}
                              <div className="font-bold text-brand-brown text-base leading-none">
                                {donation.isAnonymous ? "Аноним" : (donation.donorName || "Аноним")}
                              </div>
                            </div>
                            <div className="text-[10px] text-brand-brown-light font-bold uppercase tracking-widest mt-0.5">
                              {mounted ? getTimeAgo(donation.createdAt) : "Недавно"}
                            </div>
                          </div>
                        </div>
                        <div className="font-heading lining-nums font-black text-xl text-brand-orange tracking-tight flex items-baseline gap-1">
                          +{Number(donation.amount).toLocaleString("ru-RU")}
                          <span className="text-[0.8em]">₽</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center text-brand-brown/50 text-sm font-medium py-10">
                      Пока нет пожертвований
                    </div>
                  )}
                {/* Spacer for bottom blur */}
                <div className="h-12 w-full" />
              </div>
            </div>
            
            <button className="hidden mt-4 w-full py-4 rounded-xl text-brand-brown-light font-bold uppercase tracking-widest text-xs hover:text-brand-orange hover:bg-brand-orange/5 transition-colors duration-300 border border-brand-cream group relative z-10">
              Смотреть все <span className="inline-block group-hover:translate-x-1 transition-transform ml-1">→</span>
            </button>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export { ElegantProgress };
