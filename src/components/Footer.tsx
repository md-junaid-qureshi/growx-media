"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig, isValidProfileUrl } from "@/lib/site";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from "./SocialIcons";

export function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const socialLinks = [
    { name: "Instagram", url: siteConfig.socials.instagram, icon: InstagramIcon },
    { name: "Facebook", url: siteConfig.socials.facebook, icon: FacebookIcon },
    { name: "LinkedIn", url: siteConfig.socials.linkedin, icon: LinkedInIcon },
    { name: "YouTube", url: siteConfig.socials.youtube, icon: YouTubeIcon },
    { name: "X", url: siteConfig.socials.x, icon: XIcon },
  ].filter((item) => isValidProfileUrl(item.url));

  return (
    <footer className="bg-[#0B2910] text-[#cfe3d2] pt-16 sm:pt-20 pb-12 select-none border-t border-white/5">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 pb-12 border-b border-white/10">
          {/* Logo & Tagline */}
          <div className="max-w-md">
            <Link
              href="#top"
              className="inline-block mb-4 group"
              aria-label="GrowX Media Home"
            >
              <Image
                src="/assets/growxmedia-logo.png"
                alt="GrowX Media"
                width={150}
                height={62}
                className="h-11 sm:h-12 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </Link>

            <p className="font-display text-lg text-white font-medium leading-snug">
              Creative ideas. Digital growth.
              <br />
              <span className="text-[#B7EF5C]">Possibilities without limits.</span>
            </p>

            <p className="text-sm text-[#cfe3d2]/70 mt-3 leading-relaxed">
              GrowX Media is a creative and digital marketing agency founded by Nitin Tailor,
              partnering with brands Pan India.
            </p>

            {/* Direct Line */}
            <div className="mt-6 inline-flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-[#B7EF5C] font-semibold">
                Direct Line:
              </span>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="text-white hover:text-[#B7EF5C] font-semibold text-sm inline-flex items-center gap-1 transition-colors"
              >
                {siteConfig.phone}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B7EF5C]" />
              </a>
            </div>
          </div>

          {/* Navigation & Optional Socials */}
          <div className="flex flex-col md:items-end gap-6">
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#cfe3d2]/90">
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
              <a href="#work" className="hover:text-white transition-colors">
                Work
              </a>
              <a href="#process" className="hover:text-white transition-colors">
                Process
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </nav>

            {/* Render verified social profiles only */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#B7EF5C] hover:text-[#0d1f12] text-white flex items-center justify-center transition-colors"
                      aria-label={`GrowX Media on ${social.name}`}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#cfe3d2]/70">
          <div>
            © 2026 GrowX Media · Founded by Nitin Tailor · India
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 hover:text-white transition-colors py-1 cursor-pointer"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
