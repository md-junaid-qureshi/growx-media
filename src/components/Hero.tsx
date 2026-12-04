"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { trackEvent } from "@/lib/track";

export interface HeroProps {
  cards?: {
    websiteImage?: string;
    reelImage?: string;
    adImage?: string;
    brandImage?: string;
  };
}

export function Hero({ cards }: HeroProps = {}) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [manualPlaying, setManualPlaying] = useState(false);

  useEffect(() => {
    const stg = stageRef.current;
    const h = heroRef.current;
    if (!stg || !h) return;

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasFinePointer || prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const r = stg.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stg.style.setProperty("--mx", mx.toFixed(3));
      stg.style.setProperty("--my", my.toFixed(3));
    };

    const handleMouseLeave = () => {
      stg.style.setProperty("--mx", "0");
      stg.style.setProperty("--my", "0");
    };

    h.addEventListener("mousemove", handleMouseMove, { passive: true });
    h.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      h.removeEventListener("mousemove", handleMouseMove);
      h.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (cards?.reelImage) return;
    const video = heroVideoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = Boolean(nav.connection?.saveData);
    const shouldSkipAutoplay = prefersReduced || saveData;

    if (shouldSkipAutoplay) {
      setAutoplayBlocked(true);
    }

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const startHeroVideo = () => {
      if (cancelled || !heroVideoRef.current) return;
      const v = heroVideoRef.current;
      v.muted = true;
      if (!v.getAttribute("src")) {
        v.src = "/work/reel-healthcare.mp4";
      }
      if (!shouldSkipAutoplay && !document.hidden) {
        const p = v.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      }
    };

    const scheduleStart = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(startHeroVideo, { timeout: 1200 });
      } else {
        timeoutId = setTimeout(startHeroVideo, 100);
      }
    };

    if (document.readyState === "complete") {
      scheduleStart();
    } else {
      window.addEventListener("load", scheduleStart, { once: true });
    }

    const handleVisibility = () => {
      if (!heroVideoRef.current) return;
      if (document.hidden) {
        heroVideoRef.current.pause();
      } else if (!shouldSkipAutoplay && heroVideoRef.current.getAttribute("src")) {
        heroVideoRef.current.muted = true;
        heroVideoRef.current.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleStart);
      document.removeEventListener("visibilitychange", handleVisibility);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [cards?.reelImage]);

  const handleManualPlay = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = true;
    if (!v.getAttribute("src")) {
      v.src = "/work/reel-healthcare.mp4";
    }
    const p = v.play();
    if (p && typeof p.then === "function") {
      p.then(() => setManualPlaying(true)).catch(() => {});
    } else {
      setManualPlaying(true);
    }
  };

  return (
    <section ref={heroRef} id="top" className="hero overflow-hidden">
      <div className="wrap">
        {/* Left Column: Container-driven Typography & CTAs */}
        <div className="hero-left-col min-w-0">
          <h1 className="hero-h1 font-display text-brand-darkText">
            <span className="ln block overflow-hidden pb-1 sm:pb-2">
              <span className="hero-ln-1 block whitespace-nowrap">We make brands</span>
            </span>
            <span className="ln block overflow-hidden pb-1 sm:pb-2">
              <span className="hero-ln-2 block whitespace-nowrap">look better.</span>
            </span>
            <span className="ln block overflow-hidden pb-1.5 sm:pb-2.5">
              <span className="hero-ln-3 block whitespace-nowrap">
                <span className="mk-swipe inline-block text-brand-darkText">
                  Grow bigger.
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-lead-in lead font-sans text-brand-mutedText font-normal leading-[1.65] [text-wrap:pretty]">
            Websites, videos and ad campaigns that work together, so people
            notice your brand and then message you.
          </p>

          <div className="hero-cta-in cta flex items-center gap-[22px] flex-wrap">
            <a
              href="https://wa.me/916376399485?text=Hi%20GrowX%20Media%2C%20I%27d%20like%20to%20talk%20about%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
              className="btn inline-flex items-center gap-2.5 bg-brand-deepForest text-white font-display font-semibold text-base px-[26px] py-4 rounded-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(10,59,24,0.6)] focus-visible:outline-2 focus-visible:outline-brand-green group"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-[18px] h-[18px] transition-transform duration-200 group-hover:rotate-[-12deg] group-hover:scale-110"
              >
                <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.200 1.400 2.500 1.500.3.2.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.4 0 .1 0 .7-.2 1.200Z" />
              </svg>
              <span>Start a project</span>
            </a>

            <a
              href="#work"
              className="t font-display font-semibold text-base text-brand-darkText hover:text-brand-green border-b-2 border-brand-green transition-colors pb-0.5 focus-visible:outline-2 focus-visible:outline-brand-green"
            >
              See our work
            </a>
          </div>

          <p className="hero-proof-in proof mt-[26px] flex items-center gap-3 font-sans font-medium text-sm text-brand-mutedText leading-[1.65]">
            <span className="w-7 h-[2px] bg-brand-green flex-shrink-0" />
            <span>Working with 40+ brands across India</span>
          </p>
        </div>

        {/* Right Column: The "stage" (aria-hidden, decorative) */}
        <div
          ref={stageRef}
          className="stage"
          aria-hidden="true"
        >
          <div className="stage-inner">
            {/* Deep green blob with growth line and pulsing tip dot */}
            <div className="bl">
              <svg
                viewBox="0 0 400 420"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  className="ln-path"
                  d="M20 370 C90 360 120 310 170 310 S250 240 290 205 S350 115 380 55"
                />
                <circle className="tip" cx="380" cy="55" r="10" />
                <circle className="pulse" cx="380" cy="55" r="10" />
              </svg>
            </div>

            {/* 1. Website browser card */}
            <div
              className="ob"
              style={{
                left: 0,
                top: "12%",
                width: "56%",
                ["--d" as string]: 14,
                ["--r" as string]: "-3deg",
              }}
            >
              <div
                className="in bc"
                style={{ ["--dl" as string]: "0.5s" }}
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[10px] mt-2.5">
                  <Image
                    src={cards?.websiteImage || "/work/web-careassist.webp"}
                    alt="Healthcare website build preview"
                    fill
                    sizes="(max-width: 900px) 56vw, 300px"
                    className="object-cover object-top"
                  />
                </div>
                <span className="cur"></span>
              </div>
            </div>

            {/* 2. Reel phone card */}
            <div
              className="ob"
              style={{
                right: "6%",
                top: "20%",
                width: "33%",
                ["--d" as string]: 26,
                ["--r" as string]: "4deg",
              }}
            >
              <div
                className="in pc"
                style={{ ["--dl" as string]: "0.8s" }}
              >
                {cards?.reelImage ? (
                  <div className="relative w-full h-full overflow-hidden rounded-[20px]">
                    <Image
                      src={cards.reelImage}
                      alt="Reel preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full overflow-hidden">
                    <video
                      ref={heroVideoRef}
                      poster="/work/reel-healthcare.webp"
                      muted
                      loop
                      playsInline
                      preload="none"
                      className="w-full h-full object-cover block"
                    />
                    {autoplayBlocked && !manualPlaying && (
                      <button
                        type="button"
                        onClick={handleManualPlay}
                        aria-label="Play hero reel"
                        className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-brand-lime text-brand-forest flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4 ml-0.5"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 3. Meta ad creative card */}
            <div
              className="ob"
              style={{
                left: "10%",
                bottom: "8%",
                width: "34%",
                ["--d" as string]: 20,
                ["--r" as string]: "-5deg",
              }}
            >
              <div
                className="in ac"
                style={{ ["--dl" as string]: "1.1s" }}
              >
                <div className="relative w-full h-full overflow-hidden rounded-[12px]">
                  <Image
                    src={cards?.adImage || "/graphics/IMG-20250625-WA0017.jpg"}
                    alt="Automotive brand graphic design preview"
                    fill
                    sizes="(max-width: 900px) 34vw, 200px"
                    className="object-cover object-[center_36%]"
                  />
                </div>
              </div>
            </div>

            {/* 4. Brand card */}
            <div
              className="ob"
              style={{
                right: "4%",
                bottom: "4%",
                width: "38%",
                ["--d" as string]: 30,
                ["--r" as string]: "3deg",
              }}
            >
              <div
                className="in bd"
                style={{ ["--dl" as string]: "1.4s" }}
              >
                {cards?.brandImage ? (
                  <div className="relative w-full h-full overflow-hidden rounded-[12px]">
                    <Image
                      src={cards.brandImage}
                      alt="Brand preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <>
                    {/* TODO: pass real client artwork when available */}
                    <span>Aa</span>
                    <i></i>
                    <i></i>
                    <i></i>
                  </>
                )}
              </div>
            </div>

            {/* 3 Notification Chips */}
            <div className="chip c1">
              <i></i>
              <span>Website published</span>
            </div>
            <div className="chip c2">
              <i></i>
              <span>Ad campaign live</span>
            </div>
            <div className="chip c3">
              <i></i>
              <span>New enquiry on WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
