"use client";

const services = [
  "Websites",
  "Branding",
  "Video editing",
  "Photography",
  "Social media",
  "Meta & Google Ads",
  "SEO",
  "Lead generation",
];

export function Marquee() {
  return (
    <div
      className="bg-brand-lime text-brand-darkText overflow-hidden py-5 select-none -rotate-[1.4deg] -mx-5 my-2"
      aria-hidden="true"
    >
      <div className="flex gap-12 w-max animate-marquee hover:[animation-play-state:paused] font-display font-bold text-2xl sm:text-[28px] tracking-[-0.02em] whitespace-nowrap">
        {/* Render twice for continuous loop */}
        {[...services, ...services].map((svc, idx) => (
          <span key={idx} className="flex items-center gap-12">
            <span>{svc}</span>
            <span className="text-xl text-brand-darkText/70 select-none">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
