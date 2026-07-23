import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { business, siteUrl } from "@/lib/business";
import { Analytics } from "@/components/site/Analytics";

// Two Google Fonts, self-hosted by next/font (font-display: swap, no layout shift, no runtime request).
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Do NOT disable zoom (a11y / UX §5): maximumScale/userScalable left at defaults.
  themeColor: "#1c1917",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fusion Unisex Style Salon | Best Salon in Semmancheri, OMR Chennai",
  description:
    "Fusion Unisex Style Salon — premium unisex salon in Semmancheri, OMR Chennai. Haircuts, colour, keratin, facials, bridal makeup & more. 4.8★ from 632+ Google reviews. Book on WhatsApp.",
  keywords: [
    "unisex salon Semmancheri",
    "salon OMR Chennai",
    "haircut Semmancheri",
    "bridal makeup Chennai",
    "keratin treatment OMR",
    "Fusion Salon",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: business.name,
    title: "Fusion Unisex Style Salon | Semmancheri, OMR Chennai",
    description:
      "Premium unisex salon on OMR — haircuts, colour, keratin, facials & bridal makeup. 4.8★ from 632+ reviews.",
    locale: "en_IN",
    images: [{ url: "/img/og.svg", width: 1200, height: 630, alt: business.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fusion Unisex Style Salon | Semmancheri, OMR Chennai",
    description:
      "Premium unisex salon on OMR — haircuts, colour, keratin, facials & bridal makeup. 4.8★ from 632+ reviews.",
    images: ["/img/og.svg"],
  },
  robots: { index: true, follow: true },
};

// JSON-LD HairSalon structured data
function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.name,
    image: `${siteUrl}/img/og.svg`,
    url: siteUrl,
    telephone: "+917604869136",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    openingHoursSpecification: business.openingHoursSpec.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: s.days,
      opens: s.opens,
      closes: s.closes,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: business.rating.count,
      bestRating: 5,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        {children}
        <StructuredData />
        <Analytics />
      </body>
    </html>
  );
}
