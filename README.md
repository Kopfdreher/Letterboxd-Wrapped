![Letterboxd Wrapped](Letterboxd-Wrapped.png)

# Letterboxd Wrapped

Turn any public Letterboxd profile into a **Wrapped** summary in seconds — no account, login, or data export required.

**Try it live:** [letterboxd-wrapped.com](https://letterboxd-wrapped.com)

## Features

- **Instant & Stateless:** Enter any public Letterboxd username (or try the built-in **Demo Profile**) — nothing is stored in a database.
- **2026 & Last 50 Views:** Switch between your **2026** logs (from your last 50 entries) and your **Last 50** films overall with zero extra API calls.
- **Interactive Story Mode:** Tap through a 9:16 Wrapped story with progress bars, pause/resume, and one-click PNG slide export.
- **Shareable Summary Card:** Export a clean summary card as a PNG image.
- **Deep Stats & Hot Takes:** Explore top genres, decades, directors, ratings, critic score comparisons, and your biggest hot takes against TMDB averages.

## Getting Started

1. **Install dependencies** (uses `pnpm`):

   ```bash
   pnpm install
   ```

2. **Add your TMDB API read access token** in `.env.local`:

   ```bash
   TMDB_ACCESS_TOKEN=your_tmdb_bearer_token
   ```

3. **Run the development server:**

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

## How It Works

A single Next.js Route Handler fetches the user's public Letterboxd RSS feed, enriches up to 50 movie logs with TMDB metadata, and returns the computed stats to the client:

- **Framework:** Next.js 16 (App Router, TypeScript, React 19 + React Compiler) & Tailwind CSS v4
- **RSS Parsing:** `fast-xml-parser` (preserves `letterboxd:*` and `tmdb:*` tags)
- **TMDB Throttling:** `p-queue` (`concurrency: 10`, `intervalCap: 20`, `interval: 1000`) with native `fetch`, `AbortSignal.timeout(5000)`, and retries for `429`/`5xx`
- **UI & Export:** `motion`, `lucide-react`, and `html-to-image`

## Project Structure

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

## Deploy on Vercel

Deploy to Vercel with `TMDB_ACCESS_TOKEN` configured in Environment Variables and **Fluid Compute** enabled (the route handler sets `export const maxDuration = 30`).
