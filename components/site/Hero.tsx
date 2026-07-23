import { business } from "@/lib/business";
import { WhatsAppButton, CallButton } from "@/components/site/CtaButtons";
import { Star } from "@/components/site/Icons";

/**
 * Cinematic, typography-led hero (editorial/fashion-brand direction — no illustration).
 * Layers: charcoal base → warm spotlight + vermilion glows → film grain → giant outlined
 * backdrop word → stacked serif headline with gradient ink.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal sm:items-center"
    >
      {/* Light: slow-shifting warm spotlight + glows */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 animate-gradient-shift"
          style={{
            background:
              "radial-gradient(70% 60% at 75% 20%, rgba(240,82,31,0.38) 0%, rgba(240,82,31,0) 58%), radial-gradient(45% 45% at 12% 90%, rgba(220,63,18,0.26) 0%, rgba(220,63,18,0) 60%), conic-gradient(from 210deg at 70% 10%, rgba(255,158,122,0.12), transparent 120deg), linear-gradient(165deg, #1A1310 0%, #241A15 55%, #150F0C 100%)",
            backgroundSize: "150% 150%",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(120% 90% at 50% 0%, transparent 50%, rgba(0,0,0,0.6) 100%)" }}
        />
      </div>

      <div className="container-site relative z-10 w-full pb-24 pt-32 sm:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow animate-fade-in" style={{ color: "#FF9E7A" }}>
            <span className="inline-block h-px w-9" style={{ backgroundColor: "#FF9E7A" }} />
            Unisex Salon · Semmancheri · OMR, Chennai
          </p>

          <h1 className="mt-6 font-serif leading-[0.94] text-cream">
            <span
              className="block animate-reveal-up text-[clamp(3.2rem,10vw,6.5rem)] font-bold"
              style={{ animationDelay: "80ms" }}
            >
              Fusion
              <span className="text-gradient">.</span>
            </span>
            <span
              className="block animate-reveal-up text-[clamp(1.6rem,4.6vw,3rem)] font-medium italic text-cream/90"
              style={{ animationDelay: "220ms" }}
            >
              where style <span className="text-gradient not-italic font-bold">turns heads</span>
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl animate-reveal-up text-base leading-relaxed text-cream/75 sm:text-lg"
            style={{ animationDelay: "360ms" }}
          >
            {business.valueProp}
          </p>

          {/* Rating chip */}
          <div
            className="mt-8 inline-flex animate-reveal-up items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-5 py-2.5 backdrop-blur"
            style={{ animationDelay: "460ms" }}
          >
            <span className="flex items-center gap-0.5 text-amber" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} width={15} height={15} />
              ))}
            </span>
            <span className="text-sm font-bold text-cream">{business.rating.value.toFixed(1)}</span>
            <span className="hidden text-sm text-cream/65 sm:inline">
              · {business.rating.count}+ Google reviews
            </span>
            <span className="text-sm text-cream/65 sm:hidden">· {business.rating.count}+</span>
          </div>

          {/* CTAs */}
          <div
            className="mt-9 flex animate-reveal-up flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "560ms" }}
          >
            <WhatsAppButton location="hero" />
            <CallButton location="hero" className="btn-ghost-light" />
          </div>

          <p className="mt-7 animate-fade-in text-sm text-cream/55" style={{ animationDelay: "720ms" }}>
            Open today · Mon–Fri 9:30 AM–10 PM · Sat–Sun 9 AM–10 PM
          </p>
        </div>
      </div>
    </section>
  );
}
