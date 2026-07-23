import { menu } from "@/lib/services";
import { business } from "@/lib/business";
import { CountUp } from "@/components/site/CountUp";
import { Reveal } from "@/components/site/Reveal";

const serviceCount = menu.categories.reduce(
  (n, c) => n + c.subcategories.reduce((m, s) => m + s.items.length, 0),
  0
);

const STATS = [
  { end: business.rating.value, decimals: 1, suffix: "", label: "Google rating" },
  { end: business.rating.count, decimals: 0, suffix: "+", label: "five-star stories" },
  { end: serviceCount, decimals: 0, suffix: "+", label: "services on the menu" },
  { end: 7, decimals: 0, suffix: "", label: "days a week" },
];

/** Editorial stats band — hairline-ruled columns with big serif numerals. */
export function Stats() {
  return (
    <section className="border-b border-border bg-cream/60">
      <div className="container-site">
        <Reveal variant="group" className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{ "--i": i } as React.CSSProperties}
              className={`px-2 py-8 text-center sm:py-10 ${
                i > 0 ? "border-l border-border" : ""
              } ${i >= 2 ? "border-t border-border lg:border-t-0" : ""} ${
                i === 2 ? "border-l-0 lg:border-l" : ""
              }`}
            >
              <div className="font-serif text-4xl font-bold text-ink sm:text-5xl">
                <CountUp end={s.end} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-700 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
