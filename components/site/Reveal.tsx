"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle scroll-reveal via IntersectionObserver (no animation library — CLAUDE.md).
 * variant="single" fades one element up. variant="group" reveals children in a stagger
 * (children read a `--i` index via inline style). Reduced-motion users see content instantly.
 */
export function Reveal({
  children,
  as: Tag = "div",
  variant = "single",
  className = "",
  style,
  ...rest
}: {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  variant?: "single" | "group";
  className?: string;
  style?: React.CSSProperties;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const Comp = Tag as React.ElementType;
  const base = variant === "group" ? "reveal-group" : "reveal";
  return (
    <Comp
      ref={ref}
      className={`${base} ${shown ? "is-visible" : ""} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Comp>
  );
}
