import { menu } from "@/lib/services";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Stats } from "@/components/site/Stats";
import { Signature } from "@/components/site/Signature";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { WhyUs } from "@/components/site/WhyUs";
import { Reviews } from "@/components/site/Reviews";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

// Ticker content comes from the menu itself (config-driven, deduped subcategory labels).
const tickerItems = Array.from(
  new Set(menu.categories.flatMap((c) => c.subcategories.map((s) => s.label)))
);

// Fully static: the menu is imported from data/services.json at build time (no client fetching).
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee items={tickerItems} />
        <Stats />
        <Signature menu={menu} />
        <Services menu={menu} />
        <Gallery />
        <WhyUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
