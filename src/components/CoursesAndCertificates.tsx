"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  Cog,
  Expand,
  Megaphone,
  SearchCheck,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  CERTIFICATE_ITEMS,
  COURSE_ITEMS,
  type CertificateItem,
  type CourseIconKey,
} from "@/data/courses";
import { MSME_BADGE_TEXT, SITE_DOMAIN, siteConfig } from "@/lib/site";

function CourseIcon({ icon }: { icon: CourseIconKey }) {
  switch (icon) {
    case "trending-up":
      return <TrendingUp className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case "code":
      return <Code2 className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case "cog":
      return <Cog className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case "search":
      return <SearchCheck className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case "users":
      return <Users className="w-5 h-5 shrink-0" aria-hidden="true" />;
  }
}

function CertificateTemplateArtwork({
  cert,
  large = false,
}: {
  cert: CertificateItem;
  large?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full bg-white text-brand-darkText flex flex-col justify-between overflow-hidden select-none ${
        large ? "p-6 sm:p-10" : "p-3.5"
      }`}
    >
      <div aria-hidden="true" className="absolute top-0 left-0 w-24 h-2 bg-brand-green" />
      <div aria-hidden="true" className="absolute top-0 left-0 w-2 h-14 bg-brand-deepForest" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 w-28 h-2 bg-brand-lime" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 w-2 h-14 bg-brand-green" />

      <div className="flex items-start justify-between gap-2 relative z-10">
        <div>
          <span
            className={`block font-display font-bold tracking-tight text-brand-deepForest ${
              large ? "text-xl sm:text-2xl" : "text-[11px]"
            }`}
          >
            GrowX Media
          </span>
          <span
            className={`block font-sans font-medium uppercase tracking-[0.08em] text-brand-mutedText ${
              large ? "text-[11px] sm:text-xs mt-0.5" : "text-[7px]"
            }`}
          >
            Certificate of Completion
          </span>
        </div>

        <div
          className={`rounded-full bg-brand-deepForest text-brand-lime flex items-center justify-center shrink-0 ${
            large ? "w-11 h-11 sm:w-12 sm:h-12" : "w-6 h-6"
          }`}
        >
          <Award className={large ? "w-6 h-6 shrink-0" : "w-3.5 h-3.5 shrink-0"} aria-hidden="true" />
        </div>
      </div>

      <div className="my-auto text-center relative z-10 px-1">
        <p
          className={`font-sans uppercase tracking-[0.08em] text-brand-mutedText ${
            large ? "text-xs mb-1.5" : "text-[7px] mb-0.5"
          }`}
        >
          Presented to
        </p>
        <p
          className={`font-display font-bold tracking-[-0.02em] text-brand-darkText leading-tight ${
            large ? "text-2xl sm:text-4xl" : "text-[15px]"
          }`}
        >
          {cert.studentName}
        </p>
        <div
          className={`mx-auto rounded-full bg-brand-deepForest text-white font-display font-semibold inline-flex items-center justify-center ${
            large ? "mt-3 px-4 py-1.5 text-xs sm:text-sm" : "mt-1.5 px-2.5 py-0.5 text-[8.5px]"
          }`}
        >
          {cert.programTitle}
        </div>
        {large && (
          <p className="mt-3 max-w-md mx-auto font-sans text-xs sm:text-sm text-brand-mutedText leading-relaxed">
            {cert.skillsSummary}
          </p>
        )}
      </div>

      <div
        className={`flex items-end justify-between gap-2 border-t border-brand-border relative z-10 ${
          large ? "pt-4" : "pt-1.5"
        }`}
      >
        <div className="text-left">
          <span
            className={`block font-display font-semibold text-brand-darkText ${
              large ? "text-sm" : "text-[8px]"
            }`}
          >
            {siteConfig.founder}
          </span>
          <span
            className={`block font-sans text-brand-mutedText ${
              large ? "text-[11px]" : "text-[6.5px]"
            }`}
          >
            Founder, GrowX Media
          </span>
        </div>

        <span
          className={`font-sans font-medium text-brand-deepForest [font-variant-numeric:tabular-nums_lining-nums] ${
            large ? "text-xs" : "text-[7px]"
          }`}
        >
          {siteConfig.udyamNumber}
        </span>
      </div>
    </div>
  );
}

export function CoursesAndCertificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.06 });
  const shouldReduceMotion = useReducedMotion();

  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeCert]);

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-brand-lightBg overflow-hidden"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] text-brand-darkText">
              Courses &amp;<br />
              Certificates.
            </h2>
            <p className="mt-5 font-sans text-brand-mutedText text-lg sm:text-[19px] max-w-[48ch] leading-[1.65] font-normal [text-wrap:pretty]">
              Practical digital marketing and web training programs built around live campaigns,
              client workflows, and verified certificates of completion.
            </p>
          </div>

          <a
            href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
              "Hi GrowX Media, I'd like details about your Courses & Training programs."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-deepForest text-white font-display font-semibold text-base px-6 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(10,59,24,0.5)] focus-visible:outline-2 focus-visible:outline-brand-green w-fit shrink-0"
          >
            <span>Enquire for training</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-brand-lime" aria-hidden="true" />
          </a>
        </div>

        {/* Part A — Courses Grid (6 Cards) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COURSE_ITEMS.map((course, idx) => (
            <motion.article
              key={course.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={
                shouldReduceMotion || isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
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
              className="group bg-white border border-brand-border rounded-[24px] p-7 flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand-green/50 hover:shadow-[0_18px_36px_-18px_rgba(10,59,24,0.16)]"
            >
              <div>
                <div className="w-12 h-12 rounded-[14px] bg-brand-lightBg border border-brand-border text-brand-green flex items-center justify-center transition-colors duration-200 group-hover:bg-brand-deepForest group-hover:text-brand-lime group-hover:border-brand-deepForest">
                  <CourseIcon icon={course.icon} />
                </div>

                <h3 className="mt-5 font-display font-bold text-[22px] leading-[1.15] tracking-[-0.015em] [text-wrap:balance] text-brand-darkText">
                  {course.title}
                </h3>

                <p className="mt-2.5 font-sans font-normal text-[15px] leading-[1.65] text-brand-mutedText [text-wrap:pretty]">
                  {course.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border/70 flex items-center justify-between">
                <span className="font-sans font-medium text-xs text-brand-mutedText">
                  Hands-on mentorship
                </span>
                <a
                  href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
                    `Hi GrowX Media, I want to know more about the ${course.title} course.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display font-semibold text-sm text-brand-green hover:text-brand-deepForest transition-colors focus-visible:outline-2 focus-visible:outline-brand-green rounded"
                >
                  <span>Syllabus</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part B — Certificates Showcase (5 Slots) */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-3.5 py-1 text-xs font-sans font-medium text-brand-darkText [font-variant-numeric:tabular-nums_lining-nums]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                <span>{MSME_BADGE_TEXT}</span>
              </div>
              <h3 className="mt-4 font-display font-bold text-2xl sm:text-[34px] leading-[1.1] tracking-[-0.02em] text-brand-darkText">
                Student Certificates
              </h3>
            </div>
            <p className="font-sans font-normal text-sm sm:text-[15px] text-brand-mutedText">
              Click any certificate card to view it in full resolution.
            </p>
          </div>

          <div className="mt-8 -mx-6 px-6 pb-2 flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible">
            {CERTIFICATE_ITEMS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={
                  shouldReduceMotion || isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        delay: 0.1 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className="shrink-0 w-[76vw] max-w-[300px] snap-center lg:w-full lg:max-w-none lg:shrink"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveCert(cert);
                  }}
                  aria-label={`View certificate for ${cert.studentName} — ${cert.programTitle}`}
                  className="group w-full h-full text-left bg-white border border-brand-border rounded-[20px] p-3 flex flex-col transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand-green/50 hover:shadow-[0_18px_36px_-18px_rgba(10,59,24,0.18)] focus-visible:outline-2 focus-visible:outline-brand-green cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/2] rounded-[12px] overflow-hidden bg-brand-lightBg border border-brand-border/60">
                    {cert.image ? (
                      <Image
                        src={cert.image}
                        alt={`${cert.studentName} — ${cert.programTitle} certificate`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1023px) 76vw, 240px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CertificateTemplateArtwork cert={cert} />
                    )}

                    <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-brand-darkText/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                      <Expand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="pt-3 px-1 pb-1 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-display font-bold text-base leading-snug text-brand-darkText">
                        {cert.studentName}
                      </p>
                      <p className="mt-0.5 font-sans font-normal text-xs leading-relaxed text-brand-mutedText">
                        {cert.programTitle}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 text-[11.5px] font-sans font-medium">
                      <span className="text-brand-green">{cert.duration}</span>
                      <span className="text-brand-mutedText group-hover:text-brand-darkText transition-colors">
                        {cert.isPlaceholder ? "Preview" : "Inspect"}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Certificate Lightbox Modal (mounts only when clicked) */}
      {activeCert && (
        <div
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 bg-brand-forest/90 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-[28px] p-4 sm:p-6 shadow-2xl border border-brand-border"
          >
            <div className="flex items-start justify-between gap-4 pb-4">
              <div>
                <h4
                  id="cert-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-brand-darkText leading-tight"
                >
                  {activeCert.studentName}
                </h4>
                <p className="mt-1 font-sans text-sm text-brand-mutedText">
                  {activeCert.programTitle} · {SITE_DOMAIN}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="w-10 h-10 rounded-full bg-brand-lightBg hover:bg-brand-lime text-brand-darkText flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-brand-green cursor-pointer"
              >
                <X className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full aspect-[3/2] rounded-[18px] overflow-hidden bg-brand-lightBg border border-brand-border">
              {activeCert.image ? (
                <Image
                  src={activeCert.image}
                  alt={`${activeCert.studentName} — ${activeCert.programTitle} certificate`}
                  fill
                  sizes="(max-width: 896px) 95vw, 850px"
                  className="object-contain bg-white"
                />
              ) : (
                <CertificateTemplateArtwork cert={activeCert} large />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-sans text-brand-mutedText">
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-darkText [font-variant-numeric:tabular-nums_lining-nums]">
                <ShieldCheck className="w-4 h-4 shrink-0 text-brand-green" aria-hidden="true" />
                <span>{MSME_BADGE_TEXT}</span>
              </span>
              <span>Press Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
