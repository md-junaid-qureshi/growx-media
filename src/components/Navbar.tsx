"use client";

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { trackEvent } from "@/lib/track";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Work", href: "#work", id: "work" },
  { name: "Process", href: "#process", id: "process" },
  { name: "FAQ", href: "#faq", id: "faq" },
];

function WhatsAppIcon({ className = "w-[18px] h-[18px] shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.2.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.4 0 .1 0 .7-.2 1.2Z" />
    </svg>
  );
}

interface PillMetrics {
  left: number;
  width: number;
  visible: boolean;
  instantPosition: boolean;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pillMetrics, setPillMetrics] = useState<PillMetrics>({
    left: 0,
    width: 0,
    visible: false,
    instantPosition: true,
  });

  const shouldReduceMotion = useReducedMotion();
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const wasPillVisibleRef = useRef(false);

  const currentHighlightId = hoveredId !== null ? hoveredId : activeId;

  const updatePillForId = useCallback((targetId: string | null) => {
    if (!targetId) {
      wasPillVisibleRef.current = false;
      setPillMetrics((prev) =>
        prev.visible ? { ...prev, visible: false } : prev
      );
      return;
    }

    const el = linkRefs.current[targetId];
    if (!el) return;

    const nextLeft = el.offsetLeft;
    const nextWidth = el.offsetWidth;
    const shouldSnapPosition = !wasPillVisibleRef.current;
    wasPillVisibleRef.current = true;

    setPillMetrics({
      left: nextLeft,
      width: nextWidth,
      visible: true,
      instantPosition: shouldSnapPosition,
    });
  }, []);

  useLayoutEffect(() => {
    updatePillForId(currentHighlightId);
  }, [currentHighlightId, updatePillForId]);

  useEffect(() => {
    const handlePillResize = () => updatePillForId(currentHighlightId);
    window.addEventListener("resize", handlePillResize, { passive: true });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(handlePillResize).catch(() => {});
    }
    return () => window.removeEventListener("resize", handlePillResize);
  }, [currentHighlightId, updatePillForId]);

  // Cached section positions + rAF passive scroll (zero getBoundingClientRect() layout reads during scroll)
  useEffect(() => {
    let rafId: number | null = null;
    let ranges: { id: string; top: number; bottom: number }[] = [];

    const measureSections = () => {
      const scrollTop = window.scrollY;
      ranges = navLinks
        .map((link) => {
          const el = document.getElementById(link.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollTop;
          return { id: link.id, top, bottom: top + rect.height };
        })
        .filter((item): item is { id: string; top: number; bottom: number } => item !== null);
    };

    const updateOnScroll = () => {
      rafId = null;
      const y = window.scrollY;
      const nextScrolled = y > 40;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const probeY = y + window.innerHeight * 0.45;
      let matchedId: string | null = null;
      for (const r of ranges) {
        if (probeY >= r.top && probeY <= r.bottom) {
          matchedId = r.id;
          break;
        }
      }
      setActiveId((prev) => (prev === matchedId ? prev : matchedId));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    const handleResize = () => {
      measureSections();
      updateOnScroll();
    };

    measureSections();
    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Handle drawer body scroll lock, Escape key, and focus trap
  useEffect(() => {
    if (!drawerOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        hamburgerRef.current?.focus();
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const handleWhatsAppClick = () => {
    try {
      trackEvent("whatsapp_click", { location: "nav" });
    } catch {
      // trackEvent unavailable
    }
  };

  const whatsappUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    siteConfig.defaultWhatsappMessage
  )}`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full pt-3 px-3.5 pb-0 pointer-events-none">
        <div
          className={`nav-enter pointer-events-auto mx-auto flex items-center justify-between rounded-full border border-[rgba(13,31,18,0.12)] pl-4 sm:pl-[26px] pr-2 transition-[max-width,height,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled
            ? "max-w-[920px] h-[62px] bg-white shadow-[0_14px_32px_-14px_rgba(10,59,24,0.32)]"
            : "max-w-[1120px] h-[68px] bg-white/95 shadow-[0_8px_22px_-14px_rgba(10,59,24,0.22)]"
            }`}
        >
          {/* Logo on Left */}
          <Link
            href="#top"
            className="flex items-center transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-brand-green rounded-lg"
            aria-label="GrowX Media home"
          >
            <div className="relative h-10 sm:h-11 w-32 sm:w-36 flex items-center">
              <Image
                src="/assets/growxmedia-logo.png"
                alt="GrowX Media"
                width={140}
                height={58}
                priority
                className="h-full w-auto object-contain select-none"
              />
            </div>
          </Link>

          {/* Desktop Links (820px and above) with GPU-composited sliding pill */}
          <nav
            className="relative hidden min-[820px]:flex items-center gap-[2px] font-medium text-[15px]"
            onMouseLeave={() => setHoveredId(null)}
            aria-label="Main Navigation"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-[#B7EF5C] shadow-xs will-change-transform ${
                pillMetrics.instantPosition || shouldReduceMotion
                  ? "transition-opacity duration-150 ease-out"
                  : "transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{
                width: pillMetrics.width,
                transform: `translate3d(${pillMetrics.left}px, 0, 0)`,
                opacity: pillMetrics.visible ? 1 : 0,
              }}
            />

            {navLinks.map((link) => {
              const isHighlighted = currentHighlightId === link.id;

              return (
                <a
                  key={link.name}
                  ref={(el) => {
                    linkRefs.current[link.id] = el;
                  }}
                  href={link.href}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onFocus={() => setHoveredId(link.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`relative z-10 py-[9px] px-[17px] rounded-full text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brand-green ${
                    isHighlighted
                      ? "text-[#0D1F12] font-semibold"
                      : "text-brand-darkText/80 hover:text-brand-darkText font-medium"
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA (820px and above) */}
          <div className="hidden min-[820px]:flex items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="group inline-flex items-center gap-2 bg-[#0A3B18] text-white font-semibold text-sm px-[18px] py-[11px] rounded-full transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(10,59,24,0.6)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-brand-green"
            >
              <WhatsAppIcon className="w-[18px] h-[18px] shrink-0 text-[#B7EF5C] transition-transform duration-200 group-hover:scale-110" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Right Bar (<820px): Compact WhatsApp Button + Hamburger */}
          <div className="flex min-[820px]:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-1.5 bg-[#0A3B18] text-white font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-full transition-transform active:scale-95 shadow-sm"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#B7EF5C]" />
              <span>WhatsApp</span>
            </a>

            <button
              ref={hamburgerRef}
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-full text-brand-darkText hover:bg-black/5 transition-colors focus-visible:outline-2 focus-visible:outline-brand-green"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu className="w-6 h-6 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer in Deep Forest Green (#0B2910) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            ref={drawerRef}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#0B2910] text-white flex flex-col justify-between p-6 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <Link
                href="#top"
                onClick={() => {
                  setDrawerOpen(false);
                  hamburgerRef.current?.focus();
                }}
                className="flex items-center"
                aria-label="GrowX Media home"
              >
                <div className="relative h-10 w-32 flex items-center">
                  <Image
                    src="/assets/growxmedia-logo.png"
                    alt="GrowX Media"
                    width={140}
                    height={58}
                    className="h-full w-auto object-contain brightness-0 invert opacity-95"
                  />
                </div>
              </Link>

              <button
                onClick={() => {
                  setDrawerOpen(false);
                  hamburgerRef.current?.focus();
                }}
                className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#B7EF5C]"
                aria-label="Close navigation menu"
              >
                <X className="w-7 h-7 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto py-6" aria-label="Mobile Drawer Navigation">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: shouldReduceMotion ? 0 : 0.04 + index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => {
                      setDrawerOpen(false);
                      hamburgerRef.current?.focus();
                    }}
                    className="font-display font-bold text-3xl sm:text-4xl text-white hover:text-[#B7EF5C] transition-colors inline-block py-1"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
              <a
                href={siteConfig.telHref}
                className="inline-flex items-center justify-center gap-2 text-white/90 hover:text-[#B7EF5C] font-semibold [font-variant-numeric:tabular-nums_lining-nums] text-base py-2 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#B7EF5C]" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleWhatsAppClick();
                  setDrawerOpen(false);
                }}
                className="w-full bg-[#B7EF5C] hover:bg-[#a6e644] text-[#0D1F12] font-display font-bold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2.5 shadow-lg transition-transform active:scale-98"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#0D1F12]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
