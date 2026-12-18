export interface HeroMediaConfig {
  websiteImage: string;
  websiteAlt: string;
  reelVideo: string;
  reelPoster: string;
  adImage: string;
  adAlt: string;
  brandImage: string;
  brandAlt: string;
}

/**
 * Hero floating collage media slots.
 * Replace any path here with an asset inside `public/` to update the Hero preview.
 */
export const HERO_MEDIA: HeroMediaConfig = {
  websiteImage: "/work/web-careassist.webp",
  websiteAlt: "Healthcare website build preview",
  reelVideo: "/work/reel-healthcare.mp4",
  reelPoster: "/work/reel-healthcare.webp",
  adImage: "/graphics/IMG-20250625-WA0017.jpg",
  adAlt: "Automotive brand graphic design preview",
  brandImage: "/work/kanz-vault.webp",
  brandAlt: "Kanz Vault digital gold and silver poster design",
};

export type WorkItem =
  | {
      type: "video";
      src: string;
      poster: string;
      caption: string;
    }
  | {
      type: "website";
      src: string;
      alt: string;
      caption: string;
      href: string;
    }
  | {
      type: "design";
      src: string;
      alt: string;
      caption: string;
      aspectClass: string;
      sizes: string;
      objectPositionClass?: string;
    };

/**
 * Portfolio showcase slots ("Work that speaks before we do.").
 * Drop replacement files into `public/work/` or `public/graphics/` and update paths below.
 */
export const WORK_ITEMS: WorkItem[] = [
  // Short-form Reels (9:16 portrait, preload="none", play on explicit click or hover)
  {
    type: "video",
    src: "/work/reel-healthcare.mp4",
    poster: "/work/reel-healthcare.webp",
    caption: "Healthcare",
  },
  {
    type: "video",
    src: "/work/reel-careassist.mp4",
    poster: "/work/reel-careassist.webp",
    caption: "Eye Care",
  },
  {
    type: "video",
    src: "/work/reel-realestate.mp4",
    poster: "/work/reel-realestate.webp",
    caption: "Real estate",
  },
  {
    type: "video",
    src: "/work/reel-industrial.mp4",
    poster: "/work/reel-industrial.webp",
    caption: "Industrial",
  },
  {
    type: "video",
    src: "/work/reel-hospitality.mp4",
    poster: "/work/reel-hospitality.webp",
    caption: "Hospitality",
  },

  // Live Websites (4:3)
  {
    type: "website",
    src: "/work/web-careassist.webp",
    alt: "CareAssist healthcare website preview",
    caption: "thecareassist.com",
    href: "https://thecareassist.com/",
  },
  {
    type: "website",
    src: "/work/web-vardhman.webp",
    alt: "Vardhman Electromech industrial website preview",
    caption: "vardhman.net",
    href: "https://www.vardhman.net/",
  },

  // Brand Designs & Posters
  {
    type: "design",
    src: "/graphics/chips%20brand%20langing%20page.webp",
    alt: "FMCG brand website landing page UI design",
    caption: "Food & Snacks",
    aspectClass: "aspect-[4/3]",
    sizes: "(max-width: 1023px) 78vw, 38vw",
  },
  {
    type: "design",
    src: "/graphics/IMG-20250625-WA0017.jpg",
    alt: "Automotive promotional poster graphic design",
    caption: "Automotive",
    aspectClass: "aspect-[4/5]",
    sizes: "(max-width: 1023px) 68vw, 22vw",
  },
  {
    type: "design",
    src: "/graphics/IMG-20250801-WA0020.jpg",
    alt: "Cafe promotional social media creative design",
    caption: "Cafe & Beverage",
    aspectClass: "aspect-[3/4]",
    sizes: "(max-width: 1023px) 66vw, 21vw",
  },
  {
    type: "design",
    src: "/work/kanz-vault.webp",
    alt: "Kanz Vault digital gold and silver app poster design",
    caption: "Kanz Vault",
    aspectClass: "aspect-[2/3]",
    sizes: "(max-width: 1023px) 62vw, 19vw",
    objectPositionClass: "object-top",
  },
];
