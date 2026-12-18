"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const steps = [
  {
    title: "Discover",
    desc: "We learn your business, audience, goals and challenges.",
  },
  {
    title: "Strategise",
    desc: "We plan the creative direction, channels and deliverables.",
  },
  {
    title: "Create and launch",
    desc: "We bring the plan to life through design, content, websites and campaigns.",
  },
  {
    title: "Review and grow",
    desc: "We check what performs and keep improving it.",
  },
];

function StepItem({
  step,
  index,
  progress,
  reducedMotion,
}: {
  step: (typeof steps)[0];
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const threshold = index / (steps.length - 1);
  const opacity = useTransform(progress, [threshold - 0.14, threshold], [0.5, 1]);
  const scale = useTransform(progress, [threshold - 0.1, threshold], [0.97, 1]);

  return (
    <motion.div
      style={reducedMotion ? undefined : { opacity, scale }}
      className="relative pt-12"
    >
      {/* Circle Marker */}
      <div className="absolute left-0 top-1 w-[22px] h-[22px] rounded-full bg-[#F7FAF4] border-[3px] border-brand-green shadow-[0_0_0_7px_rgba(22,141,26,0.18)]" />

      <h3 className="font-display font-bold text-2xl sm:text-[26px] leading-[1.15] tracking-[-0.015em] [text-wrap:balance] text-brand-darkText mb-2">
        {step.title}
      </h3>
      <p className="font-sans font-normal text-brand-mutedText text-[15.5px] leading-[1.65] [text-wrap:pretty]">
        {step.desc}
      </p>
    </motion.div>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "end 58%"],
  });

  return (
    <section id="process" ref={sectionRef} className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] text-brand-darkText">
          From first chat<br />
          to real progress.
        </h2>

        {/* 4 Steps with GPU-composited Scroll-Linked Fill Line (scaleX, zero layout reflow) */}
        <div className="relative mt-16">
          {/* Background Track Line */}
          <div className="hidden sm:block absolute left-0 top-[13px] h-[3px] w-full bg-brand-border" />

          {/* Animated Green Fill Line */}
          <motion.div
            style={shouldReduceMotion ? { scaleX: 1 } : { scaleX: scrollYProgress }}
            className="hidden sm:block absolute left-0 top-[13px] h-[3px] w-full bg-brand-green origin-left z-0"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <StepItem
                key={step.title}
                step={step}
                index={idx}
                progress={scrollYProgress}
                reducedMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
