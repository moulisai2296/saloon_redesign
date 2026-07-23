# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Fusion Salon
**Generated:** 2026-07-18 16:51:24
**Category:** Beauty/Spa/Wellness Service
**Design Dials:** Variance 6/10 (Balanced / Modern) | Motion 4/10 (Standard) | Density 3/10 (Spacious)

---

## ⚠️ Authoritative direction (owner feedback — supersedes skill defaults & first draft)

The owner reviewed a first draft (espresso/charcoal + gold) and rejected it. Final direction:

1. **Palette = vibrant ORANGE-RED** (vermilion → deep red), the salon's real brand identity, over
   **warm charcoal + cream**. NOT the skill's "orange+blue", NOT the espresso/gold v1, and NOT any
   reference to the old (purple Grexa) template. Colour table below reflects this final palette.
2. **Modern, professional & genuinely animated** — the owner explicitly wants animation. Delivered
   dependency-free: gradient hero, a **scroll-driven revolving salon chair** (faces away at top →
   turns toward the viewer as you scroll), count-up stats, staggered scroll reveals, animated tabs,
   hover micro-interactions, image zoom. All gated on `prefers-reduced-motion`. No GSAP / no libs.
3. **Section order** — CLAUDE.md's 7 sections (Hero → Services → Gallery → Why Us → Reviews →
   Contact → Footer), plus an animated Stats bar between Hero and Services.
4. **Sticky WhatsApp button** stays official green `#25D366` (brand-locked, not a token color).
5. **Public pages fully static** — menu imported from `data/services.json` at build time.

---

## Global Rules

### Color Palette

| Role | Hex | Tailwind token |
|------|-----|----------------|
| Brand primary (vermilion) | `#F0521F` | `brand-500` |
| Brand hover / accent | `#DC3F12` | `brand-600` |
| Brand text-on-light (≥4.5:1 on cream) | `#B7300E` | `brand-700` |
| Brand light (on dark) | `#FF9E7A` | `brand-300` |
| Gradient (buttons/headline) | `#FB7449 → #F0521F → #DC3F12` | `bg-grad-brand` |
| Charcoal (dark sections/hero) | `#1A1310` | `charcoal` |
| Background (cream) | `#FFF9F5` | `cream` |
| Surface / Card | `#FFFFFF` | `surface` |
| Muted surface | `#FBEEE7` | `muted` |
| Foreground (ink) | `#231A15` | `ink` |
| Foreground soft | `#6B574C` | `ink-soft` |
| Border | `#F0E1D8` | `border` |
| Rating stars | `#F6A821` | `amber` |
| WhatsApp (brand-locked) | `#25D366` | `whatsapp` |

**Color Notes:** Vibrant orange-red brand over warm charcoal + cream. Use `brand-700` (`#B7300E`) for
brand-coloured body text on cream (≥4.5:1); `brand-500/600` for buttons, fills and large headings;
`brand-300` (`#FF9E7A`) for accents on the dark charcoal hero/sections. Reserve `amber` for rating
stars only (keeps them distinct from the brand red).

### Typography

- **Heading Font:** Playfair Display
- **Body Font:** Inter
- **Mood:** elegant, luxury, sophisticated, timeless, premium, editorial
- **Google Fonts:** [Playfair Display + Inter](https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
```

### Spacing Variables

*Density: 3/10 — Spacious*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `24px` / `1.5rem` | Standard padding |
| `--space-lg` | `32px` / `2rem` | Section padding |
| `--space-xl` | `48px` / `3rem` | Large gaps |
| `--space-2xl` | `64px` / `4rem` | Section margins |
| `--space-3xl` | `96px` / `6rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #2563EB;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #EA580C;
  border: 2px solid #EA580C;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFF7ED;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #EA580C;
  outline: none;
  box-shadow: 0 0 0 3px #EA580C20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Soft UI Evolution

**Keywords:** Evolved soft UI, better contrast, modern aesthetics, subtle depth, accessibility-focused, improved shadows, hybrid

**Best For:** Modern enterprise apps, SaaS platforms, health/wellness, modern business tools, professional, hybrid

**Key Effects:** Improved shadows (softer than flat, clearer than neumorphism), modern (200-300ms), focus visible, WCAG AA/AAA

### Page Pattern

**Pattern Name:** Hero-Centric + Social Proof

- **CTA Placement:** Above fold
- **Section Order:** Hero > Features > CTA

---

## Motion

**Stagger List** (Standard) — Trigger: load or scroll | Duration: 300-450ms | Easing: `back.out(1.4)`

```js
gsap.from('.grid-item', { opacity: 0, scale: 0.92, y: 16, duration: 0.4, stagger: { each: 0.06, from: 'start', grid: 'auto' }, ease: 'back.out(1.4)' });
```

**Framework notes:** grid: 'auto' lets GSAP infer rows/columns from a CSS grid layout for a natural wave stagger

- ✅ Combine with from: 'center' for a bento-grid layout to draw the eye inward first
- ❌ Don't use back.out on dense data tables; the overshoot reads as sloppy on informational UI
- ⚡ Group DOM writes; avoid interleaving layout reads (getBoundingClientRect) between staggered tweens

---

## Anti-Patterns (Do NOT Use)

- ❌ Bright neon colors
- ❌ Harsh animations
- ❌ Dark mode

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
