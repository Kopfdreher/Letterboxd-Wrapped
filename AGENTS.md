<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Overview: Letterboxd Wrapped (Stateless MVP)

### Stack & Constraints

- **Framework:** Next.js (App Router, TypeScript) + Tailwind CSS.
- **Dependencies:** Keep external packages to **only 2** on top of Next.js + Tailwind:
  - `fast-xml-parser` — parses Letterboxd RSS XML while preserving `letterboxd:*` and `tmdb:*` tags.
  - `p-queue` — throttles TMDB requests (`concurrency: 10`, `intervalCap: 20`, `interval: 1000`).
- **Native-only patterns:**
  - Use native `fetch` + `AbortSignal.timeout(5000)` + a small retry helper for HTTP `429`/`5xx` (no `axios` or `p-retry`).
  - Use pure Tailwind CSS for charts, bars, grids, and transitions (no `recharts` or `motion`).
  - Use React `useState` for the fetched Wrapped JSON so switching between **2026** and **Last 50** tabs triggers zero extra API calls.
- **Stateless:** No database or cache; one Route Handler handles the entire pipeline per request.

### Architecture & File Map

```text
letterboxd-wrapped/
├── app/
│   ├── page.tsx                         # Username input, loading state, 2026 / Last-50 views, Demo Profile, TMDB attribution
│   └── api/wrapped/[username]/route.ts  # Orchestrator (export const maxDuration = 30)
└── lib/
    ├── letterboxd.ts                    # Fetch RSS (cache: "no-store"), drop letterboxd-list-* GUIDs, extract up to 50 movie logs
    ├── tmdb.ts                          # Deduplicate tmdbIds, p-queue + retry fetch, strip to needed fields
    └── analytics.ts                     # Pure functions computing 2026 (from last 50) & Last-50 stats
```

### Environment Variables

- `TMDB_ACCESS_TOKEN`: Required for `GET /3/movie/{id}?append_to_response=credits` requests.
