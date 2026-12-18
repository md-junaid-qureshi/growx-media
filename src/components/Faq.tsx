"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const faqs = [
  {
    q: "What makes GrowX Media different from traditional agencies?",
    a: "We bring website development, video production, branding and ad campaigns under one cohesive roof. You get aligned execution without the friction of managing separate freelancers or siloed vendors.",
  },
  {
    q: "How do we collaborate if we are based in another city?",
    a: "We work with businesses Pan-India. Design, development and ad management are coordinated smoothly through structured remote sprints, while our videography crews travel on-location for commercial shoots when needed.",
  },
  {
    q: "Can we hire you for a single service or do you require a full package?",
    a: "You can start with a single deliverable—such as a website build, a commercial video shoot, or brand identity guidelines—or engage us for ongoing creative and marketing support.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message on WhatsApp or submit the brief below. We'll understand your goals, discuss creative directions, and recommend the most effective next step for your brand.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="faq" className="py-24 sm:py-28">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] text-brand-darkText mb-12">
          Frequently asked questions.
        </h2>

        <div className="divide-y divide-brand-border border-y border-brand-border">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left py-2 flex items-center justify-between gap-4 font-display font-semibold text-lg sm:text-2xl text-brand-darkText hover:text-brand-green transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-green rounded"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-brand-mutedText transition-transform duration-200 ${isOpen ? "rotate-180 text-brand-green" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-4 max-w-[65ch]">
                        <p className="font-sans font-normal text-brand-mutedText text-base sm:text-[17px] leading-[1.65] [text-wrap:pretty]">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
