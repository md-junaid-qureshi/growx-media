"use client";

import { trackEvent } from "@/lib/track";

export function CtaBand() {
  return (
    <div className="bg-brand-lime text-brand-darkText py-24 sm:py-28 overflow-hidden relative select-none">
      {/* Big Slowly Rotating X */}
      <span
        aria-hidden="true"
        className="absolute -right-16 -top-24 font-display font-bold text-[380px] sm:text-[520px] leading-none text-[#0D1F12]/[0.07] pointer-events-none animate-spinSlow select-none"
      >
        X
      </span>

      <div className="max-w-[1180px] mx-auto px-6 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 flex-wrap">
        <h2 className="font-display font-bold text-[44px] sm:text-[76px] lg:text-[110px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] max-w-[11ch]">
          Ready to grow with GrowX?
        </h2>

        <a
          href="#contact"
          onClick={() => trackEvent("whatsapp_click", { location: "cta" })}
          className="inline-flex items-center justify-center bg-brand-darkText text-white font-display font-semibold text-lg px-8 py-5 rounded-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(13,31,18,0.5)] focus-visible:outline-2 focus-visible:outline-brand-darkText w-fit"
        >
          Let’s talk
        </a>
      </div>
    </div>
  );
}
