# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Portfolio/catalog site for the visual artist (artista plástica) Patricia Wilde. Next.js 14 (App Router), React 18, TypeScript (strict), Tailwind CSS 3 with a custom palette. The README is written for non-technical maintainers.

- **Language:** the site is in Rioplatense Spanish (voseo). Identifiers, routes and comments are in Spanish too. Keep it that way.
- **Visual style:** sober and minimalist, with the artworks at the center. Don't add decoration that competes with the images.
- **No e-shop:** inquiries go through a WhatsApp button and the contact form (Web3Forms). See "Contact" below.
- **Catalog:** static, 105 artworks in `src/data/cuadros.ts`. Series are in `src/data/series.ts` and contact details in `src/lib/contacto.ts`.
- **Images:** hosted on Cloudinary under cloud name `y35yxmpz`, with flat URLs (no subfolders): `.../image/upload/<archivo>.jpg`.
- **Deploy target:** Vercel, free plan.
- **Never commit `.env.local` to git.** It's already in `.gitignore`, and so is `env.download`, a copy of it in the project root.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; also the main type-check (no separate tsc script)
npm run lint    # next lint — no .eslintrc exists yet, so the first run prompts interactively to create one
```

There is no test suite.

## Architecture

**No database or CMS — the catalog is static TypeScript data.**
- `src/data/cuadros.ts` — array of every artwork (`Cuadro`), plus lookup helpers like `getCuadroBySlug`.
- `src/data/series.ts` — artwork series (`Serie`) and `getSerieBySlug`.
- `src/data/types.ts` — the `Cuadro` / `Serie` types.

`Cuadro.serie` holds a series slug; an empty string means an "obra independiente" (not in any series), which the gallery filter and detail navigation treat as its own group (`'independientes'`). `slug` must be unique — it's the URL (`/galeria/[slug]`) and the `generateStaticParams` key. `precio: null` means "consultar precio"; `precio` is kept for a possible future e-shop (deliberately not implemented). There is intentionally no availability/sold status: every artwork shows the WhatsApp inquiry button.

**Images are served from Cloudinary**, not `public/`: `cuadros.ts` builds URLs from a `CDN` constant (`res.cloudinary.com/y35yxmpz/...`), and `next.config.js` whitelists that host/path for `next/image`. The README's instruction to put images in `public/cuadros/` is outdated (a few legacy files remain there).

**Pages** (`src/app/`): home, `sobre-ella`, `galeria` (+ `[slug]` detail), `series` (+ `[slug]`), `contacto`. Detail pages are statically generated from the data files.

**Context-aware prev/next navigation:** `CuadroCard` links to a detail page with `?contexto=<serie slug | 'independientes'>&origen=<'galeria' | 'series'>`. `galeria/[slug]/page.tsx` uses these to restrict prev/next to the same filtered list and to pick the "volver" link (back to the series page, or to `/galeria?filtro=...`). `GaleriaFiltrable` (client component) reads its initial filter from `?filtro=`. Preserve these params when touching cards or navigation.

**Contact:**
- `src/lib/contacto.ts` centralizes the WhatsApp number and email and builds `wa.me` / `mailto:` links. `getWhatsappLink` returns `null` when the number is empty, and `BotonesConsulta` then renders nothing — components must handle that case. `BotonesConsulta` currently shows only the WhatsApp button (email is covered by the contact form), despite the README describing two buttons.
- `FormularioContacto` (client component) posts **directly from the browser** to `https://api.web3forms.com/submit` using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (from `.env.local`). `src/app/api/contacto/route.ts` is a leftover server-side version that reads `WEB3FORMS_ACCESS_KEY`. Nothing calls it right now.

**Styling:** custom Tailwind palette in `tailwind.config.js` (`paper`, `paperdeep`, `ink`, `inksoft`, `earth`, `sky`, `gold`, `line`), `max-w-site` (1320px), and fonts Fraunces (`font-display`) / Public Sans (`font-sans`) loaded via `next/font` in `layout.tsx` as CSS variables. Use these tokens rather than raw colors.

Import alias: `@/*` → `src/*`.

## Deploy

Vercel, free plan. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` as an environment variable there. `NEXT_PUBLIC_` vars are inlined at build time, so redeploy after changing it.
