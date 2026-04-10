# Gas Plumbing Demo — Agent Notes

A demo marketing website for a fictional UK gas & plumbing business ("Northfield Gas & Plumbing"). Built quickly with Claude Code as a starting point — designed to be picked up and extended further.

## Stack

- **Next.js 16** (App Router) — note: this is newer than your training data, see warning at the bottom of this file
- **React 19**
- **Tailwind CSS v4** (uses the new `@theme inline` CSS-first config in `app/globals.css` — no `tailwind.config.js`)
- **TypeScript**
- No backend, no database, no auth — pure static marketing site so far

## Project layout

```
app/
  layout.tsx          Root layout, header + footer + floating CTA
  page.tsx            Homepage (hero, services grid, testimonials, CTA)
  globals.css         Tailwind v4 theme tokens (brand/accent colors)
  lib/site.ts         Single source of truth for business name, phone,
                      service area, hours, etc. Edit here, not in pages.
  components/
    Header.tsx        Top nav
    Footer.tsx        Site footer
    FloatingCTA.tsx   Sticky call/book button
  about/page.tsx      About page
  services/page.tsx   Services page
  contact/
    page.tsx
    ContactForm.tsx   Client component, no backend wired up yet
  book/
    page.tsx
    BookingForm.tsx   Client component, no backend wired up yet
```

## How to run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run lint
```

## Editing business details

All copy that depends on the business (name, phone, address, hours, service areas, Gas Safe number, years of experience) lives in `app/lib/site.ts`. Change it once there and it propagates across pages. Don't hardcode these in individual page files.

## Design tokens

Brand colors are defined in `app/globals.css` under `@theme inline`:
- `brand` / `brand-dark` / `brand-light` — blues
- `accent` / `accent-dark` — oranges (CTA buttons)
- `surface`, `border`, `muted`, `foreground` — neutrals

Use Tailwind utilities like `bg-brand`, `text-accent`, `border-border`.

## Things that are stubbed and need real work

- **Booking form** (`app/book/BookingForm.tsx`) — UI only, doesn't submit anywhere. Needs a backend or form service (Resend, Formspree, a Next.js route handler, etc.).
- **Contact form** (`app/contact/ContactForm.tsx`) — same.
- **Phone number, address, Gas Safe number** in `app/lib/site.ts` are placeholders — replace with the real business details before going live.
- **Testimonials** on the homepage are hardcoded fakes in `app/page.tsx`.
- **No real images** — uses emoji icons and SVG. Add real photography for production.
- **No SEO metadata** beyond defaults — add proper `metadata` exports per page.
- **No analytics, no cookie banner.**

## Next.js 16 — important

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

If you're using Claude Code, it will respect this. If you're hand-writing code, be aware that things like params, dynamic APIs, and caching defaults have changed from older Next.js versions.
