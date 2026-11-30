# Letterboxd Wrapped

A stateless Next.js + Tailwind CSS app that generates a **2026 (from last 50)** and **Last 50** Letterboxd Wrapped summary from a user's public RSS feed and TMDB metadata, with shareable image card export.

## Tech Stack & Dependencies

Built on Next.js 16 (App Router, TypeScript, React 19 + React Compiler) and Tailwind CSS v4:

- **`fast-xml-parser`** — Parses Letterboxd RSS XML while preserving `letterboxd:*` and `tmdb:*` tags.
- **`p-queue`** — Throttles TMDB API requests (`concurrency: 10`, `intervalCap: 20`, `interval: 1000`).
- **`motion`** — UI animations and transitions.
- **`lucide-react`** — Icons.
- **`html-to-image`** — Exports the shareable Wrapped summary card as an image.

Native patterns:

- **HTTP & Retries:** Native `fetch` + `AbortSignal.timeout(5000)` + lightweight retry helper for `429`/`5xx`.
- **State:** React `useState` holds the fetched Wrapped JSON so switching between **2026** and **Last 50** tabs makes zero extra API calls.

## Architecture

No database or cache is used; a single Route Handler orchestrates the pipeline per request:

```text
letterboxd-wrapped/
├── app/
│   ├── page.tsx                         # Home page with username search & Demo Profile
│   ├── [username]/page.tsx              # Direct shareable route for a user's Wrapped
│   └── api/wrapped/[username]/route.ts  # Orchestrator (export const maxDuration = 30)
├── components/
│   ├── WrappedApp.tsx                   # Client state, 2026 / Last-50 tab switching, data fetching
│   ├── WrappedView.tsx                  # Main Wrapped layout & sections
│   ├── SearchForm.tsx                   # Username input & Demo Profile trigger
│   ├── StatsGrid.tsx                    # Summary stats cards
│   ├── BarList.tsx                      # Horizontal bar charts (genres, decades, directors, etc.)
│   ├── HotTakesGrid.tsx                 # Rating vs. TMDB average hot takes
│   ├── ShareCard.tsx                    # Exportable summary card (html-to-image)
│   └── story/                           # Interactive 9:16 Wrapped story viewer & slides
│       ├── WrappedStoryShell.tsx        # Story player, progress bars, pause/resume, PNG share icon
│       └── slides/                      # Story slides (Intro, Genres, Verdicts, Podiums, CriticScore, HotTakes, Summary)
└── lib/
    ├── letterboxd.ts                    # Fetch RSS (no-store), strip lists, extract up to 50 movie logs
    ├── tmdb.ts                          # Deduplicate IDs, p-queue + retry fetch, strip fields
    ├── analytics.ts                     # Pure functions computing 2026 & Last-50 stats
    ├── toStoryUsers.ts                  # Maps WrappedBundle into story decks & slide sequence
    ├── shareSlide.ts                    # Exports current story slide as PNG (html-to-image)
    └── format.ts                        # Formatting helpers
```

## Getting Started

1. Install dependencies (uses `pnpm`):

   ```bash
   pnpm install
   ```

2. Set your TMDB API read access token in `.env.local`:

   ```bash
   TMDB_ACCESS_TOKEN=your_tmdb_bearer_token
   ```

3. Run the development server:

   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `pnpm dev` — Start the Next.js dev server
- `pnpm build` — Build for production
- `pnpm start` — Start the production server
- `pnpm lint` — Run `oxlint`
- `pnpm format` / `pnpm format:check` — Format or check formatting with `oxfmt`
- `pnpm typecheck` — Run `tsc --noEmit`

## Deploy on Vercel

Deploy to Vercel with `TMDB_ACCESS_TOKEN` configured in Environment Variables and **Fluid Compute** enabled (the route handler sets `export const maxDuration = 30`).
