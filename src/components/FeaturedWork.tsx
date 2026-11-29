"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface WorkFrameProps {
  caption: string;
  image?: string;
  children: React.ReactNode;
  heightClass: string;
  bgClass: string;
}

// TODO: Place real portfolio images in public/work/ and pass image="/work/your-file.png" to show them instead of mockups.
function WorkFrame({ caption, image, children, heightClass, bgClass }: WorkFrameProps) {
  return (
    <figure
      className={`relative rounded-[26px] overflow-hidden group transition-transform duration-300 hover:-translate-y-2 ${heightClass} ${bgClass}`}
    >
      {image ? (
        <div className="relative w-full h-full">
          <Image
            src={image}
            alt={caption}
            fill
            sizes="(max-width: 900px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : (
        children
      )}
      <figcaption className="absolute left-[18px] bottom-4 font-semibold text-[15px] text-white bg-[#0D1F12]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full z-10 pointer-events-none select-none">
        {caption}
      </figcaption>
    </figure>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="bg-brand-deepForest text-white rounded-[48px] mx-3 sm:mx-4 my-8 py-24 sm:py-28 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-display font-bold text-[34px] sm:text-[54px] lg:text-[68px] leading-[1.04] tracking-display">
          Work that speaks<br />
          before we do.
        </h2>
        <p className="mt-5 text-[#B5CDB9] text-lg sm:text-[19px] max-w-[44ch] leading-relaxed font-normal">
          Websites, reels and brand identities, built to look sharp and bring in customers.
        </p>

        {/* 3 Work Frames Grid (1.3fr .8fr 1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_.8fr_1fr] gap-[18px] mt-14 items-end">
          {/* Frame 1: Website Browser Mockup */}
          <WorkFrame
            caption="Website build"
            heightClass="h-[360px] sm:h-[400px]"
            bgClass="bg-[#E9F4DC] pt-5 px-5 pb-0"
          >
            <div className="bg-white rounded-t-[14px] h-full p-3.5 relative overflow-hidden">
              {/* Browser Header Dots */}
              <div className="flex gap-1.5 mb-5">
                <span className="w-2 h-2 rounded-full bg-black/20" />
                <span className="w-2 h-2 rounded-full bg-black/20" />
                <span className="w-2 h-2 rounded-full bg-black/20" />
              </div>
              <div className="h-8 w-[70%] bg-brand-darkText rounded-md mt-4" />
              <div className="h-8 w-[46%] bg-brand-lime rounded-md mt-2" />
              <div className="grid grid-cols-3 gap-2 mt-5">
                <div className="h-20 rounded-lg bg-[#DCEBD0]" />
                <div className="h-20 rounded-lg bg-brand-green" />
                <div className="h-20 rounded-lg bg-[#DCEBD0]" />
              </div>

              {/* Animated Moving Cursor */}
              <span
                className="work-cursor absolute w-[22px] h-[22px] bg-brand-darkText left-[20%] top-[50%] pointer-events-none"
                style={{
                  clipPath: "polygon(0 0, 100% 60%, 55% 62%, 40% 100%)",
                }}
              />
            </div>
          </WorkFrame>

          {/* Frame 2: Phone Reel Mockup */}
          <WorkFrame
            caption="Short-form reel"
            heightClass="h-[380px] sm:h-[470px]"
            bgClass="bg-gradient-to-br from-[#B7EF5C] to-[#168D1A] grid place-items-center p-4"
          >
            <div className="w-[64%] aspect-[9/17] bg-[#0D1F12] rounded-[26px] relative grid place-items-center shadow-[0_20px_40px_-14px_rgba(0,0,0,0.6)]">
              {/* Play Button */}
              <div className="w-13 h-13 rounded-full bg-brand-lime grid place-items-center">
                <div className="w-0 h-0 border-l-[15px] border-l-[#0D1F12] border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent ml-1" />
              </div>

              {/* Looping Bottom Progress Bar */}
              <div className="absolute left-3 right-3 bottom-4 h-1 bg-white/25 rounded-full overflow-hidden">
                <div className="reel-progress h-full bg-brand-lime" />
              </div>
            </div>
          </WorkFrame>

          {/* Frame 3: Brand Identity Frame */}
          <WorkFrame
            caption="Brand identity"
            heightClass="h-[320px] sm:h-[340px]"
            bgClass="bg-[#F6F1E6] grid place-items-center relative text-brand-darkText p-4"
          >
            {/* Color Swatch Dots */}
            <div className="absolute top-[18px] left-[18px] flex gap-1.5">
              <span className="w-6 h-6 rounded-full bg-brand-deepForest" />
              <span className="w-6 h-6 rounded-full bg-brand-green" />
              <span className="w-6 h-6 rounded-full bg-brand-lime" />
            </div>

            {/* Giant Swaying 'G' */}
            <span className="sway-g font-display font-extrabold text-[170px] sm:text-[190px] leading-none text-brand-green tracking-[-0.08em] select-none">
              G
            </span>
          </WorkFrame>
        </div>

        {/* CTA Button */}
        <div className="mt-11">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-lime text-brand-darkText font-semibold text-base px-7 py-4 rounded-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(183,239,92,0.5)] focus-visible:outline-2 focus-visible:outline-brand-lime"
          >
            <span>I want results like this</span>
            <span className="text-sm">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
