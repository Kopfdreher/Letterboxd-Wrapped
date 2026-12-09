'use client'

import { Clock, Film, RotateCcw, Tv } from 'lucide-react'
import { motion } from 'motion/react'
import { formatRuntime } from '@/lib/format'
import type { StorySlideProps } from './IntroSlide'

export function StatsSlide({ data, label }: StorySlideProps) {
  const cards = [
    {
      icon: Clock,
      title: 'Total Watch Time',
      value: formatRuntime(data.totalMinutes),
      sub: `${data.totalMinutes.toLocaleString()} minutes`,
    },
    {
      icon: Film,
      title: 'Movies vs. TV',
      value: `${data.movieCount} / ${data.tvCount}`,
      sub: `${data.movieCount} films · ${data.tvCount} series`,
    },
    {
      icon: RotateCcw,
      title: 'Rewatches',
      value: String(data.rewatchCount),
      sub:
        data.rewatchCount > 0
          ? 'Comfort watches in rotation'
          : 'All first-time watches',
    },
  ]

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF5C35]">
          {label} · By the Numbers
        </p>
        <h2 className="text-2xl font-bold text-white">Your Screen Time</h2>
      </div>

      <div className="space-y-3">
        {cards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.12 }}
              className="rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                <Icon className="h-4 w-4 text-[#FF5C35]" />
                {card.title}
              </div>
              <p className="mt-1.5 text-2xl font-bold text-white">
                {card.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">{card.sub}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1">
          <Tv className="h-3.5 w-3.5" />
          Avg rating: {data.averageRating ? `${data.averageRating}★` : '—'}
        </span>
        <span>@{data.username}</span>
      </div>
    </div>
  )
}
