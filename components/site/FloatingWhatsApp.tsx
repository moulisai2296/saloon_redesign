"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { trackCta } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/site/Icons";

/**
 * Sticky floating WhatsApp button — bottom-right, official green #25D366, official glyph.
 * Brand-locked colour (not a themeable token). Fades in after the hero so it never competes
 * with the hero's primary CTA on first paint.
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={business.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta("whatsapp_click", "floating_button")}
      aria-label={`Chat with ${business.shortName} on WhatsApp`}
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full pl-4 pr-5 py-3 font-semibold text-[#06381a] shadow-lg transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ backgroundColor: "#25D366", boxShadow: "0 10px 30px rgba(37,211,102,0.4)" }}
    >
      {/* pulsing ring */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full animate-pulse-ring"
        style={{ backgroundColor: "#25D366" }}
      />
      <WhatsAppIcon width={26} height={26} />
      <span className="hidden text-[0.95rem] sm:inline">WhatsApp</span>
    </a>
  );
}
