import { Reveal } from "@/components/site/Reveal";
import { Star, ArrowUpRightIcon } from "@/components/site/Icons";
import { business } from "@/lib/business";

// TODO-REVIEW: replace these placeholders with real Google reviews (name + text).
const REVIEWS = [
  {
    name: "TODO-REVIEW",
    initial: "A",
    text: "TODO-REVIEW: paste a real 5-star Google review here (haircut / grooming experience).",
  },
  {
    name: "TODO-REVIEW",
    initial: "P",
    text: "TODO-REVIEW: paste a real Google review here (colour / highlights experience).",
  },
  {
    name: "TODO-REVIEW",
    initial: "S",
    text: "TODO-REVIEW: paste a real Google review here (bridal makeup experience).",
  },
  {
    name: "TODO-REVIEW",
    initial: "R",
    text: "TODO-REVIEW: paste a real Google review here (hair spa / keratin experience).",
  },
  {
    name: "TODO-REVIEW",
    initial: "K",
    text: "TODO-REVIEW: paste a real Google review here (facial / skin care experience).",
  },
  {
    name: "TODO-REVIEW",
    initial: "M",
    text: "TODO-REVIEW: paste a real Google review here (kids' haircut / family visit experience).",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 py-section">
      <div className="container-site">
        <header>
          <div className="hairline flex items-end justify-between pt-6">
            <p className="sec-index">( 05 ) — LOVED LOCALLY</p>
            <p className="hidden text-sm text-ink-mute sm:block">real words, real people, OMR</p>
          </div>
          <h2 className="mt-8 font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            <span className="text-gradient">{business.rating.value}★</span> from{" "}
            {business.rating.count}+ <span className="italic">reviews.</span>
          </h2>
        </header>

        <Reveal variant="group" className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              style={{ "--i": i % 3 } as React.CSSProperties}
              className="card-lift flex h-full flex-col rounded-lg border border-border bg-surface p-6 shadow-sm"
            >
              <span className="flex items-center gap-0.5 text-amber" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} width={16} height={16} />
                ))}
              </span>
              <blockquote className="mt-3 flex-1 font-serif text-[1.02rem] italic leading-relaxed text-ink-soft">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-grad-brand font-serif text-lg font-bold text-white"
                  aria-hidden
                >
                  {r.initial}
                </span>
                <span className="text-sm font-semibold text-ink">{r.name}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <div className="mt-10 text-center">
          <a
            href={business.mapsReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Read all Google reviews
            <ArrowUpRightIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
