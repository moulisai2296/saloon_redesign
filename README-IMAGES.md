# 📸 Photos to collect — Fusion Unisex Style Salon

The site currently ships with **branded placeholder art** (dark espresso + gold SVGs) in
`public/img/`. Replace each file below with a **real photo of the same name and aspect ratio**
and the site picks it up automatically — no code changes needed.

## How to replace a photo
1. Take/collect the photo at (or larger than) the listed dimensions and the **same orientation**.
2. Export as **JPG or WebP** (WebP preferred; smaller). Keep files under ~400 KB where possible.
3. Save it into `public/img/` using the **exact filename** in the table, but with the real
   extension (e.g. replace `hero.svg` by adding `hero.jpg`), then update the `src` extension in
   the component listed. *(Simplest: keep the `.svg` name mapping by editing the one `src` string.)*
   - Hero source: `components/site/Hero.tsx`
   - Gallery sources: `components/site/Gallery.tsx` (the `PHOTOS` array)
   - OG image: `app/layout.tsx` (`openGraph.images` / `twitter.images`)
4. `next/image` handles resizing & optimization — always ship the **highest-quality original**.

> Tip: shoot in good, even light. Avoid heavy filters. Horizontal shots for the hero,
> vertical (portrait) shots for the gallery tiles.

---

## Shot list

| # | File | Where it shows | Orientation | Min size | What to capture |
|---|------|----------------|-------------|----------|-----------------|
| 1 | `hero.svg` → `hero.jpg` | Full-screen hero background | Landscape 16:9 | 1920×1080 | Wide, inviting shot of the salon interior or a stylist mid-service. Leave the **left side / lower area calmer** — text sits there over a dark overlay. |
| 2 | `gallery-1.svg` | Gallery tile 1 | Portrait 4:5 | 800×1000 | The studio / styling stations — the overall space & vibe. |
| 3 | `gallery-2.svg` | Gallery tile 2 | Portrait 4:5 | 800×1000 | Men's haircut & beard grooming in progress. |
| 4 | `gallery-3.svg` | Gallery tile 3 | Portrait 4:5 | 800×1000 | Women's hair colour / highlights result. |
| 5 | `gallery-4.svg` | Gallery tile 4 | Portrait 4:5 | 800×1000 | Bridal makeup & hairstyling (a happy client). |
| 6 | `gallery-5.svg` | Gallery tile 5 | Portrait 4:5 | 800×1000 | Relaxing hair spa / head massage moment. |
| 7 | `gallery-6.svg` | Gallery tile 6 | Portrait 4:5 | 800×1000 | Keratin / smoothening — sleek, glossy hair result. |
| 8 | `gallery-7.svg` | Gallery tile 7 | Portrait 4:5 | 800×1000 | Manicure / pedicure lounge or a finished nail set. |
| 9 | `gallery-8.svg` | Gallery tile 8 | Portrait 4:5 | 800×1000 | Facial / skin-care room or a glowing post-facial client. |
| 10 | `og.svg` → `og.jpg` | Social share preview (WhatsApp/FB/Twitter) | Landscape 1.91:1 | 1200×630 | Branded shot with the salon name clearly visible. Used when the link is shared. **Social scrapers prefer JPG/PNG over SVG — replace this one first.** |

## Optional / nice-to-have
- A **logo** (transparent PNG/SVG) if the salon has one — currently the header uses a text wordmark
  (“FUSION / Unisex Style Salon”). Drop it in and we can swap the wordmark for the logo.
- 3–5 **real staff/stylist photos** if you want to add a small “Meet the team” strip later.
- A **favicon** — add `app/icon.png` (512×512) and Next.js will use it automatically.

## Notes
- Get **customer consent** before using anyone's face in photos.
- Keep the palette warm/neutral so photos sit well with the espresso-and-gold design.
- After replacing images, run `npm run build` to confirm everything still optimizes cleanly.
