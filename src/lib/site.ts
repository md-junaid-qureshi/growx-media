export const SITE_URL = "https://growxmedia.digital";
export const SITE_NAME = "GrowX Media";
export const SITE_DOMAIN = "growxmedia.digital";
export const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

export const MSME_BADGE_TEXT = "MSME Registered • UDYAM-RJ-21-0106401";

export const siteConfig = {
  name: SITE_NAME,
  domain: SITE_DOMAIN,
  url: SITE_URL,
  phone: "+91 96940 63172",
  phoneRaw: "919694063172",
  telHref: "tel:+919694063172",
  whatsappUrl: "https://wa.me/919694063172",
  defaultWhatsappMessage: "Hi GrowX Media, I'd like to talk about a project.",
  founder: "Nitin Tailor",
  udyamNumber: "UDYAM-RJ-21-0106401",
  socials: {
    // Only real profile URLs should be added here. If null, empty, or generic domain, do not render icons.
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
    x: "",
  },
};

export function isValidProfileUrl(url?: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return false;
  try {
    const parsed = new URL(trimmed);
    const pathname = parsed.pathname.replace(/\/+$/, "");
    // Generic domains without profile handles (e.g. https://instagram.com or https://x.com/) are invalid
    return pathname.length > 1;
  } catch {
    return false;
  }
}
