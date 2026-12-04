"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type WorkItem =
  | {
      type: "video";
      src: string;
      poster: string;
      caption: string;
    }
  | {
      type: "website";
      src: string;
      alt: string;
      caption: string;
      href: string;
    }
  | {
      type: "design";
      src: string;
      alt: string;
      caption: string;
      aspectClass: string;
      sizes: string;
    };

const workItems: WorkItem[] = [
  {
    type: "video",
    src: "/work/reel-healthcare.mp4",
    poster: "/work/reel-healthcare.webp",
    caption: "Healthcare",
  },
  {
    type: "video",
    src: "/work/reel-realestate.mp4",
    poster: "/work/reel-realestate.webp",
    caption: "Real estate",
  },
  {
    type: "video",
    src: "/work/reel-industrial.mp4",
    poster: "/work/reel-industrial.webp",
    caption: "Industrial",
  },
  {
    type: "video",
    src: "/work/reel-hospitality.mp4",
    poster: "/work/reel-hospitality.webp",
    caption: "Hospitality",
  },
  {
    type: "website",
    src: "/work/web-careassist.webp",
    alt: "CareAssist healthcare website preview",
    caption: "thecareassist.com",
    href: "https://thecareassist.com/",
  },
  {
    type: "website",
    src: "/work/web-vardhman.webp",
    alt: "Vardhman Electromech industrial website preview",
    caption: "vardhman.net",
    href: "https://www.vardhman.net/",
  },
  {
    type: "design",
    src: "/graphics/chips%20brand%20langing%20page.webp",
    alt: "FMCG brand website landing page UI design",
    caption: "Food & Snacks",
    aspectClass: "aspect-[4/3]",
    sizes: "(max-width: 1023px) 78vw, 46vw",
  },
  {
    type: "design",
    src: "/graphics/IMG-20250625-WA0017.jpg",
    alt: "Automotive promotional poster graphic design",
    caption: "Automotive",
    aspectClass: "aspect-[4/5]",
    sizes: "(max-width: 1023px) 68vw, 28vw",
  },
  {
    type: "design",
    src: "/graphics/IMG-20250801-WA0020.jpg",
    alt: "Cafe promotional social media creative design",
    caption: "Cafe & Beverage",
    aspectClass: "aspect-[3/4]",
    sizes: "(max-width: 1023px) 66vw, 26vw",
  },
];

const videoItems = workItems.filter(
  (item): item is Extract<WorkItem, { type: "video" }> => item.type === "video"
);

const websiteItems = workItems.filter(
  (item): item is Extract<WorkItem, { type: "website" }> => item.type === "website"
);

