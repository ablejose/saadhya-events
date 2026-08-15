# SAADHYA — Kerala Events & Catering

Celebrations, crafted. · സാധ്യ

A cinematic, conversion-focused marketing site for a premium Kerala event-management
and catering business — weddings, corporate galas, cultural/temple events, private
celebrations, and traditional Sadhya / live catering.

Built on the same stack family as the jewellery sites (Next.js 14 · Tailwind · GSAP +
Lenis · motion · Cloudinary · Vercel), so it deploys the same way.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Build / production:

```bash
npm run build
npm run start
```

Deploy: push to `main` and import the repo on Vercel (zero config).

---

## What must be replaced before go-live (`<REPLACE>`)

Everything else is real, shippable content. Only these need swapping:

| What | Where | Notes |
| --- | --- | --- |
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` (falls back to `config/site.ts`) | Digits only: country code + number, **no `+`, no spaces** (e.g. `919846000000`). Powers every WhatsApp CTA + pre-filled `wa.me` links. |
| Phone number | `site.phone` in `config/site.ts` | Display + `tel:` links. |
| Hero video | `HERO_VIDEO` in `config/site.ts` | Upload the real montage to Cloudinary (`saadhya-events/hero.mp4`). A muted, looped ≤8s/720p clip. |
| Section / gallery images | `HERO_POSTER`, `CATERING_IMAGE`, `ABOUT_IMAGE_*` in `config/site.ts`; `gallery` in `config/gallery.ts` | Currently Unsplash placeholders that render out of the box; swap for real Cloudinary stills (use the `cld()` helper). |
| Business details | `config/site.ts` | Name, email, address, Instagram, map, service areas. |
| Social image | `public/og.jpg` (1200×630) | Referenced by Open Graph / Twitter metadata. |

The Cloudinary cloud name (`kmbdkpu1`, same account as the jewellery sites) is set in
`config/site.ts` / `.env`. Placeholder images fall back to a deterministic image if a URL
ever 404s (see `components/ui/Img.tsx`), so the layout never shows a broken image.

---

## Enquiry handling

This build uses a **no-backend** enquiry flow (WhatsApp + `mailto`), so there is no
server key to manage. The form (`react-hook-form` + `zod`, with a honeypot) validates
inline and opens WhatsApp with the enquiry pre-filled; an email fallback is always shown.

To add server-side email later (e.g. Resend), create `app/api/enquiry/route.ts`, set
`RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`, and POST the form there instead of opening `wa.me`.

---

## Architecture

- `app/layout.tsx` — fonts (Fraunces / Manrope / Noto Serif Malayalam), metadata,
  LocalBusiness + Caterer JSON-LD, and global chrome (`SmoothScroll`, `Header`,
  `CustomCursor`, `WhatsAppFab`).
- `components/SmoothScroll.tsx` — Lenis smooth scroll driving GSAP ScrollTrigger.
  Disabled under `prefers-reduced-motion` and on coarse pointers.
- `components/Reveal.tsx` — reusable scroll-reveal primitive (GSAP, `gsap.context()`
  cleanup, `once: true`).
- `sections/*` — one file per page section, composed in `app/page.tsx`.
- `config/*` — all copy and content live here as typed config; edit without touching
  components.
- Routes: `/` (long-scroll home), `/services/[slug]`, `/gallery`, `/about`, `/contact`,
  plus `sitemap.ts` and `robots.ts`.

All GSAP imports are dynamic inside `useEffect` to avoid SSR/hydration issues.

---

## Design system

Warm editorial cinema: a dark cinematic hero opening into a bright ivory/cream body.
Tokens live in `app/globals.css` (`:root`) and `tailwind.config.ts`:
temple green `--emerald`, brass gold `--gold`, terracotta spark `--terracotta`,
ivory/cream canvas. Type helpers: `.display`, `.eyebrow`, `.body-copy`, `.mal`.

---

## Performance & accessibility

Cloudinary `f_auto,q_auto` + `loading="lazy"` + reserved aspect-ratios; `next/font`
with `display: swap`; one `<h1>` (hero); semantic `<section aria-labelledby>`; real
`<nav>`; labelled fields; focus-trapped drawer/lightbox with visible gold focus rings;
descriptive alt text. Targets: LCP < 2.5s, CLS < 0.1, INP < 200ms.

---

Version 1.0 · Author: Able
