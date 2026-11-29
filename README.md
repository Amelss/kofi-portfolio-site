# Kofi Kwei-Armah — Portfolio (production build)

Next.js (App Router) · TypeScript · Tailwind CSS · Contentful CMS.
The production rebuild of the prototype in `../kofi-portfolio`.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in your Contentful keys
npm run dev
```

Open <http://localhost:3000>. The site runs **before** Contentful is connected —
pages show empty states and a banner until you add keys to `.env.local`.

## Environment variables (`.env.local`)

| Variable | Where to find it |
|---|---|
| `CONTENTFUL_SPACE_ID` | Contentful → Settings → General settings |
| `CONTENTFUL_ENVIRONMENT` | usually `master` |
| `CONTENTFUL_DELIVERY_TOKEN` | Settings → API keys → Content Delivery token |
| `CONTENTFUL_PREVIEW_TOKEN` | Settings → API keys → Content Preview token (optional) |
| `CONTENTFUL_PREVIEW` | `true` to fetch drafts in dev (optional) |

Keys live only in `.env.local`, which is gitignored. Never commit real tokens.

## Project structure

```
app/
  layout.tsx            # fonts, metadata, header + footer (fetches siteSettings)
  globals.css           # design tokens + component classes (Tailwind @layer)
  page.tsx              # Home
  about/ campaigns/ content/ social/ photography/ contact/   # one route each
components/              # SiteHeader, SiteFooter, Marquee, Media, PageHeader, …
lib/
  contentful.ts         # client factory (delivery / preview)
  queries.ts            # typed fetchers + CONTENT_TYPES id map
  nav.ts                # default navigation
types/contentful.ts     # domain types for every content model
```

## Contentful content model

Create these content types (IDs must match `CONTENT_TYPES` in `lib/queries.ts`):

- **`siteSettings`** (single) — `siteTitle`, `tagline`, `email`, `locations`, `socialLinks`, `footerBlurb`, `navigation`
- **`aboutPage`** (single) — `displayName`, `role`, `introLead`, `biography` (rich text), `portrait`, `detailImages`, `approach`, `capabilities`
- **`campaign`** — `title`, `slug`, `category`, `year`, `cardSpan` (wide/narrow/full), `shortDescription`, `featuredImage`, `gallery`, `heroVideoUrl`, `brief`, `idea` (rich text), `externalLinks`, `order`
- **`contentProject`** — `title`, `slug`, `category`, `year`, `duration`, `description`, `posterImage`, `videoUrl`, `order`
- **`socialConcept`** — `title`, `slug`, `category`, `layoutVariant` (feed/grid/stories), `intro`, `posts`, `externalLinks`, `order`
- **`photoSeries`** — `title`, `slug`, `category`, `year`, `theme`, `intro`, `featured`, `gallery` → `photograph`, `externalLinks`, `order`
- **`photograph`** — `image`, `caption`, `category`, `ratio` (3:2/2:3/1:1/16:9), `cardSpan`, `order`

> If your type/field IDs differ, update `CONTENT_TYPES` and the mappers in
> `lib/queries.ts` — that's the single place the CMS shape is bound to the UI.

Full component + design-system reference lives in the prototype's
`docs/component-design-inventory.md`.

## Design system

Tokens are in `tailwind.config.ts` (colours) and `app/globals.css` (type scale,
spacing, marquee, media). One warm earth palette, single vermilion accent
(`#E2502B`). Fonts: Fraunces (display) + Space Grotesk (sans) via `next/font`.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Status / next steps

Scaffold: routing, layout, Contentful data layer, design tokens and
page structures are in place. Still to do when filling out:

- Build the full **editorial grid** (14STROKE16-style card rows + contact-sheet
  grids) on Campaigns / Photography once real imagery is in Contentful.
- Lightbox, scroll-reveal and video player interactions (ported from prototype).
- Wire the contact form to a real service (API route / Formspree / Resend).
- Add `next/image` loader tuning, sitemap, and per-page Open Graph metadata.
