"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const FormDonation = lazy(() =>
  import("../../components/form-donation").then(mod => ({ default: mod.FormDonation }))
);

interface CampaignFormProps {
  id: string;
  name?: string;
}

export function CampaignForm({ id, name }: CampaignFormProps) {
  const block = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = block.current;
    if (!element || ready) return;
    const load = () => setReady(true);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) load();
    }, { rootMargin: "96px 0px" });
    observer.observe(element);
    window.addEventListener("scroll", load, { once: true, passive: true });
    window.addEventListener("keydown", load, { once: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", load);
      window.removeEventListener("keydown", load);
    };
  }, [ready]);

  const placeholder = (
    <div aria-busy="true" className="h-[900px] md:h-[880px] rounded-2xl md:rounded-[3rem] bg-white pt-8 md:pt-10 shadow-2xl shadow-brand-brown/10">
      <h2 className="font-heading font-black text-brand-brown text-center text-2xl md:text-3xl leading-tight">
        Поддержать сбор
      </h2>
    </div>
  );

  return (
    <div ref={block}>
      <Suspense fallback={placeholder}>
        {ready ? (
          <FormDonation
            initialCampaignId={id}
            initialCampaignTitle={name}
            isSidebar
            title="Поддержать сбор"
            className="shadow-2xl shadow-brand-brown/10"
          />
        ) : placeholder}
      </Suspense>
    </div>
  );
}
