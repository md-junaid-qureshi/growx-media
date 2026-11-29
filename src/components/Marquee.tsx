"use client";

import { useEffect, useRef } from "react";
import { useScroll, useVelocity, useAnimationFrame, useReducedMotion } from "framer-motion";

const servicesForward = [
  "Websites",
  "Branding",
  "Video editing",
  "Photography",
  "Social media",
  "Meta & Google Ads",
  "SEO",
  "Lead generation",
];

const servicesReversed = [...servicesForward].reverse();

export function Marquee() {
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const xARef = useRef(0);
  const xBRef = useRef(0);
  const widthARef = useRef(0);
  const widthBRef = useRef(0);
  const isHoveredRef = useRef(false);
  const boostRef = useRef(0);

  useEffect(() => {
    const updateWidths = () => {
      if (trackARef.current) {
        widthARef.current = trackARef.current.scrollWidth / 2;
      }
      if (trackBRef.current) {
        widthBRef.current = trackBRef.current.scrollWidth / 2;
        if (xBRef.current === 0 && widthBRef.current > 0) {
          xBRef.current = -widthBRef.current;
        }
      }
    };

    if (typeof document !== "undefined") {
      document.fonts.ready.then(updateWidths);
      window.addEventListener("resize", updateWidths);
      updateWidths();
    }

    return () => {
      window.removeEventListener("resize", updateWidths);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const dt = Math.min(delta / 1000, 0.05);

    const currentVelocity = scrollVelocity.get();
    boostRef.current = boostRef.current * 0.9 + currentVelocity * dt * 0.15;

    const speed = isHoveredRef.current ? 0 : 55 * dt + boostRef.current;

    // Band A moves left (direction -1)
    if (widthARef.current > 0 && trackARef.current) {
      xARef.current -= speed;
      if (xARef.current <= -widthARef.current) {
        xARef.current += widthARef.current;
      } else if (xARef.current > 0) {
        xARef.current -= widthARef.current;
      }
      trackARef.current.style.transform = `translate3d(${xARef.current}px, 0, 0)`;
    }

    // Band B moves right (direction +1)
    if (widthBRef.current > 0 && trackBRef.current) {
      xBRef.current += speed;
      if (xBRef.current >= 0) {
        xBRef.current -= widthBRef.current;
      } else if (xBRef.current < -widthBRef.current) {
        xBRef.current += widthBRef.current;
      }
      trackBRef.current.style.transform = `translate3d(${xBRef.current}px, 0, 0)`;
    }
  });

  return (
    <div
      className="xb"
      aria-hidden="true"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      {/* Band A: lime (#B7EF5C), dark text, -2.4deg, moves left, starts solid */}
      <div className="bd2 a">
        <div ref={trackARef} className="trk font-display">
          {[...servicesForward, ...servicesForward].map((word, idx) => (
            <span key={idx} className={idx % 2 === 1 ? "o" : ""}>
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Band B: deep green (#0D4817), white text, +2.4deg, moves right, reversed order, starts outline */}
      <div className="bd2 b">
        <div ref={trackBRef} className="trk font-display">
          {[...servicesReversed, ...servicesReversed].map((word, idx) => (
            <span key={idx} className={idx % 2 === 0 ? "o" : ""}>
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
