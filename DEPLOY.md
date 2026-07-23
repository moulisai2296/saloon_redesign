# 🚀 Deploy & maintain — Fusion Salon website

A fast, static, single-page Next.js site. Deploys to **Vercel** in a few minutes.

---

## 1. One-time setup

### a) Put the code on GitHub (private repo)
```bash
cd saloon_redesign
git init
git add .
git commit -m "Fusion Salon website"
# Create a PRIVATE repo on your personal GitHub account, then:
git remote add origin https://github.com/<you>/fusion-salon.git
git branch -M main
git push -u origin main
```
> A **private repo on a personal account works on Vercel's free Hobby plan**. (Only private
> *organization* repos require a paid plan.)

### b) Import into Vercel
1. Go to <https://vercel.com/new> and import the repo.
2. Framework preset: **Next.js** (auto-detected). Build command `next build`, output auto.
3. Add environment variables (Project → Settings → Environment Variables):
   | Name | Value | Notes |
   |------|-------|-------|
   | `NEXT_PUBLIC_ADMIN_PASSWORD` | *your chosen password* | Gate for `/admin`. Deterrent only — see note below. |
   | `NEXT_PUBLIC_MAPS_EMBED_KEY` | *(optional)* | Only if you switch to the keyed Google Maps embed. |
4. Click **Deploy**. You'll get a `*.vercel.app` URL in ~1 minute.

### c) Set the real domain
- In the code: set `siteUrl` in `lib/business.ts` to your final domain (used by SEO/OG/sitemap).
- In Vercel: Project → **Settings → Domains** → add your domain (e.g. `fusionsalon.in`) and follow
  the DNS instructions (A record / CNAME) at your registrar. HTTPS is automatic.
- Replace the GA4 placeholder: set `gaMeasurementId` in `lib/business.ts` to your real `G-XXXXXXXXXX`.

---

## 2. Updating the menu (the everyday workflow)

The whole services menu lives in **one file**: `data/services.json`. You never edit JSON by hand —
use the built-in editor:

1. Go to **`https://your-domain/admin`** and enter the password.
2. Edit items, prices, notes; add/rename/reorder subcategories and categories. The **live preview**
   on the right shows exactly how it will look.
3. When the green **“Valid — ready to export”** banner shows, click **Download services.json**
   (or **Copy JSON**).
4. Replace the file in the repo:
   ```bash
   # move the downloaded file over the existing one
   mv ~/Downloads/services.json data/services.json
   git add data/services.json
   git commit -m "Update menu prices"
   git push
   ```
5. Vercel **auto-redeploys on push** — the new menu is live in ~1 minute.

> No database, no build config to touch — editing prices is just replacing one JSON file.

---

## 3. Updating photos
See **`README-IMAGES.md`** for the full shot list. Drop real photos into `public/img/`
(same names/aspect ratios), commit, and push. Vercel redeploys automatically.

---

## 4. Local development
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_ADMIN_PASSWORD
npm run dev                  # http://localhost:3000  (admin at /admin)
npm run build && npm run start   # production build locally
```

---

## Security notes
- **`/admin` password is a deterrent, not real security.** In export-mode there is no server, so the
  check runs in the browser and `NEXT_PUBLIC_ADMIN_PASSWORD` is visible in the compiled JS. That's fine
  here — `/admin` only edits and downloads a JSON file; it can't change the live site by itself
  (you still commit + push). `/admin` is also `noindex` and excluded from the sitemap.
- If you later want a real **“Save & Publish” button** that commits from the browser, that's the
  documented *commit-mode* upgrade (see `CLAUDE.md → FUTURE PLAN`): it adds an API route plus
  server-side secrets (`ADMIN_PASSWORD`, `GITHUB_TOKEN`) that are **never** `NEXT_PUBLIC_`.

## What's where (quick map)
| Thing | File |
|-------|------|
| Business facts (address, phone, hours, WhatsApp link, rating) | `lib/business.ts` |
| Menu data | `data/services.json` (edit via `/admin`) |
| Menu schema/types | `types/services.ts` |
| Design tokens (colours, fonts, spacing) | `tailwind.config.ts` + `app/globals.css` |
| Design system source of truth | `design-system/fusion-salon/MASTER.md` |
| Photo shot list | `README-IMAGES.md` |
