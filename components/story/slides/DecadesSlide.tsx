'use client'

import { motion } from 'motion/react'
import { Calendar } from 'lucide-react'
import type { StorySlideProps } from './IntroSlide'

export function DecadesSlide({ data, label }: StorySlideProps) {
  const topDecades = data.decades.slice(0, 5)
  const maxCount = Math.max(...topDecades.map((d) => d.count), 1)
  const topEra = data.topDecade?.name ?? topDecades[0]?.name ?? 'Timeless'

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {label} · Decades
        </p>
        <h2 className="text-2xl font-bold text-white">When It Was Made</h2>
      </div>

      <div className="space-y-3">
        {topDecades.length === 0 ? (
          <p className="text-sm text-zinc-400">No decade data available.</p>
        ) : (
          topDecades.map((decade, index) => {
            const widthPct = Math.max(
              12,
              Math.round((decade.count / maxCount) * 100),
            )
            return (
              <motion.div
                key={decade.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="space-y-1"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-100">
                    {decade.name}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {decade.count} {decade.count === 1 ? 'watch' : 'watches'}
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
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-emerald-400">
          <Calendar className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wider text-zinc-400">
            Top Era
          </p>
          <p className="truncate text-sm font-semibold text-white">{topEra}</p>
        </div>
      </div>
    </div>
  )
}
