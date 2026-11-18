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
| Colors, type, motion | `src/app/globals.css` |

## Photos

Originals go in `./photos`. The **filename is the only link** between code and image.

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

Not built yet; DMs are the only booking path for now. `src/components/RequestForm.tsx` holds a commented-out
sketch. The plan when it comes back:

- [ ] Lexus signs up for a free Resend account with her own email.
- [ ] Add `RESEND_API_KEY` and `BOOKING_TO_EMAIL` to Vercel and `.env.local` (server-only, never `NEXT_PUBLIC_`).
- [ ] Server action sends from `onboarding@resend.dev` to her email, with `reply_to` set to the client's email when given.
- [ ] Honeypot field + simple per-IP rate limit so spam can't burn the 100/day free quota.
- [ ] When a domain is added, verify it in Resend and switch the from address.
