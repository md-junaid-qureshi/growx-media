"use client";

import { trackEvent } from "@/lib/track";
import { siteConfig } from "@/lib/site";

export function WhatsAppFloat() {
  const handleClick = () => {
    trackEvent("whatsapp_click", { location: "float" });
  };

  const whatsappHref = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
    "Hi GrowX Media, I'd like to talk about a project."
  )}`;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="WhatsApp us"
      className="fixed right-5 bottom-[calc(env(safe-area-inset-bottom,0px)+18px)] z-40 bg-[#128c4a] hover:bg-[#0f7a3f] text-white font-display font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full flex items-center gap-2.5 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105 active:scale-95 select-none"
    >
      <span
        className="wa-pulse-dot inline-flex items-center justify-center w-2.5 h-2.5"
        aria-hidden="true"
      />
      <span>WhatsApp us</span>
    </a>
  );
}
