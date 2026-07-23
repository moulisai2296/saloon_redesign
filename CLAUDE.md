# CLAUDE.md — Fusion Unisex Style Salon Website (Next.js)

## Project Overview
Professional redesign of the website for **Fusion Unisex Style Salon**, Semmancheri, Chennai (current site is an auto-generated Grexa template). Goal: a fast, premium, mobile-first single-page site that converts visitors into WhatsApp enquiries and calls, with a **config-driven services menu** editable via an `/admin` panel.

**Primary conversion goal:** visitor taps "WhatsApp" or "Call".
**Audience:** local customers, 80%+ on mobile, often slow connections.

## Business Details (use exactly these)
- **Name:** Fusion Unisex Style Salon
- **Address:** No.2/99, 1st Floor, MGR Street OMR, East Coast Rd, opposite Sathyabama University, Chennai, Tamil Nadu 600119
- **Phone:** +91 76048 69136
- **WhatsApp:** `https://wa.me/917604869136?text=Hi!%20I%27d%20like%20to%20book%20an%20appointment%20at%20Fusion%20Salon`
- **Hours:** Mon–Fri 9:30 AM – 10 PM · Sat–Sun 9 AM – 10 PM
- **Rating:** 4.8 ★ from 632+ Google reviews (display prominently)
- **Google Maps place_id:** `ChIJi7-i0opbUjoRDgas2WFzuMk` (embed in contact section)

## Tech Stack
- **Next.js 14+ (App Router) + TypeScript + Tailwind CSS**
- Static-first: public site fully static/SSG. No database.
- Deploy target: **Vercel** (primary; API routes work out of the box). Keep code portable.
- Dependencies: keep minimal. Ask before adding anything beyond Tailwind, a lightbox lib (optional), and octokit (only for admin Option B).

## Services Menu — Config-Driven (core requirement)
All menu data lives in **`data/services.json`** — the single source of truth. The public site renders entirely from it. No service names or prices hardcoded in components.

### Structure: two top-level categories (Men, Women), each with subcategories, each with priced items:
```json
{
  "currency": "₹",
  "priceNote": "Prices may vary by hair length and add-ons.",
  "categories": [
    {
      "id": "men",
      "label": "Men",
      "subcategories": [
        {
          "id": "men-hair",
          "label": "Hair",
          "items": [
            { "name": "Haircut", "price": "TODO", "note": "" },
            { "name": "Kids' Haircut", "price": "TODO", "note": "below 10 yrs" }
          ]
        },
        { "id": "men-beard", "label": "Beard & Shave", "items": [] },
        { "id": "men-colour", "label": "Colour", "items": [] },
        { "id": "men-treatments", "label": "Treatments", "items": [] }
      ]
    },
    {
      "id": "women",
      "label": "Women",
      "subcategories": [
        { "id": "women-hair", "label": "Hair", "items": [] },
        { "id": "women-colour", "label": "Colour & Highlights", "items": [] },
        { "id": "women-texture", "label": "Straightening & Keratin", "items": [] },
        { "id": "women-bridal", "label": "Bridal & Occasion", "items": [] },
        { "id": "women-skin", "label": "Skin & Waxing", "items": [] }
      ]
    }
  ]
}
```
- `price` is a string: supports `"150"`, `"500 onwards"`, `"1500–3000"`.
- I will populate real items/prices from the owner's menu images (subcategory names above are provisional — adjust to match the actual menu images when provided).
- Define a TypeScript type (`types/services.ts`) mirroring this schema; validate JSON against it at build time.

### Menu UI
- **Men / Women toggle tabs** at the top of the Services section (large, thumb-friendly).
- Within a tab: subcategory sections styled like a premium salon price menu (name left, dotted leader or clean space, price right).
- Collapsible subcategories on mobile if the list is long; all expanded on desktop.
- Show `priceNote` at the bottom of the section.

## /admin Panel (menu editor) — BUILD SCOPE: Export mode only
Route: `/admin` — `noindex, nofollow`, excluded from sitemap.

**Export mode (this is the full admin scope for now — do NOT build any API routes):**
- Loads current `services.json`.
- UI to: edit item name/price/note, add/delete items, add/rename/reorder subcategories, reorder items.
- Live preview of the rendered menu using the same components as the public Services section.
- Client-side schema validation before export (catch empty names, malformed prices).
- **"Copy JSON" and "Download services.json"** buttons. I commit the file manually to the repo; Vercel redeploys automatically on push.
- Simple client-side password gate (deterrent only — no secrets in this app, so client-side is acceptable).
- Structure the editor so a future "Save & Publish" button can be added without rework (keep the edited state in one serializable object).

