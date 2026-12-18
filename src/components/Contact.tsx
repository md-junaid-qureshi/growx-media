"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { trackEvent } from "@/lib/track";
import { SITE_DOMAIN, SITE_URL, siteConfig } from "@/lib/site";

const serviceOptions = [
  "Website Development",
  "Graphic Design & Branding",
  "Video Editing",
  "Videography & Photography",
  "Social Media Management",
  "Digital Marketing & Ads",
  "SEO & Online Presence",
  "Lead Generation & Growth",
  "Not sure yet",
];

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    service: "Website Development",
    details: "",
  });

  // Listen to select-growx-service custom event from Services bento tiles
  useEffect(() => {
    const handleServiceSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ service: string }>;
      if (customEvent.detail && customEvent.detail.service) {
        setFormData((prev) => ({
          ...prev,
          service: customEvent.detail.service,
        }));
      }
    };

    window.addEventListener("select-growx-service", handleServiceSelect);
    return () => window.removeEventListener("select-growx-service", handleServiceSelect);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger tracking events
    trackEvent("generate_lead", { service: formData.service });
    trackEvent("whatsapp_click", { location: "contact" });

    const name = formData.name.trim();
    const business = formData.business.trim();
    const service = formData.service;
    const details = formData.details.trim();

    const message = `Hi GrowX Media, I’m ${name}${business ? " from " + business : ""
      }. I need help with: ${service}.${details ? " " + details : ""}`;

    const waUrl = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;

    // Try opening new tab, with fallback if blocked by popup-blocker
    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!win || win.closed || typeof win.closed === "undefined") {
      window.location.href = waUrl;
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
          {/* Left Column: Headline and 3 Large Tap Links */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance] text-brand-darkText">
              Let’s talk about<br />
              what’s next.
            </h2>
            <p className="mt-5 font-sans text-brand-mutedText text-lg sm:text-[19px] max-w-[44ch] leading-[1.65] font-normal [text-wrap:pretty]">
              Tell us what you need. Your message opens in WhatsApp, ready to send.
            </p>

            <div className="mt-8">
              {/* Tap Link 1: Call or WhatsApp */}
              <a
                href={siteConfig.telHref}
                className="group block font-display font-bold [font-variant-numeric:tabular-nums_lining-nums] text-2xl sm:text-[34px] lg:text-[38px] leading-tight tracking-tight text-brand-darkText border-b-2 border-brand-border py-4 transition-all duration-200 hover:text-brand-green hover:border-brand-green hover:pl-2"
              >
                <small className="block font-sans font-medium text-sm text-brand-mutedText tracking-normal mb-1">
                  Call or WhatsApp
                </small>
                {siteConfig.phone}
              </a>

              {/* Tap Link 2: Website */}
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block font-display font-bold text-2xl sm:text-[34px] lg:text-[38px] leading-tight tracking-tight text-brand-darkText border-b-2 border-brand-border py-4 transition-all duration-200 hover:text-brand-green hover:border-brand-green hover:pl-2"
              >
                <small className="block font-sans font-medium text-sm text-brand-mutedText tracking-normal mb-1">
                  Website
                </small>
                {SITE_DOMAIN}
              </a>

              {/* Tap Link 3: Working across */}
              <a
                href="#contact"
                className="group block font-display font-bold text-2xl sm:text-[34px] lg:text-[38px] leading-tight tracking-tight text-brand-darkText border-b-2 border-brand-border py-4 transition-all duration-200 hover:text-brand-green hover:border-brand-green hover:pl-2"
              >
                <small className="block font-sans font-medium text-sm text-brand-mutedText tracking-normal mb-1">
                  Working across
                </small>
                Pan India
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Form Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-brand-border rounded-[30px] p-8 sm:p-9 grid gap-4.5 shadow-[0_16px_40px_-20px_rgba(10,59,24,0.1)]"
            >
              <label className="font-sans font-medium text-sm grid gap-1.5 text-brand-darkText">
                Your name
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#F7FAF4] border-[1.5px] border-brand-border rounded-[14px] p-3.5 sm:p-4 text-base text-brand-darkText font-sans font-normal leading-[1.65] outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/20 transition-all"
                />
              </label>

              <label className="font-sans font-medium text-sm grid gap-1.5 text-brand-darkText">
                Business or brand name
                <input
                  type="text"
                  placeholder="Your business name"
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  className="bg-[#F7FAF4] border-[1.5px] border-brand-border rounded-[14px] p-3.5 sm:p-4 text-base text-brand-darkText font-sans font-normal leading-[1.65] outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/20 transition-all"
                />
              </label>

              <label className="font-sans font-medium text-sm grid gap-1.5 text-brand-darkText">
                What do you need?
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="bg-[#F7FAF4] border-[1.5px] border-brand-border rounded-[14px] p-3.5 sm:p-4 text-base text-brand-darkText font-sans font-normal leading-[1.65] outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/20 transition-all"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="font-sans font-medium text-sm grid gap-1.5 text-brand-darkText">
                Project details
                <textarea
                  rows={4}
                  placeholder="Tell us your goals or requirements"
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="bg-[#F7FAF4] border-[1.5px] border-brand-border rounded-[14px] p-3.5 sm:p-4 text-base text-brand-darkText font-sans font-normal leading-[1.65] outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/20 transition-all resize-y"
                />
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#128c4a] hover:bg-[#0f773f] text-white font-display font-semibold text-base py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(18,140,74,0.6)] focus-visible:outline-2 focus-visible:outline-brand-green cursor-pointer mt-2"
              >
                <span>Send on WhatsApp</span>
                <span className="text-sm">→</span>
              </button>

              <small className="font-sans font-medium text-brand-mutedText text-xs text-center">
                Opens WhatsApp with your message ready to send.
              </small>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
