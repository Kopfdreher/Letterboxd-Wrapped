import Image from 'next/image'
import { motion } from 'motion/react'
import { Flame } from 'lucide-react'
import type { HotTake } from '@/lib/analytics'

export function HotTakesGrid({ hotTakes }: { hotTakes: HotTake[] }) {
  if (hotTakes.length === 0) return null

  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400">
        <Flame className="h-4 w-4 text-orange-400" aria-hidden="true" />
        Top 3 Hottest Takes (You vs. TMDB)
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {hotTakes.map((take, idx) => {
          const isHigher = take.diff > 0
          return (
            <motion.article
              key={take.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60"
            >
              {take.posterUrl ? (
                <Image
                  src={take.posterUrl}
                  alt={take.title}
                  width={342}
                  height={513}
                  unoptimized
                  className="h-64 w-full object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center bg-zinc-800 text-sm text-zinc-500">
                  No poster
                </div>
              )}
              <div className="space-y-2 p-4">
                <h3 className="truncate font-semibold">{take.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">
                    You {take.userRating}★ · TMDB {take.tmdbRating}★
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-xs font-semibold ${
                      isHigher
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-orange-500/20 text-orange-300'
                    }`}
                  >
                    {isHigher ? `+${take.diff}` : take.diff}
                  </span>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
