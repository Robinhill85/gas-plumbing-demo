# Gas Plumbing Demo

A demo marketing website for a fictional UK gas & plumbing business, built quickly with [Claude Code](https://claude.com/claude-code) as a starting point for further development.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Other commands

```bash
npm run build    # production build
npm start        # run the production build
npm run lint     # eslint
```

## Where things live

- `app/lib/site.ts` — business details (name, phone, address, hours). **Edit here**, not inside pages.
- `app/globals.css` — Tailwind v4 theme tokens (brand colors, etc.).
- `app/page.tsx` — homepage.
- `app/{about,services,book,contact}/` — other pages.
- `app/components/` — header, footer, floating CTA.

## Working with Claude Code

See [`AGENTS.md`](./AGENTS.md) for context an AI coding agent (or a new human contributor) needs to be productive on this project — stack notes, file layout, what's stubbed, and what to work on next.

## Status

This is a demo. Forms are UI-only (not wired to a backend), testimonials are placeholder copy, and business details in `app/lib/site.ts` need to be replaced with real ones before going live. See the "Things that are stubbed" section in `AGENTS.md`.
