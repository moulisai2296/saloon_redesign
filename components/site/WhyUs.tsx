import { Reveal } from "@/components/site/Reveal";
import { ScissorsIcon, ShieldIcon, UsersIcon, HeartIcon } from "@/components/site/Icons";
import { business } from "@/lib/business";

const POINTS = [
  {
    Icon: ScissorsIcon,
    title: "Experienced stylists",
    body: "Trained professionals for cuts, colour, keratin and bridal work — for men and women alike.",
  },
  {
    Icon: ShieldIcon,
    title: "Hygiene first",
    body: "Sanitised tools, fresh towels and clean stations for every single appointment.",
  },
  {
    Icon: UsersIcon,
    title: "Truly unisex",
    body: "One studio for the whole family — grooming for him, glam for her, care for everyone.",
  },
  {
    Icon: HeartIcon,
    title: `${business.rating.count}+ happy customers`,
    body: `Rated ${business.rating.value}★ on Google — a reputation built on repeat visits and referrals.`,
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="grain relative scroll-mt-16 md:scroll-mt-20 overflow-hidden bg-charcoal py-section text-cream">
      {/* warm glow + giant backdrop word */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ background: "radial-gradient(50% 60% at 85% 15%, rgba(240,82,31,0.22) 0%, transparent 60%)" }}
      />
      <span
        aria-hidden
        className="text-outline-light pointer-events-none absolute -bottom-8 left-0 select-none font-serif text-[clamp(5rem,18vw,14rem)] font-bold leading-none"
      >
        FUSION
      </span>

      <div className="container-site relative">
        <header className="hairline-dark flex flex-wrap items-end justify-between gap-x-6 gap-y-1 pt-2">
          <h2 className="max-w-2xl font-serif text-4xl font-bold leading-[1.02] text-cream sm:text-6xl">
            Care you can
            <span className="italic text-gradient"> feel.</span>
          </h2>
          <p className="inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
            <span aria-hidden className="h-1 w-1 rounded-full bg-brand-300" />
            premium service, neighbourhood warmth
          </p>
        </header>

        <Reveal variant="group" className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ Icon, title, body }, i) => (
            <div
              key={title}
              style={{ "--i": i } as React.CSSProperties}
              className="group bg-charcoal p-7 transition-colors duration-300 hover:bg-charcoal-800"
            >
              <div className="flex items-center justify-between">
                <span className="text-brand-300 transition-transform duration-300 group-hover:scale-110">
                  <Icon width={26} height={26} />
                </span>
                <span className="font-serif text-sm italic text-cream/35">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-cream">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">{body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