const designItems = workItems.filter(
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
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const ratiosRef = useRef<number[]>(videoItems.map(() => 0));
  const [disableAutoplay, setDisableAutoplay] = useState(false);
  const [playingStates, setPlayingStates] = useState<boolean[]>(
    videoItems.map(() => false)
  );

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = Boolean(nav.connection?.saveData);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skip = reduced || saveData;
    setDisableAutoplay(skip);

    const syncPlayback = () => {
      if (skip || document.hidden) {
        videoRefs.current.forEach((v) => {
          if (v && !v.paused) v.pause();
        });
        return;
      }

      const isDesktop = window.innerWidth >= 1024;
      const ratios = ratiosRef.current;

      if (isDesktop) {
        videoRefs.current.forEach((v, idx) => {
          if (!v) return;
          if (ratios[idx] >= 0.5) {
            if (!v.getAttribute("src")) {
              v.src = videoItems[idx].src;
            }
            v.muted = true;
            if (v.paused) {
              v.play().catch(() => {});
            }
          } else if (!v.paused) {
            v.pause();
          }
        });
      } else {
        // Mobile/tablet carousel: only the card mostly in view (>= 0.5) plays
        let bestIdx = -1;
        let bestRatio = 0;
        ratios.forEach((r, idx) => {
          if (r >= 0.5 && r > bestRatio) {
            bestRatio = r;
            bestIdx = idx;
          }
        });

        videoRefs.current.forEach((v, idx) => {
          if (!v) return;
          if (idx === bestIdx) {
            if (!v.getAttribute("src")) {
              v.src = videoItems[idx].src;
            }
            v.muted = true;
            if (v.paused) {
              v.play().catch(() => {});
            }
          } else if (!v.paused) {
            v.pause();
          }
        });
      }
    };

    // Lazy-load observer: set src only when card is within 300px of viewport
    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number((entry.target as HTMLElement).dataset.index);
          const v = videoRefs.current[idx];
          if (v && !v.getAttribute("src")) {
            v.src = videoItems[idx].src;
          }
          loadObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "300px 0px" }
    );

    // Visibility observer: track intersection ratio for >= 50% playback rule
    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.index);
          ratiosRef.current[idx] = entry.intersectionRatio;
        });
        syncPlayback();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    cardRefs.current.forEach((el) => {
      if (el) {
        loadObserver.observe(el);
        playObserver.observe(el);
      }
    });

    const handleVisibilityChange = () => syncPlayback();
    const handleResize = () => syncPlayback();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleManualToggle = (idx: number) => {
    const v = videoRefs.current[idx];
    if (!v) return;
    v.muted = true;
    if (!v.getAttribute("src")) {
      v.src = videoItems[idx].src;
    }
    if (v.paused) {
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          setPlayingStates((prev) => prev.map((val, i) => (i === idx ? true : val)));
        }).catch(() => {});
      } else {
        setPlayingStates((prev) => prev.map((val, i) => (i === idx ? true : val)));
      }
    } else {
      v.pause();
      setPlayingStates((prev) => prev.map((val, i) => (i === idx ? false : val)));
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

        {/* Row 1: 4 Reel Cards (Desktop 4 columns, 2 & 4 offset 40px lower; <1024px scroll-snap carousel) */}
        <div
          ref={trackRef}
          className="mt-14 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:items-start"
        >
          {videoItems.map((item, idx) => (
            <motion.div
              key={item.caption}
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
                      duration: 0.55,
                      delay: idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className={`shrink-0 w-[72vw] max-w-[320px] snap-center lg:w-auto lg:max-w-none lg:shrink ${
                idx % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <figure
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-index={idx}
                className="relative w-full aspect-[9/16] rounded-[26px] overflow-hidden bg-[#082E10] transition-transform duration-300 hover:-translate-y-2"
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

                {disableAutoplay && !playingStates[idx] && (
                  <button
                    type="button"
                    onClick={() => handleManualToggle(idx)}
                    aria-label={`Play ${item.caption} reel`}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-brand-lime text-brand-forest flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-10"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5 ml-0.5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                )}

                <figcaption className="absolute left-[18px] bottom-4 font-display font-semibold text-[15px] text-white bg-[#0D1F12]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
                  {item.caption}
                </figcaption>
              </figure>
            </motion.div>
          ))}
        </div>

        {/* Row 2: 2 Live Website Cards */}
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
                      duration: 0.55,
                      delay: idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="shrink-0 w-[82vw] max-w-[440px] snap-center md:w-full md:max-w-none md:shrink"
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[26px] bg-[#E9F4DC] pt-3.5 px-3.5 pb-3.5 transition-transform duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-brand-lime"
              >
                <div className="flex items-center gap-1.5 px-1.5 pb-2.5">
                  <span className="w-2 h-2 rounded-full bg-brand-darkText/25" />
                  <span className="w-2 h-2 rounded-full bg-brand-darkText/25" />
                  <span className="w-2 h-2 rounded-full bg-brand-darkText/25" />
                </div>
                <figure className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#082E10]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 82vw, 48vw"
                    className="object-cover object-top"
                  />
                  <figcaption className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-1.5 font-display font-semibold text-[15px] text-white bg-[#0D1F12]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
                    <span>{item.caption}</span>
                    <span className="text-brand-lime transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </figcaption>
                </figure>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Row 3: 3 Graphic & UI Design Cards (proportional columns on desktop; scroll-snap carousel <1024px) */}
        <div
          ref={designTrackRef}
          className="mt-8 lg:mt-10 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-[1.333fr_0.8fr_0.75fr] lg:gap-5 lg:overflow-visible lg:items-stretch"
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
                      duration: 0.55,
                      delay: idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="shrink-0 snap-center lg:shrink lg:w-full"
            >
              <figure
                className={`relative h-[210px] sm:h-[290px] lg:h-auto lg:w-full ${item.aspectClass} rounded-[26px] overflow-hidden bg-[#082E10] transition-transform duration-300 hover:-translate-y-2`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={item.sizes}
                  className="object-cover"
                />
                <figcaption className="absolute left-[18px] bottom-4 font-display font-semibold text-[15px] text-white bg-[#0D1F12]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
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
            className="inline-flex items-center gap-2 bg-brand-lime text-brand-darkText font-display font-semibold text-base px-7 py-4 rounded-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(183,239,92,0.5)] focus-visible:outline-2 focus-visible:outline-brand-lime"
          >
            <span>I want results like this</span>
            <span className="text-sm">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
