declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type TrackEventName = "whatsapp_click" | "service_select" | "generate_lead";

export interface TrackParams {
  location?: "hero" | "nav" | "float" | "cta" | "footer" | "contact";
  service?: string;
  [key: string]: unknown;
}

export function trackEvent(name: TrackEventName, params?: TrackParams) {
  if (typeof window === "undefined") return;

  // Google Analytics 4
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    if (name === "generate_lead") {
      window.fbq("track", "Lead", params);
    } else if (name === "whatsapp_click") {
      window.fbq("trackCustom", "WhatsAppClick", params);
    } else if (name === "service_select") {
      window.fbq("trackCustom", "ServiceSelect", params);
    }
  }
}
