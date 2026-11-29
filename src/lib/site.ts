export const siteConfig = {
  name: "GrowX Media",
  domain: "growxmedia.site",
  url: "https://growxmedia.site",
  phone: "+91 63763 99485",
  phoneRaw: "916376399485",
  whatsappUrl: "https://wa.me/916376399485",
  founder: "Nitin Tailor",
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
