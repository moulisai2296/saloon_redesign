/**
 * Infinite scrolling ticker strip — fashion-editorial staple.
 * Items come from data/services.json (subcategory labels), so it's config-driven.
 * CSS-only animation (pauses on hover, disabled under prefers-reduced-motion).
 */
export function Marquee({ items }: { items: string[] }) {
  // Track is rendered twice for a seamless -50% loop.
  const Row = () => (
    <div className="flex shrink-0 items-center">
      {items.map((label, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-serif text-lg italic tracking-wide text-cream/95 sm:px-8 sm:text-xl">
            {label}
          </span>
          <span aria-hidden className="text-cream/50">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden
      className="relative z-20 overflow-hidden border-y border-black/10 bg-grad-brand py-3.5 sm:py-4"
    >
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}
