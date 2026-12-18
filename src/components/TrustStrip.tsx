"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { MSME_BADGE_TEXT } from "@/lib/site";

interface StatItemProps {
  end?: number;
  suffix?: string;
  isText?: boolean;
  textPrefix?: string;
  textHighlight?: string;
  label: string;
  graphic: "dots" | "bars" | "ring" | "orbit";
}

function StatItem({
  end,
  suffix = "",
  isText = false,
  textPrefix = "",
  textHighlight = "",
  label,
  graphic,
}: StatItemProps) {
  const statRef = useRef<HTMLDivElement>(null);
  const dotsContainerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [displayValue, setDisplayValue] = useState<number>(end ?? 0);
  const hasAnimatedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = statRef.current;
    if (!el) return;

    if (shouldReduceMotion) {
      setIsInView(true);
      if (graphic === "dots" && dotsContainerRef.current) {
        const dots = dotsContainerRef.current.children;
        for (let i = 0; i < dots.length; i++) {
          dots[i]?.classList.add("on");
        }
      }
      return;
    }

    let rafId: number | null = null;
    const dotTimeouts: ReturnType<typeof setTimeout>[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimatedRef.current) return;
          hasAnimatedRef.current = true;
          observer.unobserve(entry.target);
          setIsInView(true);

          if (end !== undefined) {
            setDisplayValue(0);
            const startTime = performance.now();
            const duration = 1200;

            const animate = (time: number) => {
              const progress = Math.min((time - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(end * eased);
              setDisplayValue(current);

              if (progress < 1) {
                rafId = requestAnimationFrame(animate);
              } else {
                rafId = null;
                setDisplayValue(end);
              }
            };

            rafId = requestAnimationFrame(animate);
          }

          if (graphic === "dots" && dotsContainerRef.current) {
            const dots = dotsContainerRef.current.children;
            for (let i = 0; i < dots.length; i++) {
              const tid = setTimeout(() => {
                dots[i]?.classList.add("on");
              }, i * 35);
              dotTimeouts.push(tid);
            }
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      dotTimeouts.forEach((tid) => clearTimeout(tid));
    };
  }, [end, graphic, shouldReduceMotion]);

  return (
    <div ref={statRef} className={`st ${isInView ? "in" : ""}`}>
      <div className="hl" />
      <div className="gfx" aria-hidden="true">
        {graphic === "dots" && (
          <div ref={dotsContainerRef} className="dg" id="dots">
            {Array.from({ length: 40 }).map((_, i) => (
              <i key={i} className={shouldReduceMotion ? "on" : ""} />
            ))}
          </div>
        )}

        {graphic === "bars" && (
          <div className="yb">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        )}

        {graphic === "ring" && (
          <svg className="ring ring-0 shadow-none outline-none" width={64} height={64} viewBox="0 0 100 100">
            <defs>
              <path
                id="cp"
                d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
              />
            </defs>
            <text>
              <textPath href="#cp" textLength="236" lengthAdjust="spacing">
                PAN INDIA • PAN INDIA • PAN INDIA •{" "}
              </textPath>
            </text>
            <circle cx="50" cy="50" r="5" />
          </svg>
        )}

        {graphic === "orbit" && (
          <svg className="dgr" width={64} height={64} viewBox="0 0 64 64">
            <circle className="t" cx="32" cy="32" r="28" />
            <circle className="rg" cx="32" cy="32" r="28" pathLength={1} />
            <g className="orb">
              <circle cx="32" cy="4" r="4" />
            </g>
          </svg>
        )}
      </div>

      {isText ? (
        <b className="font-display tx">
          {textPrefix} <em>{textHighlight}</em>
        </b>
      ) : (
        <b className="font-display">
          <span data-n={end}>{displayValue}</span>
          <em>{suffix}</em>
        </b>
      )}

      <span>{label}</span>
    </div>
  );
}

export function TrustStrip() {
  return (
    <section className="stats2">
      <div className="wrap">
        <StatItem
          end={40}
          suffix="+"
          label="clients worked with"
          graphic="dots"
        />
        <StatItem
          end={4}
          suffix="+"
          label="years of experience"
          graphic="bars"
        />
        <StatItem
          isText
          textPrefix="Pan"
          textHighlight="India"
          label="brands and businesses"
          graphic="ring"
        />
        <StatItem
          end={360}
          suffix="°"
          label="creative and digital support"
          graphic="orbit"
        />
      </div>

      <div className="max-w-[1180px] mx-auto px-6 mt-10 flex justify-center sm:justify-start">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-[13px] sm:text-sm font-sans font-medium text-brand-darkText shadow-[0_6px_18px_-12px_rgba(10,59,24,0.25)] [font-variant-numeric:tabular-nums_lining-nums]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-brand-green" aria-hidden="true" />
          <span>{MSME_BADGE_TEXT}</span>
        </div>
      </div>
    </section>
  );
}
