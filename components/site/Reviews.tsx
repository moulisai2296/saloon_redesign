import { Reveal } from "@/components/site/Reveal";
import { Star, ArrowUpRightIcon } from "@/components/site/Icons";
import { business } from "@/lib/business";

// Real 5-star Google reviews, sourced from the salon's Google Business profile.
const REVIEWS = [
  {
    name: "SivaPrakash",
    initial: "S",
    text: "I had the best haircut from Nazim! He really understood my style and gave me exactly the look I wanted — the attention to detail and finishing was just perfect. I left feeling so confident and refreshed.",
  },
  {
    name: "siva ranjini sivagunan",
    initial: "S",
    text: "Hair colouring done was so amazing, so much satisfaction in the output. I went late in the evening and they didn't hesitate — stayed extra time even after hours. Their dedication is appreciable.",
  },
  {
    name: "Rosy Gnanaprakasam",
    initial: "R",
    text: "My first visit for a hairstyle and facial, and it was really amazing. Ali did my hairstyle and Khusbu did my facial — they're both doing a very good job.",
  },
  {
    name: "Indhu R",
    initial: "I",
    text: "The salon does a great job making women beautiful. The stylists are really friendly and the service is excellent. I did my keratin smoothening here — one happy customer!",
  },
  {
    name: "Amrutha Davis",
    initial: "A",
    text: "Had a great experience at the salon! Neeta akka was incredibly friendly and made me feel so comfortable — professional, attentive, and really knew what she was doing. Highly recommend!",
  },
  {
    name: "Parimala Parimala",
    initial: "P",
    text: "I got a layer cut and Bindu did an amazing job. She was so friendly, and I'm really happy with my haircut. Bindu ma'am is so sweet — thank you so much!",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-16 md:scroll-mt-20 py-section">
      <div className="container-site">
        <header className="hairline flex flex-wrap items-end justify-between gap-x-6 gap-y-1 pt-2">
          <h2 className="font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            <span className="text-gradient">{business.rating.value}★</span> from{" "}
            {business.rating.count}+ <span className="italic">reviews.</span>
          </h2>
          <p className="inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            <span aria-hidden className="h-1 w-1 rounded-full bg-brand-500" />
            real words, real people, OMR
          </p>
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
