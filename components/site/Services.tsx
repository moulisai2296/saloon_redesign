"use client";

import { useState } from "react";
import type { ServicesMenu, ServiceSubcategory } from "@/types/services";
import { ServiceRow } from "@/components/site/ServiceRow";
import { ChevronDownIcon } from "@/components/site/Icons";
import { startingPrice, formatPrice } from "@/lib/services";

function Subcategory({
  sub,
  currency,
  isOpen,
  onToggle,
}: {
  sub: ServiceSubcategory;
  currency: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const from = startingPrice(sub);

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-surface shadow-sm transition-all duration-300 ${
        isOpen ? "border-brand-300 shadow-brand-sm" : "border-border hover:border-brand-200 hover:shadow-md"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={`inline-block h-5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
              isOpen ? "bg-grad-brand" : "bg-border"
            }`}
          />
          <span className="min-w-0">
            <h3 className="truncate font-serif text-lg font-semibold text-ink md:text-xl">{sub.label}</h3>
            <span className="text-xs text-ink-mute">
              {sub.items.length} {sub.items.length === 1 ? "service" : "services"}
              {from !== null ? ` · from ${formatPrice(currency, String(from))}` : ""}
            </span>
          </span>
        </span>
        <ChevronDownIcon
          width={20}
          height={20}
          className={`shrink-0 text-brand-600 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-premium ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <ul className="border-t border-border/60 px-5 pb-2 pt-1">
            {sub.items.length === 0 ? (
              <li className="py-3 text-sm text-ink-mute">Coming soon — ask us on WhatsApp.</li>
            ) : (
              sub.items.map((item, i) => (
                <li key={i} className={i > 0 ? "border-t border-border/60" : ""}>
                  <ul>
                    <ServiceRow item={item} currency={currency} />
                  </ul>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Services({ menu }: { menu: ServicesMenu }) {
  const [active, setActive] = useState(menu.categories[0]?.id ?? "");
  const [openSub, setOpenSub] = useState<string | null>(null);
  const activeCat = menu.categories.find((c) => c.id === active) ?? menu.categories[0];

  function selectCategory(id: string) {
    setActive(id);
    setOpenSub(null);
  }

  return (
    <section id="services" className="scroll-mt-16 md:scroll-mt-20 py-section">
      <div className="container-site">
        <header className="hairline flex flex-wrap items-end justify-between gap-x-6 gap-y-1 pt-2">
          <h2 className="font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Every service, <span className="italic text-gradient">priced honestly.</span>
          </h2>
          <p className="inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            <span aria-hidden className="h-1 w-1 rounded-full bg-brand-500" />
            transparent pricing, no surprises
          </p>
        </header>

        {/* Category tabs */}
        <div className="mt-10 flex justify-center">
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
                  onClick={() => selectCategory(cat.id)}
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

        {/* Subcategories — a single-open accordion. Tap a service group to reveal its prices. */}
        <div key={activeCat?.id} className="mx-auto mt-9 max-w-3xl animate-fade-in space-y-3">
          {activeCat?.subcategories.map((sub) => (
            <Subcategory
              key={sub.id}
              sub={sub}
              currency={menu.currency}
              isOpen={openSub === sub.id}
              onToggle={() => setOpenSub((cur) => (cur === sub.id ? null : sub.id))}
            />
          ))}
        </div>

        {menu.priceNote ? (
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-ink-mute">{menu.priceNote}</p>
        ) : null}
      </div>
    </section>
  );
}
