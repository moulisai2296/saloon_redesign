"use client";

import { useState } from "react";
import type { ServicesMenu, ServiceSubcategory } from "@/types/services";
import { ServiceRow } from "@/components/site/ServiceRow";
import { ChevronDownIcon } from "@/components/site/Icons";

function Subcategory({
  sub,
  currency,
  defaultOpen,
}: {
  sub: ServiceSubcategory;
  currency: string;
  defaultOpen: boolean;
}) {
  const [openMobile, setOpenMobile] = useState(defaultOpen);

  return (
    <div className="card-lift overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
      <button
        type="button"
        onClick={() => setOpenMobile((v) => !v)}
        aria-expanded={openMobile}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left md:pointer-events-none md:cursor-default"
      >
        <h3 className="flex items-center gap-2.5 font-serif text-lg font-semibold text-ink md:text-xl">
          <span className="inline-block h-5 w-1.5 rounded-full bg-grad-brand" />
          {sub.label}
        </h3>
        <ChevronDownIcon
          width={20}
          height={20}
          className={`shrink-0 text-brand-600 transition-transform duration-200 md:hidden ${
            openMobile ? "rotate-180" : ""
          }`}
        />
      </button>

      <ul className={`${openMobile ? "block" : "hidden"} px-5 pb-3 pt-0 md:block`}>
        {sub.items.length === 0 ? (
          <li className="py-3 text-sm text-ink-mute">Coming soon — ask us on WhatsApp.</li>
        ) : (
          sub.items.map((item, i) => (
            <li key={i} className={i > 0 ? "border-t border-border/60" : "border-t border-border/60 md:border-t-0"}>
              <ul>
                <ServiceRow item={item} currency={currency} />
              </ul>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export function Services({ menu }: { menu: ServicesMenu }) {
  const [active, setActive] = useState(menu.categories[0]?.id ?? "");
  const activeCat = menu.categories.find((c) => c.id === active) ?? menu.categories[0];

  return (
    <section id="services" className="scroll-mt-24 py-section">
      <div className="container-site">
        <header>
          <div className="hairline flex items-end justify-between pt-6">
            <p className="sec-index">( 02 ) — SERVICES &amp; PRICES</p>
            <p className="hidden text-sm text-ink-mute sm:block">transparent pricing, no surprises</p>
          </div>
          <h2 className="mt-8 font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Every service,
            <br />
            <span className="italic text-gradient">priced honestly.</span>
          </h2>
        </header>

        {/* Category tabs */}
        <div className="mt-10 flex justify-center md:justify-start">
          <div
            role="tablist"
            aria-label="Service categories"
            className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-border bg-surface p-1.5 shadow-md"
          >
            {menu.categories.map((cat) => {
              const selected = cat.id === active;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(cat.id)}
                  className={`min-h-[46px] rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 sm:px-8 sm:text-base ${
                    selected
                      ? "bg-grad-brand text-white shadow-brand-sm"
                      : "text-ink-soft hover:text-brand-600"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category — key forces a soft fade/stagger on tab change */}
        {/* CSS-columns masonry: cards pack to their natural height (no hollow stretched cards) */}
        <div key={activeCat?.id} className="mt-9 animate-fade-in gap-4 md:columns-2">
          {activeCat?.subcategories.map((sub) => (
            <div key={sub.id} className="mb-4 break-inside-avoid">
              <Subcategory sub={sub} currency={menu.currency} defaultOpen={sub.items.length <= 6} />
            </div>
          ))}
        </div>

        {menu.priceNote ? (
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-ink-mute">{menu.priceNote}</p>
        ) : null}
      </div>
    </section>
  );
}