## FUTURE PLAN (do not implement now): Commit-mode admin
Documented so a later session can build it without re-deriving decisions:
- "Save & Publish" → `POST /api/admin/save-menu`. API route validates payload against the schema, then commits `data/services.json` to GitHub via the contents API → push triggers Vercel auto-redeploy (~1 min to live).
- Env vars (server-side only, never `NEXT_PUBLIC_`): `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH`, `ADMIN_PASSWORD`.
- Token: **fine-grained PAT** scoped to this single repo, permission Contents: Read & write only, with expiry + rotation reminder.
- Auth: password checked server-side (constant-time compare), httpOnly session cookie, rate-limited attempts.
- Implementation gotcha: GitHub's update-file API requires the current file `sha` — fetch the file first, then update, and surface conflict errors cleanly.
- Hosting note: repo stays **private on a personal GitHub account** (works on Vercel Hobby; only private *organization* repos require Pro).

## Page Sections (in order)
1. **Hero** — salon name, one-line value prop, 4.8★ badge (632+ reviews), CTAs: "Book on WhatsApp" (primary) + "Call Now" (`tel:+917604869136`). Hero image placeholder with dark overlay.
2. **Services & Prices** — the config-driven menu above.
3. **Gallery** — responsive grid, 8–12 placeholders, lightbox on tap, lazy-loaded.
4. **Why Us** — 3–4 trust points (experienced stylists, hygiene, unisex, 632+ happy customers).
5. **Reviews** — 4–5 cards (`TODO-REVIEW` placeholders; I will paste real Google reviews) + link to Google reviews.
6. **Contact** — address, click-to-call, hours table, embedded Google Map, WhatsApp CTA.
7. **Footer** — name, address, phone, hours.

## Design Requirements
- Premium modern salon aesthetic: dark or warm-neutral palette, one strong accent. NOT a generic purple-gradient template look.
- Distinctive display font for headings + clean sans body (max 2 Google Fonts, preloaded).
- Mobile-first (design at 375px, then desktop).
- **Sticky floating WhatsApp button** bottom-right, WhatsApp green #25D366, official icon.
- Subtle scroll animations only; no heavy animation libraries.
- Placeholder images in `public/img/` + generate `README-IMAGES.md` listing every photo I must collect from the owner (purpose, dimensions, orientation).

## WhatsApp, Call & Analytics
- All WhatsApp links: `wa.me` URL above, `target="_blank" rel="noopener"`.
- GA4 snippet with placeholder `G-XXXXXXXXXX`.
- Events: `whatsapp_click`, `call_click`, `map_click` — each with `location` param (`floating_button` | `hero` | `contact` | `footer`).

## SEO
- Title: `Fusion Unisex Style Salon | Best Salon in Semmancheri, OMR Chennai`
- Meta description: unisex salon, Semmancheri, OMR, haircut, bridal, keratin, 4.8★.
- Open Graph + Twitter cards; JSON-LD `HairSalon` schema (name, address, geo, phone, openingHours, aggregateRating 4.8/632).
- Semantic HTML, single `h1`, alt text everywhere, `next/image` for all images.
- `/admin` and `/api/*` excluded from robots/sitemap.

## Performance
- Lighthouse mobile 90+.
- `next/image` with proper `sizes`; lazy-load below the fold; no layout shift.
- Public pages must remain static (no client data fetching for menu — import JSON at build time).

## Deliverables
1. Complete Next.js project (App Router, TypeScript, Tailwind)
2. `data/services.json` + `types/services.ts`
3. `/admin` Phase 1 (Export mode) working end-to-end
4. `README-IMAGES.md` (photo shot list for the owner)
5. `DEPLOY.md` — Vercel deploy (private personal repo), custom domain steps, and the manual menu-update workflow (edit in /admin → download JSON → replace `data/services.json` → push)
6. All placeholders greppable: `TODO`, `TODO-REVIEW`, `G-XXXXXXXXXX`

## Out of Scope
- No booking system, database, user accounts, or CMS. WhatsApp IS the booking system.
- No API routes at all in this phase (see FUTURE PLAN section).
- No multi-page routing for public site — single page + anchors (`/admin` is the only extra route).

## Working Style for Claude Code
- Build order: config schema → public site rendering from JSON → /admin export-mode editor.
- Mobile layout first, verify, then desktop.
- After generating, self-review against this file and list anything unfulfilled.
- Never hardcode a service name or price in a component.
