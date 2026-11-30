'use client'

import { motion } from 'motion/react'
import { getGifForStat } from '@/lib/mediaMap'
import type { StorySlideProps } from './IntroSlide'

export function GenresSlide({ data, label }: StorySlideProps) {
  const topGenres = data.topGenres.slice(0, 5)
  const maxCount = topGenres[0]?.count ?? 1
  const gifSrc = getGifForStat(data)

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {label} · Top Genres
        </p>
        <h2 className="text-2xl font-bold text-white">What You Watched</h2>
      </div>

      <div className="space-y-3">
        {topGenres.length === 0 ? (
          <p className="text-sm text-zinc-400">No genre data available.</p>
        ) : (
          topGenres.map((genre, index) => {
            const widthPct = Math.max(
              12,
              Math.round((genre.count / maxCount) * 100),
            )
            return (
              <motion.div
                key={genre.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="space-y-1"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-100">
                    {genre.name}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {genre.count} {genre.count === 1 ? 'watch' : 'watches'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-emerald-400"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </motion.div>
            )
          })
        )}
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3">
        <img
          src={gifSrc}
          alt="Genre reaction"
          className="h-12 w-12 shrink-0 rounded-xl bg-zinc-800 object-cover"
        />
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wider text-zinc-400">
            Top Vibe
          </p>
          <p className="truncate text-sm font-semibold text-white">
            {topGenres[0]?.name ?? 'Eclectic'}
          </p>
        </div>
      </div>
    </div>
  )
}
