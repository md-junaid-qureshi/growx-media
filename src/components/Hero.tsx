"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { trackEvent } from "@/lib/track";
import { siteConfig } from "@/lib/site";
import { HERO_MEDIA } from "@/data/portfolio";

export interface HeroProps {
  cards?: {
    websiteImage?: string;
    reelImage?: string;
    adImage?: string;
    brandImage?: string;
  };
}

export function Hero({ cards }: HeroProps = {}) {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const hoverStartedAtRef = useRef<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const heroWhatsappHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    siteConfig.defaultWhatsappMessage
  )}`;

  useEffect(() => {
    const handleVisibility = () => {
      const v = heroVideoRef.current;
      if (document.hidden && v && !v.paused) {
        v.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const playHeroVideo = (fromHover = false) => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = true;
    if (fromHover && v.paused) {
      hoverStartedAtRef.current = performance.now();
    }
    const p = v.play();
    if (p && typeof p.then === "function") {
      p.then(() => setIsPlaying(true)).catch(() => {});
    } else {
      setIsPlaying(true);
    }
  };

  const pauseHeroVideo = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (!v.paused) v.pause();
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      if (performance.now() - hoverStartedAtRef.current < 600) return;
      pauseHeroVideo();
    } else {
      playHeroVideo(false);
    }
  };

  return (
    <section id="top" className="hero overflow-hidden">
      <div className="wrap">
        {/* Left Column */}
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
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
              className="btn inline-flex items-center gap-2.5 bg-brand-deepForest text-white font-display font-semibold text-base px-[26px] py-4 rounded-full transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_-10px_rgba(10,59,24,0.45)] focus-visible:outline-2 focus-visible:outline-brand-green group"
            >
              <svg
                viewBox="0 0 24 24"
                width={18}
                height={18}
                fill="currentColor"
                aria-hidden="true"
                className="w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:rotate-[-12deg] group-hover:scale-110"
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

        {/* Right Column: Borderless Collage Stage */}
        <div className="stage" aria-hidden="true">
          <div className="stage-inner">
            <div className="bl">
              <svg
                viewBox="0 0 400 420"
                width={400}
                height={420}
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  className="ln-path"
                  d="M20 370 C90 360 120 310 170 310 S250 240 290 205 S350 115 380 55"
                />
                <circle className="tip" cx="380" cy="55" r="10" />
              </svg>
            </div>

            {/* 1. Website preview card (borderless) */}
            <div
              className="ob"
              style={{
                left: 0,
                top: "12%",
                width: "56%",
                ["--r" as string]: "-3deg",
              }}
            >
              <div className="in bc" style={{ ["--dl" as string]: "0.5s" }}>
                <Image
                  src={cards?.websiteImage || HERO_MEDIA.websiteImage}
                  alt={HERO_MEDIA.websiteAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 56vw, 300px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* 2. Reel card (1 lightweight hero video: preload="metadata", plays on click/hover) */}
            <div
              className="ob"
              style={{
                right: "7%",
                top: "16%",
                width: "33%",
                ["--r" as string]: "4deg",
              }}
            >
              <div
                className="in pc cursor-pointer"
                style={{ ["--dl" as string]: "0.8s" }}
                onMouseEnter={() => playHeroVideo(true)}
                onMouseLeave={pauseHeroVideo}
                onClick={handleTogglePlay}
              >
                {cards?.reelImage ? (
                  <div className="relative w-full h-full overflow-hidden">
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
                      src={HERO_MEDIA.reelVideo}
                      poster={HERO_MEDIA.reelPoster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover block"
                    />
                    {!isPlaying && (
                      <div className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-brand-lime text-brand-forest flex items-center justify-center shadow-md pointer-events-none">
                        <Play className="w-4 h-4 shrink-0 fill-current ml-0.5" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 3. Meta ad creative card (borderless) */}
            <div
              className="ob"
              style={{
                left: "8%",
                bottom: "6%",
                width: "34%",
                ["--r" as string]: "-5deg",
              }}
            >
              <div className="in ac" style={{ ["--dl" as string]: "1.1s" }}>
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={cards?.adImage || HERO_MEDIA.adImage}
                    alt={HERO_MEDIA.adAlt}
                    fill
                    sizes="(max-width: 900px) 34vw, 200px"
                    className="object-cover object-[center_36%]"
                  />
                </div>
              </div>
            </div>

            {/* 4. Poster / Brand creative card (borderless) */}
            <div
              className="ob"
              style={{
                right: "3%",
                bottom: "3%",
                width: "30%",
                ["--r" as string]: "3deg",
              }}
            >
              <div className="in bd" style={{ ["--dl" as string]: "1.4s" }}>
                <Image
                  src={cards?.brandImage || HERO_MEDIA.brandImage}
                  alt={HERO_MEDIA.brandAlt}
                  fill
                  sizes="(max-width: 900px) 30vw, 180px"
                  className="object-cover object-top"
                />
              </div>
            </div>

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
