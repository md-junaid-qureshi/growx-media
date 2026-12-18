"use client";

import { motion } from "framer-motion";
import { trackEvent } from "@/lib/track";

interface ServiceTile {
  svc: string;
  title: string;
  desc: string;
  cta: string;
  span2: boolean;
  colorClass: string;
  svg: React.ReactNode;
}

const tiles: ServiceTile[] = [
  {
    svc: "Website Development",
    title: "Websites",
    desc: "Fast, good-looking sites that turn visitors into enquiries.",
    cta: "Ask about this on WhatsApp",
    span2: true,
    colorClass: "bg-brand-deepForest text-white border-transparent",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <rect x="8" y="18" width="84" height="64" rx="8" />
        <path d="M8 34h84M20 26h.1M30 26h.1M22 48h30M22 58h20" />
        <rect x="60" y="46" width="24" height="26" rx="4" />
      </svg>
    ),
  },
  {
    svc: "Graphic Design & Branding",
    title: "Branding",
    desc: "Logos and visuals people remember.",
    cta: "Ask on WhatsApp",
    span2: false,
    colorClass: "bg-brand-lime text-brand-darkText border-transparent",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <circle cx="38" cy="42" r="26" />
        <circle cx="62" cy="42" r="26" />
        <circle cx="50" cy="64" r="26" />
      </svg>
    ),
  },
  {
    svc: "Video Editing",
    title: "Video editing",
    desc: "Reels and promos that hold attention.",
    cta: "Ask on WhatsApp",
    span2: false,
    colorClass: "bg-white text-brand-darkText border-brand-border",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <circle cx="50" cy="50" r="38" />
        <path d="M42 33l26 17-26 17z" />
      </svg>
    ),
  },
  {
    svc: "Videography & Photography",
    title: "Shoots",
    desc: "Product, event and brand films and photos.",
    cta: "Ask on WhatsApp",
    span2: false,
    colorClass: "bg-brand-green text-white border-transparent",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="24" />
        <circle cx="50" cy="50" r="9" />
      </svg>
    ),
  },
  {
    svc: "Social Media Management",
    title: "Social media",
    desc: "A steady, on-brand presence.",
    cta: "Ask on WhatsApp",
    span2: false,
    colorClass: "bg-white text-brand-darkText border-brand-border",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <rect x="10" y="10" width="38" height="38" rx="8" />
        <rect x="52" y="10" width="38" height="38" rx="8" />
        <rect x="10" y="52" width="38" height="38" rx="8" />
        <rect x="52" y="52" width="38" height="38" rx="19" />
      </svg>
    ),
  },
  {
    svc: "Digital Marketing & Ads",
    title: "Ads that pay back",
    desc: "Meta and Google campaigns built around enquiries, not just clicks.",
    cta: "Ask about ads on WhatsApp",
    span2: true,
    colorClass: "bg-brand-lime text-brand-darkText border-transparent",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current" width={92} height={92}>
        <path d="M12 86V60M36 86V44M60 86V30M84 86V12" strokeWidth="9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    svc: "SEO & Online Presence",
    title: "Get found on Google",
    desc: "Local and on-page SEO so customers find you first.",
    cta: "Ask about SEO on WhatsApp",
    span2: true,
    colorClass: "bg-brand-deepForest text-white border-transparent",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current" width={92} height={92}>
        <circle cx="42" cy="42" r="28" strokeWidth="1.6" />
        <path d="M63 63l26 26" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    svc: "Lead Generation & Growth",
    title: "Lead generation",
    desc: "Landing pages and funnels that bring real enquiries.",
    cta: "Ask on WhatsApp",
    span2: true,
    colorClass: "bg-white text-brand-darkText border-brand-border",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[92px] h-[92px] shrink-0 fill-none stroke-current stroke-[1.6]" width={92} height={92}>
        <path d="M8 14h84L58 54v30l-16 -8V54z" />
      </svg>
    ),
  },
];

export function Services() {
  const handleSelectService = (svcName: string) => {
    trackEvent("service_select", { service: svcName });
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-growx-service", {
          detail: { service: svcName },
        })
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="services" className="pt-10 pb-28">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.04] tracking-display text-brand-darkText">
          One partner for<br />
          everything your brand needs.
        </h2>

        {/* Bento Grid (8 tiles: 2/1/1, 1/1/2, 2/2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-14">
          {tiles.map((tile, i) => (
            <motion.a
              key={tile.svc}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSelectService(tile.svc);
              }}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.08,
                ease: [0.2, 0.9, 0.3, 1],
              }}
              className={`relative overflow-hidden min-h-[230px] p-7 border flex flex-col justify-end group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_40px_-24px_rgba(10,59,24,0.5)] cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-green ${tile.span2 ? "lg:col-span-2 rounded-[34px]" : "col-span-1 rounded-[20px]"
                } ${tile.colorClass}`}
            >
              {/* Animated Floating SVG Icon */}
              <div className="absolute right-5 top-5 opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.3,1)] group-hover:rotate-[10deg] group-hover:scale-110 pointer-events-none">
                {tile.svg}
              </div>

              {/* Title & One-line Description */}
              <h3 className="font-display font-bold text-2xl relative z-10">
                {tile.title}
              </h3>
              <p className="text-[14.5px] opacity-75 mt-1.5 max-w-[30ch] relative z-10 leading-snug">
                {tile.desc}
              </p>

              {/* Reveal-on-hover CTA */}
              <em className="not-italic font-semibold text-sm mt-3.5 relative z-10 max-h-0 opacity-0 group-hover:max-h-8 group-hover:opacity-100 transition-all duration-300 overflow-hidden inline-flex items-center gap-1.5">
                <span>{tile.cta}</span>
                <span>→</span>
              </em>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
