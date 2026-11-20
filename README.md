# Nails with Lexus

Marketing site for Nails with Lexus (@nails.with.lexus), an at-home nail salon in Provo, Utah.
Next.js + Tailwind, deployed on Vercel. Booking happens in Instagram DMs.

```bash
npm install
npm run dev        # http://localhost:3000
npm run photos     # re-process photos after adding or swapping any
npm run build
```

## Where things live

| What | File |
|---|---|
| Prices, services, add-ons, service area, Instagram links | `src/content/site.ts` |
| Photo captions, alt text, gallery tags, crops, hero pair | `src/content/photos.json` |
| Page sections and copy | `src/app/page.tsx` |
| City pages (Provo, Orem, Lehi, American Fork, Springville) | `src/content/cities.ts` |
| Structured data (NailSalon, FAQPage, BreadcrumbList) | `src/lib/schema.ts` |
| Colors, type, motion | `src/app/globals.css` |

## Photos

Originals go in `./photos`. The **filename is the only link** between code and image.

**Originals are not in git.** `./photos` is in `.gitignore`: the originals live only on the laptop and on
Lexus's phone, because phone photos carry GPS and she works from home. What's committed is the processed,
metadata-free output (`public/photos/` + `src/content/photos.generated.json`), and that's all a build needs.
Back the originals up somewhere private; a fresh clone can build and deploy, but can't re-run `npm run photos`
until the originals are copied back into `./photos`.

- **Swap a photo:** replace the file with one of the same name, then run `npm run photos`.
  If the new shot is framed differently, adjust its `crop` in `photos.json`
  (`[centerX, centerY, width]` as fractions of the original), or delete `crop` to get a centered 4:5 frame.
- **Add a photo:** drop it in `./photos`, add an entry to `photos.json` (tags, caption, alt), run `npm run photos`.
- **Gallery tags:** `solids`, `chrome`, `french`, `art`, `seasonal`, `bridal`. `"feature": true` makes a tile
  double size on tablet and desktop (use a sharp, high-res photo).
- **Real before/after:** add pairs named `NN-before.jpg` and `NN-after.jpg` (e.g. `01-before.jpg`, `01-after.jpg`)
  and run `npm run photos`. The hero slider switches from "two finished looks" to the real pairs automatically,
  with heart buttons to flip between pairs if there are several. Don't fake or AI-generate these.
