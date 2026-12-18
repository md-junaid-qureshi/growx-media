"use client";

import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const statementWords = [
  "We", "don’t", "just", "create", "content.", "We", "create", "brand", "momentum.",
];

function Word({
  word,
  progress,
  index,
  total,
  reducedMotion,
}: {
  word: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
  reducedMotion: boolean;
}) {
  const start = index / total;
  const end = Math.min((index + 0.85) / total, 1);
  const scrollOpacity = useTransform(progress, [start, end], [0.35, 1]);

  return (
    <motion.span
      style={reducedMotion ? undefined : { opacity: scrollOpacity }}
      className="inline-block"
    >
      {word}
    </motion.span>
  );
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 58%"],
  });

  return (
    <section id="about" className="py-24 sm:py-32" ref={containerRef}>
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[38px] sm:text-[64px] lg:text-[84px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] text-brand-darkText max-w-[15ch]">
          {statementWords.map((word, i) => (
            <Fragment key={i}>
              <Word
                word={word}
                progress={scrollYProgress}
                index={i}
                total={statementWords.length}
                reducedMotion={shouldReduceMotion}
              />
              {i < statementWords.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h2>

        <div className="mt-11 flex flex-col md:flex-row md:items-end justify-between gap-8 flex-wrap">
          <p className="font-sans text-brand-mutedText text-lg sm:text-[19px] max-w-[44ch] leading-[1.65] font-normal [text-wrap:pretty]">
            GrowX Media is a creative and digital marketing agency. We turn your
            business into a brand people remember, trust and contact.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-deepForest text-white font-display font-semibold text-base px-7 py-4 rounded-full transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(10,59,24,0.6)] focus-visible:outline-2 focus-visible:outline-brand-green group w-fit"
          >
            <span>Let’s build your next chapter</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-[-12deg]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
