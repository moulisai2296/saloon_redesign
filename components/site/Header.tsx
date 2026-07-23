"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { trackCta } from "@/lib/analytics";
import { WhatsAppIcon, MenuIcon, CloseIcon } from "@/components/site/Icons";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#why-us", label: "Why Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Over the dark hero (not scrolled) → light text; scrolled onto cream → dark text.
  const solid = scrolled || open;

  // Mobile nav: close the menu first, then scroll — otherwise the browser computes the
  // scroll target against the still-open (much taller) menu and lands short once it collapses.
  function mobileNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    const id = href.slice(1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.pushState(null, "", href);
      });
    });
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid
          ? "border-b border-border bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Scroll progress bar */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 block h-[3px] origin-left bg-grad-brand"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="container-site flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex flex-col leading-none" aria-label={`${business.name} — home`}>
          <span
            className={`font-serif text-lg font-bold tracking-tight md:text-xl ${
              solid ? "text-ink" : "text-cream"
            }`}
          >
            FUSION
          </span>
          <span
            className={`text-[0.62rem] font-medium uppercase tracking-[0.22em] ${
              solid ? "text-brand-600" : "text-brand-300"
            }`}
          >
            Unisex Style Salon
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition-colors hover:text-brand-500 ${
                solid ? "text-ink-soft" : "text-cream/85"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm md:hidden ${
              solid ? "text-ink" : "text-cream"
            }`}
          >
            {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav
          className="border-t border-border bg-cream md:hidden"
          aria-label="Mobile"
        >
          <ul className="container-site flex flex-col py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => mobileNavClick(e, n.href)}
                  className="block border-b border-border/60 py-3.5 text-base font-medium text-ink"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackCta("whatsapp_click", "hero");
                  setOpen(false);
                }}
                className="btn btn-whatsapp w-full"
              >
                <WhatsAppIcon width={20} height={20} />
                <span>Book on WhatsApp</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