- `15-fourth-of-july.jpg` is excluded on purpose (it shows kids' hands).

`npm run photos` crops, applies one shared color grade, and writes masters to `public/photos/`.
`next/image` then serves AVIF/WebP at responsive sizes and lazy-loads everything below the hero.

## Booking

Every Book button opens `https://ig.me/m/nails.with.lexus` (the DM thread). The "Book this" buttons on the
price list first copy a message like *"Hi Lexus! I'd love to book Builder Gel (long) ✨"* and show a toast.
The Instagram profile link is the fallback.

## Search and analytics

- Pages: `/` plus `/nails/{provo,orem,lehi,american-fork,springville}`. Each city page says the salon is in Provo
  and serves that city. Keep it that way: only real facts, no hours, policies, drive times or reviews until they exist.
- `sitemap.xml`, `robots.txt` and `llms.txt` are generated from the same config, so prices stay in sync.
- `SITE_URL` (`src/content/url.ts`) drives canonicals, OG images and JSON-LD. Change it when a custom domain is added.
- Vercel Web Analytics (free Hobby tier, 50k events/month) counts page views. Book-button click tracking needs
  custom events, which are Pro-only, so it's not set up.

## Off-site checklist (needs your accounts)

- [ ] **Google Business Profile:** create it as a *service-area business*. Category "Nail salon". Hide the address.
      Add the service areas (Provo, Orem, Lehi, American Fork, Springville and the rest of Draper to Mapleton),
      the services and prices from `src/content/site.ts`, real photos, the site URL, and the Instagram link.
- [ ] **Google Search Console:** add the site, verify it (the Vercel domain works via the HTML-tag method, or
      DNS once there's a custom domain), and submit `/sitemap.xml`. Optionally do the same in Bing Webmaster Tools.
- [ ] **Instagram bio link:** point it at the site (add `?utm_source=instagram&utm_medium=bio` to see it in analytics).
- [ ] **Google reviews:** once the profile is live, copy its "Ask for reviews" link and send it to happy clients
      after appointments. Reply to every review. Then add real reviews to the site's review slots.
- [ ] **Web Analytics:** make sure it's switched on in the Vercel project (Analytics tab).

## Switching to a custom domain

1. Buy the domain (in the Vercel dashboard: Domains, or `vercel domains buy <name>`).
2. Add it to this project: Project → Settings → Domains → Add.
3. Set the env var `SITE_URL` (e.g. `https://nailswithlexus.com`) for Production in Project → Settings →
   Environment Variables. Canonicals, OG images, JSON-LD, sitemap and robots all follow it.
4. In Settings → Domains, edit `nails-with-lexus.vercel.app` and set it to **redirect (308)** to the new domain.
5. Redeploy production (push to main, or Deployments → Redeploy) and spot-check `/sitemap.xml` and a page's
   `<link rel="canonical">`.
6. Update the website link in the Google Business Profile, add the new domain to Search Console (submit the
   new `/sitemap.xml`), and change the Instagram bio link.

## TODO: questions for Lexus

These are deliberately left off the site until she answers them:

- [ ] **Hours:** which days and times does she take clients?
- [ ] **Appointment length:** roughly how long for Builder Gel, Gel-X, a gel manicure?
- [ ] **Deposit:** does she take one? How much, and how (Venmo, etc.)?
- [ ] **Cancellation / late policy:** notice needed, fees, grace period for running late?
- [ ] **Payment methods:** cash, Venmo, card?
- [ ] **How long sets last:** what she tells clients for Builder Gel vs Gel-X vs gel polish
- [ ] **Gel-X price:** shows "DM for pricing" until set. Add it in `src/content/site.ts`; it then also joins the JSON-LD offers (update `priceRange` in `page.tsx` if it's above $45).
- [ ] **Fills and removal:** does she offer fills or soak-off removal, and at what price?
- [ ] **Gallery tags:** confirm which sets are chrome or cat eye (01, 03, 05 are tagged that way now).
- [ ] **Reviews:** collect real client reviews (with permission) to fill the empty review slots.

Once answered: add FAQ entries in `src/app/page.tsx` and prices in `src/content/site.ts`.

## Later: request form (Resend)

Not built yet; DMs are the only booking path for now. The plan when it comes back:

- [ ] Lexus signs up for a free Resend account with her own email.
- [ ] Add `RESEND_API_KEY` and `BOOKING_TO_EMAIL` to Vercel and `.env.local` (server-only, never `NEXT_PUBLIC_`).
- [ ] Server action sends from `onboarding@resend.dev` to her email, with `reply_to` set to the client's email when given.
- [ ] Honeypot field + simple per-IP rate limit so spam can't burn the 100/day free quota.
- [ ] Loosen `form-action` in the CSP (`next.config.ts`) and update `/privacy` to describe what the form collects.
- [ ] When a domain is added, verify it in Resend and switch the from address.

## Making reels

The Instagram reels are generated, not hand-edited. Sources live in `video/`; everything they produce
(HyperFrames projects, renders, MP4s, covers, snapshots) goes to `./exports`, which is gitignored.

- `video/build-reels.mjs`: the photo reels (chrome, neutral, art, compilation). Shots are listed at the top of the file.
- `video/build-process.mjs` + `video/process-steps.json`: the cartoon "how it works" reels.
- `video/shared/fonts/`: Cherry Bomb One and Figtree (both SIL Open Font License).
- `video/showcase-plan.md`: rules, shot list and lengths.

Rules both scripts enforce: photos come only from `public/photos` (processed, metadata-free), and 13, 15 and the
wedding photo are refused. Reels are silent; audio gets added inside Instagram.

**1. Edit the steps.** In `video/process-steps.json`, change any `label` (5 words max) or the closing `photo`
(it must be a set actually done with that service). Keep each `anim` value from the list in the file's `_readme`.

**2. Regenerate the projects.**

```bash
node video/build-process.mjs   # -> exports/work/process/{builder-gel,gel-x,comparison}
node video/build-reels.mjs     # -> exports/work/reels/{chrome,neutral,art,compilation}
```

**3. Check and look at it** (from inside a project folder, e.g. `exports/work/process/builder-gel`):

```bash
npx --yes hyperframes@0.9.65 check              # must report ok; "no sound" is expected
npx --yes hyperframes@0.9.65 snapshot --review  # stills of every scene and cut
npx --yes hyperframes@0.9.65 preview            # optional: scrub it in the browser
```

**4. Render.**

```bash
npx --yes hyperframes@0.9.65 render --quality delivery -o ../render-builder-gel.mp4
```

**5. Export for Instagram** (from the repo root; strips metadata, keeps video only, cover = first frame):

```bash
ffmpeg -i exports/work/process/render-builder-gel.mp4 -map 0:v:0 -c copy -an -map_metadata -1 -movflags +faststart exports/process/reel-builder-gel.mp4
ffmpeg -i exports/process/reel-builder-gel.mp4 -frames:v 1 -q:v 2 -map_metadata -1 exports/process/cover-builder-gel.jpg
```

**Website loop** (only when the compilation changes; keep each file under 1 MB, then commit `public/media`):

```bash
ffmpeg -i exports/reel-compilation.mp4 -vf scale=540:960:flags=lanczos -c:v libx264 -preset veryslow -crf 24 -profile:v high -pix_fmt yuv420p -an -map_metadata -1 -movflags +faststart public/media/gallery-reel.mp4
ffmpeg -i exports/reel-compilation.mp4 -vf scale=540:960:flags=lanczos -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 -an -map_metadata -1 public/media/gallery-reel.webm
ffmpeg -i exports/reel-compilation.mp4 -frames:v 1 -vf scale=540:960:flags=lanczos -q:v 4 -map_metadata -1 public/media/gallery-reel-poster.jpg
```
