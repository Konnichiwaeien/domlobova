"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";

const FormDonation = dynamic(() => import("../../form-donation").then(mod => mod.FormDonation));

const DonationBlock = () => {
  const section = useRef<HTMLElement>(null);
  const near = useInView(section, { once: true, margin: "900px 0px" });
  return (
    <section ref={section} id="donate" className="relative py-16 md:py-24 lg:py-28 overflow-hidden bg-[#F9F8F6] content-auto">
      <div className="mx-auto max-w-[1300px] px-5 md:px-8">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black text-brand-brown tracking-tighter">
            ВРЕМЯ <span className="text-brand-orange italic">ПОМОГАТЬ</span>
          </h2>
        </div>

        <div className="min-h-[550px]">
          {near && <FormDonation />}
        </div>
      </div>
    </section>
  );
};

export { DonationBlock };
