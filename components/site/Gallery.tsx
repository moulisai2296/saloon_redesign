"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/site/Icons";

// Placeholder art in /public/img — swap for real photos (same filenames/dimensions). See README-IMAGES.md.
const PHOTOS = [
  { src: "/img/gallery-1.svg", alt: "Modern styling stations at Fusion Salon" },
  { src: "/img/gallery-2.svg", alt: "Men's haircut and beard grooming" },
  { src: "/img/gallery-3.svg", alt: "Women's hair colouring and highlights" },
  { src: "/img/gallery-4.svg", alt: "Bridal makeup and hairstyling" },
  { src: "/img/gallery-5.svg", alt: "Relaxing hair spa treatment" },
  { src: "/img/gallery-6.svg", alt: "Keratin and smoothening service" },
  { src: "/img/gallery-7.svg", alt: "Manicure and pedicure lounge" },
  { src: "/img/gallery-8.svg", alt: "Facial and skin care room" },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i + PHOTOS.length - 1) % PHOTOS.length)),
    []
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % PHOTOS.length)),
    []
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, prev, next]);

  return (
    <section id="gallery" className="scroll-mt-24 py-section">
      <div className="container-site">
        <header>
          <div className="hairline flex items-end justify-between pt-6">
            <p className="sec-index">( 03 ) — THE STUDIO</p>
            <p className="hidden text-sm text-ink-mute sm:block">our space · our work · our vibe</p>
          </div>
          <h2 className="mt-8 font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Step <span className="italic text-gradient">inside.</span>
          </h2>
        </header>

        <Reveal
          variant="group"
          className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4"
        >
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              style={{ "--i": i % 4 } as React.CSSProperties}
              onClick={() => setIndex(i)}
              aria-label={`Open image: ${p.alt}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-surface shadow-sm ring-1 ring-border transition-shadow duration-300 hover:shadow-lg"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                // SVG placeholders bypass the optimizer (it rejects SVG); remove `unoptimized` when real photos land.
                unoptimized={p.src.endsWith(".svg")}
                className="object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
              />
              <span
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: "linear-gradient(to top, rgba(240,82,31,0.45), transparent 60%)" }}
              />
            </button>
          ))}
        </Reveal>
      </div>

      {/* Lightbox */}
      {open && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PHOTOS[index].alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 animate-fade-in"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-white/20"
          >
            <CloseIcon width={24} height={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-white/20 sm:left-6"
          >
            <ChevronLeftIcon width={26} height={26} />
          </button>

          <div
            className="relative h-[74vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={PHOTOS[index].src}
              alt={PHOTOS[index].alt}
              fill
              sizes="100vw"
              unoptimized={PHOTOS[index].src.endsWith(".svg")}
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-white/20 sm:right-6"
          >
            <ChevronRightIcon width={26} height={26} />
          </button>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-cream/80">
            {index + 1} / {PHOTOS.length}
          </p>
        </div>
      )}
    </section>
  );
}
