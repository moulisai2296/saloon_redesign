import { business } from "@/lib/business";

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`relative overflow-hidden bg-charcoal text-cream/80 ${className}`}>
      <div className="container-site pt-14">
        <p
          aria-hidden
          className="text-outline-light select-none text-center font-serif text-[clamp(4rem,15vw,12rem)] font-bold leading-none"
        >
          FUSION
        </p>
      </div>
      <div className="container-site py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="font-serif text-2xl font-semibold text-cream">FUSION</div>
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60">
              Unisex Style Salon
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              {business.tagline}. Rated {business.rating.value}★ by {business.rating.count}+ guests.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream">Visit</h3>
            <address className="mt-3 not-italic text-sm leading-relaxed text-cream/70">
              {business.address.line1}
              <br />
              {business.address.line2}
              <br />
              {business.address.city}, {business.address.state} {business.address.postalCode}
            </address>
            <a
              href={business.phoneHref}
              className="mt-3 inline-block text-sm font-medium text-cream hover:text-brand-400"
            >
              {business.phoneDisplay}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream">Hours</h3>
            <ul className="mt-3 space-y-1 text-sm text-cream/70">
              {business.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="tabular-nums">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* extra bottom/right padding keeps the floating WhatsApp button off this row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pb-16 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:pb-4 sm:pr-44">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>Semmancheri · OMR · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
