import type { ServicesMenu } from "@/types/services";
import { Reveal } from "@/components/site/Reveal";
import { ArrowUpRightIcon } from "@/components/site/Icons";

/**
 * Editorial "what we do" strip — numbered cards derived entirely from services.json
 * (category label, service count, first few service names). No hardcoded services.
 */
export function Signature({ menu }: { menu: ServicesMenu }) {
  return (
    <section className="py-section">
      <div className="container-site">
        <div className="hairline flex items-end justify-between pt-6">
          <p className="sec-index">( 01 ) — THE MENU, IN BRIEF</p>
          <p className="hidden text-sm text-ink-mute sm:block">for him · for her · for everyone</p>
        </div>

        <Reveal variant="group" className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {menu.categories.map((cat, i) => {
            const count = cat.subcategories.reduce((n, s) => n + s.items.length, 0);
            const sample = cat.subcategories
              .flatMap((s) => s.items)
              .slice(0, 3)
              .map((it) => it.name);
            return (
              <a
                key={cat.id}
                href="#services"
                style={{ "--i": i } as React.CSSProperties}
                className="group relative overflow-hidden rounded-lg border border-border bg-surface p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-transparent hover:shadow-brand sm:p-8"
              >
                {/* gradient fill sweeps up on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 translate-y-full bg-grad-brand transition-transform duration-500 ease-premium group-hover:translate-y-0"
                />
                <span className="relative block">
                  <span className="text-outline-brand font-serif text-6xl font-bold leading-none transition-opacity duration-300 group-hover:opacity-40 sm:text-7xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-6 flex items-center justify-between gap-3">
                    <span className="font-serif text-2xl font-bold text-ink transition-colors duration-300 group-hover:text-white sm:text-3xl">
                      {cat.label}
                    </span>
                    <ArrowUpRightIcon
                      width={22}
                      height={22}
                      className="shrink-0 text-brand-600 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                    />
                  </span>
                  <span className="mt-2 block text-sm font-medium uppercase tracking-wider text-brand-700 transition-colors duration-300 group-hover:text-white/85">
                    {count} services
                  </span>
                  {sample.length > 0 && (
                    <span className="mt-4 block text-sm leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-white/80">
                      {sample.join(" · ")} &amp; more
                    </span>
                  )}
                </span>
              </a>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
