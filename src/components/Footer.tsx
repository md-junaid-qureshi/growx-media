"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { MSME_BADGE_TEXT, SITE_DOMAIN, SITE_URL, siteConfig, isValidProfileUrl } from "@/lib/site";
import { trackEvent } from "@/lib/track";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from "./SocialIcons";

const serviceLinks = [
  { label: "Websites", serviceValue: "Website Development" },
  { label: "Branding", serviceValue: "Graphic Design & Branding" },
  { label: "Video editing", serviceValue: "Video Editing" },
  { label: "Shoots", serviceValue: "Videography & Photography" },
  { label: "Social media", serviceValue: "Social Media Management" },
  { label: "Ads", serviceValue: "Digital Marketing & Ads" },
  { label: "SEO", serviceValue: "SEO & Online Presence" },
  { label: "Lead generation", serviceValue: "Lead Generation & Growth" },
];

const exploreLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const whatsappHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
  siteConfig.defaultWhatsappMessage
)}`;

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();

  const socialLinks = [
    { name: "Instagram", url: siteConfig.socials.instagram, icon: InstagramIcon },
    { name: "Facebook", url: siteConfig.socials.facebook, icon: FacebookIcon },
    { name: "LinkedIn", url: siteConfig.socials.linkedin, icon: LinkedInIcon },
    { name: "YouTube", url: siteConfig.socials.youtube, icon: YouTubeIcon },
    { name: "X", url: siteConfig.socials.x, icon: XIcon },
  ].filter((item) => isValidProfileUrl(item.url));

  const handleServiceClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceValue: string
  ) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-growx-service", {
          detail: { service: serviceValue },
        })
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  const colInitial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 };
  const colAnimate =
    shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-brand-forest text-white pt-[96px] pb-[40px]"
    >
      {/* 1px Top Edge Line fading lime to transparent, draws left to right */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{
          background:
            "linear-gradient(90deg, #B7EF5C 0%, rgba(183, 239, 92, 0) 100%)",
        }}
        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        animate={shouldReduceMotion || isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 1, ease: [0.22, 1, 0.36, 1] }
        }
      />

      {/* Subtle Decorative X SVG Mark in bottom-right */}
      <svg
        aria-hidden="true"
        width={380}
        height={380}
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none select-none absolute -right-14 -bottom-16 w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] opacity-[0.06]"
      >
        <defs>
          <linearGradient
            id="footer-x-grad-1"
            gradientUnits="userSpaceOnUse"
            x1="20"
            y1="20"
            x2="380"
            y2="380"
          >
            <stop offset="0%" stopColor="#B7EF5C" stopOpacity="1" />
            <stop offset="100%" stopColor="#B7EF5C" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="footer-x-grad-2"
            gradientUnits="userSpaceOnUse"
            x1="380"
            y1="20"
            x2="20"
            y2="380"
          >
            <stop offset="0%" stopColor="#B7EF5C" stopOpacity="1" />
            <stop offset="100%" stopColor="#B7EF5C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M20 20L380 380"
          stroke="url(#footer-x-grad-1)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={
            shouldReduceMotion || isInView ? { pathLength: 1 } : { pathLength: 0 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
          }
        />
        <motion.path
          d="M380 20L20 380"
          stroke="url(#footer-x-grad-2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={
            shouldReduceMotion || isInView ? { pathLength: 1 } : { pathLength: 0 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </svg>

      <div className="relative z-10 max-w-[1180px] mx-auto px-6">
        {/* Row 1: 4 Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 min-[560px]:gap-x-10 min-[560px]:gap-y-12 min-[1000px]:grid-cols-[1.6fr_1fr_0.8fr_1.2fr] min-[1000px]:gap-[56px]">
          {/* Column 1: Brand */}
          <motion.div
            className="col-span-full min-[1000px]:col-span-1"
            initial={colInitial}
            animate={colAnimate}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <Link
              href="#top"
              className="inline-block mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded"
              aria-label="GrowX Media Home"
            >
              <Image
                src="/assets/growxmedia-logo.png"
                alt="GrowX Media"
                width={150}
                height={62}
                className="h-[46px] w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="font-sans text-[16px] leading-[1.55] font-medium text-white max-w-[30ch] [text-wrap:pretty]">
              Creative ideas. Digital growth.
              <br />
              <span className="text-brand-lime">Possibilities without limits.</span>
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-sans font-medium text-white/90 [font-variant-numeric:tabular-nums_lining-nums]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-brand-lime" aria-hidden="true" />
              <span>{MSME_BADGE_TEXT}</span>
            </div>

            <p className="mt-4 font-sans font-normal text-[14px] leading-[1.65] text-white/65 max-w-[34ch] [text-wrap:pretty]">
              A creative and digital marketing agency founded by Nitin Tailor, partnering
              with brands Pan India.
            </p>
          </motion.div>

          {/* Column 2: Services */}
          <motion.div
            initial={colInitial}
            animate={colAnimate}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.09, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <h3 className="font-display font-semibold text-[13px] leading-[1.15] tracking-[-0.015em] text-white/50 mb-4">
              Services
            </h3>
            <ul className="flex flex-col items-start">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href="#contact"
                    onClick={(e) => handleServiceClick(e, item.serviceValue)}
                    className="group relative inline-block py-[6px] font-sans font-normal text-[15px] leading-[1.4] text-white/85 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 bottom-[4px] h-px w-full bg-brand-lime origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Explore */}
          <motion.div
            initial={colInitial}
            animate={colAnimate}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <h3 className="font-display font-semibold text-[13px] leading-[1.15] tracking-[-0.015em] text-white/50 mb-4">
              Explore
            </h3>
            <ul className="flex flex-col items-start">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group relative inline-block py-[6px] font-sans font-normal text-[15px] leading-[1.4] text-white/85 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 bottom-[4px] h-px w-full bg-brand-lime origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Talk to us */}
          <motion.div
            className="col-span-full min-[1000px]:col-span-1 flex flex-col items-start"
            initial={colInitial}
            animate={colAnimate}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.27, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <h3 className="font-display font-semibold text-[13px] leading-[1.15] tracking-[-0.015em] text-white/50 mb-4">
              Talk to us
            </h3>

            <a
              href={`tel:+${siteConfig.phoneRaw}`}
              className="group relative inline-block font-display text-[20px] font-semibold [font-variant-numeric:tabular-nums_lining-nums] leading-snug text-white tracking-tight focus-visible:outline-none"
            >
              <span>{siteConfig.phone}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 -bottom-0.5 h-px w-full bg-brand-lime origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-brand-lime text-brand-forest font-display font-semibold text-[14px] leading-none px-5 py-3 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
            >
              <svg
                viewBox="0 0 24 24"
                width={16}
                height={16}
                fill="currentColor"
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              >
                <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.2.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.4 0 .1 0 .7-.2 1.2Z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>

            <div className="mt-5 space-y-1 font-sans font-normal text-[14px] leading-[1.65] text-white/65">
              <p>
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  {SITE_DOMAIN}
                </a>
              </p>
              <p>Working across Pan India</p>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-lime hover:text-brand-forest text-white flex items-center justify-center transition-colors"
                      aria-label={`GrowX Media on ${social.name}`}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        {/* Row 2: Hairline Divider & Bottom Bar */}
        <div className="mt-14 pt-7 border-t border-white/[0.12] flex flex-col min-[560px]:flex-row justify-between items-start min-[560px]:items-center gap-4">
          <p className="font-sans font-medium text-[13px] text-white/50">
            © 2026 GrowX Media · Founded by Nitin Tailor · India
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-10 h-10 rounded-full bg-brand-lime text-brand-forest font-display font-semibold inline-flex items-center justify-center transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              width={16}
              height={16}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
