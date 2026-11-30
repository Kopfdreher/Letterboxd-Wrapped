'use client'

import { Flame } from 'lucide-react'
import type { StorySlideProps } from './IntroSlide'

export function HotTakesSlide({ data, label }: StorySlideProps) {
  const hotTakes = data.hotTakes.slice(0, 3)

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          <Flame className="h-3.5 w-3.5" />
          {label} · Hot Takes
        </p>
        <h2 className="text-2xl font-bold text-white">Your Hottest Takes</h2>
      </div>

      <div className="space-y-3">
        {hotTakes.length === 0 ? (
          <p className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-400">
            Rate more films to unlock your hottest takes vs. TMDB.
          </p>
        ) : (
          hotTakes.map((take) => {
            const isPositive = take.diff >= 0
            const diffLabel = `${isPositive ? '+' : ''}${take.diff.toFixed(1)}★`
            return (
              <div
                key={take.title}
                className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3"
              >
                {take.posterUrl ? (
                  <>
                    <img
                      src={take.posterUrl}
                      alt={take.title}
                      className="h-16 w-11 shrink-0 rounded-lg object-cover"
                    />
                  </>
                ) : (
                  <div className="h-16 w-11 shrink-0 rounded-lg bg-zinc-800" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {take.title}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    You: {take.userRating}★ · TMDB: {take.tmdbRating}★
                  </p>
                  {take.review && (
                    <p className="mt-1 line-clamp-8 text-[11px] italic leading-snug text-zinc-300">
                      &ldquo;{take.review}&rdquo;
                    </p>
                  )}
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                    isPositive
                      ? 'bg-emerald-400/15 text-emerald-400'
                      : 'bg-rose-400/15 text-rose-400'
                  }`}
                >
                  {diffLabel}
                </span>
              </div>
            )
          })
        )}
      </div>

      <p className="text-xs text-zinc-500">
        Compared to TMDB community average
      </p>
    </div>
  )
}
