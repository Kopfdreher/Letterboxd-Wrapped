'use client'

import { Film } from 'lucide-react'
import { motion } from 'motion/react'
import type { WrappedData } from '@/lib/analytics'

export interface StoryItemControls {
  pause: () => void
  resume: () => void
  next?: () => void
  prev?: () => void
}

export interface StorySlideProps extends StoryItemControls {
  data: WrappedData
  label: string
}

export function IntroSlide({ data, label }: StorySlideProps) {
  const backdrops = data.backdrops.slice(0, 4)
  const hours = Math.round(data.totalMinutes / 60)
  const movieWord = data.movieCount === 1 ? 'movie' : 'movies'
  const showWord = data.tvCount === 1 ? 'show' : 'shows'

  const preferenceLine =
    data.tvCount === 0
      ? 'Strictly a movie person.'
      : data.movieCount > data.tvCount * 2
        ? 'You really do prefer them movies.'
        : data.tvCount > data.movieCount
          ? 'Shows had you hooked this time.'
          : 'A pretty balanced mix of both.'

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-950 p-6 pt-16 text-zinc-100">
      {backdrops.length > 0 && (
        <div className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-30">
          {backdrops.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              className="h-full w-full object-cover"
            />
          ))}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/60" />

      <div className="relative z-10 space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          <Film className="h-3.5 w-3.5" />
          {label}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 space-y-4"
      >
        <div>
          <p className="text-sm font-medium text-zinc-400">
            Letterboxd Wrapped
          </p>
          <h1 className="truncate text-3xl font-bold tracking-tight text-white">
            @{data.username}
          </h1>
        </div>

        <div className="space-y-2 text-lg leading-snug font-medium text-zinc-200">
          <p>
            You watched{' '}
            <span className="font-bold text-emerald-400">
              {data.movieCount}
            </span>{' '}
            {movieWord} and{' '}
            <span className="font-bold text-emerald-400">{data.tvCount}</span>{' '}
            {showWord}.
          </p>
          <p className="text-zinc-300">{preferenceLine}</p>
          <p>
            That&apos;s{' '}
            <span className="font-bold text-white">
              {hours.toLocaleString()} hours
            </span>{' '}
            in total.
          </p>
        </div>

        {(data.rewatchCount > 0 || data.averageRating !== null) && (
          <p className="text-xs text-zinc-400">
            {data.rewatchCount > 0 &&
              `${data.rewatchCount} ${data.rewatchCount === 1 ? 'rewatch' : 'rewatches'}`}
            {data.rewatchCount > 0 && data.averageRating !== null && ' · '}
            {data.averageRating !== null && `Avg rating ${data.averageRating}★`}
          </p>
        )}
      </motion.div>

      <div className="relative z-10 text-xs text-zinc-500">
        Tap right to continue · Swipe to switch deck
      </div>
    </div>
  )
}
