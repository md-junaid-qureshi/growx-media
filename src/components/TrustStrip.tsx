"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = "", duration = 1.4 }: CounterProps) {
  // Render the final value in the initial HTML so it never rests on 0+
  const [count, setCount] = useState(end);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!isInView || hasAnimated) return;
    setHasAnimated(true);

    let startTime: number | null = null;
    let animationFrameId: number;
    setCount(0);

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(easeProgress * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, hasAnimated, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function TrustStrip() {
  return (
    <section className="pt-24 pb-12 select-none">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Stat 1 */}
          <div className="flex flex-col">
            <b className="font-display font-extrabold text-5xl sm:text-[68px] leading-none tracking-[-0.04em] text-brand-green">
              <AnimatedCounter end={40} suffix="+" />
            </b>
            <span className="text-brand-mutedText text-sm sm:text-[15px] mt-2 font-medium">
              clients worked with
            </span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col">
            <b className="font-display font-extrabold text-5xl sm:text-[68px] leading-none tracking-[-0.04em] text-brand-green">
              <AnimatedCounter end={4} suffix="+" />
            </b>
            <span className="text-brand-mutedText text-sm sm:text-[15px] mt-2 font-medium">
              years of experience
            </span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col">
            <b className="font-display font-extrabold text-5xl sm:text-[68px] leading-none tracking-[-0.04em] text-brand-green">
              Pan India
            </b>
            <span className="text-brand-mutedText text-sm sm:text-[15px] mt-2 font-medium">
              brands and businesses
            </span>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col">
            <b className="font-display font-extrabold text-5xl sm:text-[68px] leading-none tracking-[-0.04em] text-brand-green">
              <AnimatedCounter end={360} suffix="°" />
            </b>
            <span className="text-brand-mutedText text-sm sm:text-[15px] mt-2 font-medium">
              creative and digital support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
