# Letterboxd Wrapped

A stateless Next.js + Tailwind CSS MVP that generates a **2026 (from last 50)** and **Last 50** Letterboxd Wrapped summary from a user's public RSS feed and TMDB metadata.

## Tech Stack & Dependencies

Built on Next.js (App Router, TypeScript) and Tailwind CSS with **only 2 extra packages**:

- **`fast-xml-parser`** — Parses Letterboxd RSS XML while preserving `letterboxd:*` and `tmdb:*` tags.
- **`p-queue`** — Throttles TMDB API requests (`concurrency: 10`, `intervalCap: 20`, `interval: 1000`).

Everything else uses native APIs:

- **HTTP & Retries:** Native `fetch` + `AbortSignal.timeout(5000)` + lightweight retry helper for `429`/`5xx`.
- **Charts & UI:** Pure Tailwind CSS horizontal bars, grids, and transitions.
- **State:** React `useState` holds the fetched Wrapped JSON so switching between **2026** and **Last 50** tabs makes zero extra API calls.

## Architecture

No database or cache is used; a single Route Handler orchestrates the pipeline per request:

```text
letterboxd-wrapped/
├── app/
│   ├── page.tsx                         # Username input, loading state, 2026 / Last-50 views
│   └── api/wrapped/[username]/route.ts  # Orchestrator (export const maxDuration = 30)
└── lib/
    ├── letterboxd.ts                    # Fetch RSS (no-store), strip lists, extract tmdbIds
    ├── tmdb.ts                          # Deduplicate IDs, p-queue + retry fetch, strip fields
    └── analytics.ts                     # Pure functions computing 2026 & Last-50 stats
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set your TMDB API read access token in `.env.local`:

   ```bash
   TMDB_ACCESS_TOKEN=your_tmdb_bearer_token
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy on Vercel

Deploy to Vercel with `TMDB_ACCESS_TOKEN` configured in Environment Variables and **Fluid Compute** enabled (the route handler sets `export const maxDuration = 30`).
