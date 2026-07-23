import Script from "next/script";
import { gaMeasurementId } from "@/lib/business";

/**
 * GA4 snippet (placeholder id: G-XXXXXXXXXX in lib/business.ts).
 * Stays inert until a real measurement id is set, so we don't fire bogus hits in dev/preview.
 * Events (whatsapp_click / call_click / map_click with a `location` param) are sent via lib/analytics.ts.
 */
export function Analytics() {
  const enabled = Boolean(gaMeasurementId) && !gaMeasurementId.includes("XXXXXXXXXX");
  if (!enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
