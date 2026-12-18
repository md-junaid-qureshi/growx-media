"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { WORK_ITEMS, type WorkItem } from "@/data/portfolio";

const videoItems = WORK_ITEMS.filter(
  (item): item is Extract<WorkItem, { type: "video" }> => item.type === "video"
);

const websiteItems = WORK_ITEMS.filter(
  (item): item is Extract<WorkItem, { type: "website" }> => item.type === "website"
);

const designItems = WORK_ITEMS.filter(
  (item): item is Extract<WorkItem, { type: "design" }> => item.type === "design"
);

export function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const websiteTrackRef = useRef<HTMLDivElement>(null);
  const designTrackRef = useRef<HTMLDivElement>(null);
  const isWorkInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const isTrackInView = useInView(trackRef, { once: true, amount: 0.05 }) || isWorkInView;
  const isWebsiteInView = useInView(websiteTrackRef, { once: true, amount: 0.05 }) || isWorkInView;
  const isDesignInView = useInView(designTrackRef, { once: true, amount: 0.05 }) || isWorkInView;

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const hoverStartedAtRef = useRef<number[]>(videoItems.map(() => 0));
  const [playingStates, setPlayingStates] = useState<boolean[]>(() =>
    videoItems.map(() => false)
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) return;
      let pausedAny = false;
      videoRefs.current.forEach((v) => {
        if (v && !v.paused) {
          v.pause();
          pausedAny = true;
        }
      });
      if (pausedAny) {
        setPlayingStates(videoItems.map(() => false));
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const startVideo = (idx: number, fromHover = false) => {
    const v = videoRefs.current[idx];
    if (!v) return;
    v.muted = true;
    if (!v.getAttribute("src")) {
      v.src = videoItems[idx].src;
    }
    if (v.paused) {
      if (fromHover) {
        hoverStartedAtRef.current[idx] = performance.now();
      }
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          setPlayingStates((prev) => prev.map((val, i) => (i === idx ? true : val)));
        }).catch(() => {});
      } else {
        setPlayingStates((prev) => prev.map((val, i) => (i === idx ? true : val)));
      }
    }
  };

  const stopVideo = (idx: number) => {
    const v = videoRefs.current[idx];
    if (!v || v.paused) return;
    v.pause();
    setPlayingStates((prev) => prev.map((val, i) => (i === idx ? false : val)));
  };

  const handleToggleVideo = (idx: number) => {
    const v = videoRefs.current[idx];
    if (!v) return;
    if (v.paused) {
      startVideo(idx, false);
    } else {
      if (performance.now() - hoverStartedAtRef.current[idx] < 600) return;
      stopVideo(idx);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="bg-brand-deepForest text-white rounded-[48px] mx-3 sm:mx-4 my-8 py-24 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance]">
          Work that speaks<br />
          before we do.
        </h2>
        <p className="mt-5 font-sans text-[#B5CDB9] text-lg sm:text-[19px] max-w-[44ch] leading-[1.65] font-normal [text-wrap:pretty]">
          Websites, reels and brand identities, built to look sharp and bring in customers.
        </p>

        {/* Row 1: 5 Borderless Reel Cards (preload="none", play on click/hover) */}
        <div
          ref={trackRef}
          className="mt-14 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:items-start"
        >
          {videoItems.map((item, idx) => (
            <motion.div
              key={item.src}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={
                shouldReduceMotion || isTrackInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className={`shrink-0 w-[72vw] max-w-[300px] snap-center lg:w-auto lg:max-w-none lg:shrink ${
                idx % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <figure
                onMouseEnter={() => startVideo(idx, true)}
                onMouseLeave={() => stopVideo(idx)}
                onClick={() => handleToggleVideo(idx)}
                className="relative w-full aspect-[9/16] rounded-[24px] overflow-hidden bg-[#082E10] shadow-[0_14px_28px_-14px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="w-full h-full object-cover block"
                />

                {!playingStates[idx] && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleVideo(idx);
                    }}
                    aria-label={`Play ${item.caption} reel`}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-brand-lime text-brand-forest flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer z-10"
                  >
                    <Play className="w-5 h-5 shrink-0 fill-current ml-0.5" aria-hidden="true" />
                  </button>
                )}

                <figcaption className="absolute left-3.5 bottom-3.5 font-display font-semibold text-[14px] text-white bg-[#0D1F12]/90 px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
                  {item.caption}
                </figcaption>
              </figure>
            </motion.div>
          ))}
        </div>

        {/* Row 2: 2 Borderless Website Cards */}
        <div
          ref={websiteTrackRef}
          className="mt-8 lg:mt-14 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible"
        >
          {websiteItems.map((item, idx) => (
            <motion.div
              key={item.caption}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={
                shouldReduceMotion || isWebsiteInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="shrink-0 w-[82vw] max-w-[440px] snap-center md:w-full md:max-w-none md:shrink"
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[24px] overflow-hidden shadow-[0_14px_28px_-14px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-brand-lime"
              >
                <figure className="relative w-full aspect-[4/3] bg-[#082E10] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 82vw, 48vw"
                    className="object-cover object-top"
                  />
                  <figcaption className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-1.5 font-display font-semibold text-[15px] text-white bg-[#0D1F12]/90 px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
                    <span>{item.caption}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-brand-lime transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Row 3: 4 Borderless Graphic & Poster Design Cards */}
        <div
          ref={designTrackRef}
          className="mt-8 lg:mt-10 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-[1.333fr_0.8fr_0.75fr_0.667fr] lg:gap-5 lg:overflow-visible lg:items-stretch"
        >
          {designItems.map((item, idx) => (
            <motion.div
              key={item.caption}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={
                shouldReduceMotion || isDesignInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="shrink-0 snap-center lg:shrink lg:w-full"
            >
              <figure
                className={`relative h-[220px] sm:h-[290px] lg:h-auto lg:w-full ${item.aspectClass} rounded-[24px] overflow-hidden bg-[#082E10] shadow-[0_14px_28px_-14px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-2`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes={item.sizes}
                  className={`object-cover ${item.objectPositionClass || ""}`}
                />
                <figcaption className="absolute left-3.5 bottom-3.5 font-display font-semibold text-[14px] text-white bg-[#0D1F12]/90 px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
                  {item.caption}
                </figcaption>
              </figure>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 lg:mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-lime text-brand-darkText font-display font-semibold text-base px-7 py-4 rounded-full transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_-10px_rgba(183,239,92,0.45)] focus-visible:outline-2 focus-visible:outline-brand-lime"
          >
            <span>I want results like this</span>
            <span className="text-sm">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
