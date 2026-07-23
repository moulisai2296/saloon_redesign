// Thin GA4 event helper. No-ops safely if gtag isn't loaded (e.g. placeholder GA id, dev, or blocked).

export type CtaLocation = "floating_button" | "hero" | "contact" | "footer" | "services";
export type CtaEvent = "whatsapp_click" | "call_click" | "map_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackCta(event: CtaEvent, location: CtaLocation): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, { location });
  } catch {
    /* analytics must never break a tap */
  }
}
