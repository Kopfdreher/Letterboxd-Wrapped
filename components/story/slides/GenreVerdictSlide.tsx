'use client'

import { Film, Heart, ThumbsDown } from 'lucide-react'
import type { RankedItem } from '@/lib/analytics'
import type { StorySlideProps } from './IntroSlide'

function GenreCard({
  badge,
  icon: Icon,
  accentClass,
  item,
  posterUrl,
}: {
  badge: string
  icon: typeof Film
  accentClass: string
  item: RankedItem | null | undefined
  posterUrl?: string | null
}) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3.5">
      {posterUrl ? (
        <>
          <img
            src={posterUrl}
            alt={item?.name ?? badge}
            className="h-14 w-10 shrink-0 rounded-lg object-cover bg-zinc-800"
          />
        </>
      ) : (
        <div className="flex h-14 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-zinc-500">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div
          className={`flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${accentClass}`}
        >
          <Icon className="h-3.5 w-3.5" />
          <span>{badge}</span>
        </div>
        <p className="truncate text-base font-bold text-white">
          {item?.name ?? '—'}
        </p>
        {item && (
          <p className="text-xs text-zinc-400">
            {item.count} {item.count === 1 ? 'watch' : 'watches'}
            {item.averageRating !== null ? ` · ★ ${item.averageRating}` : ''}
          </p>
        )}
      </div>
    </div>
  )
}

export function GenreVerdictSlide({ data, label }: StorySlideProps) {
  const mostWatched = data.topGenres[0]
  const posters = data.hotTakes
    .map((t) => t.posterUrl)
    .filter((p): p is string => Boolean(p))

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {label} · Genre Verdict
        </p>
        <h2 className="text-2xl font-bold text-white">Your Genre Mood</h2>
      </div>

      <div className="space-y-3">
        <GenreCard
          badge="Most Watched"
          icon={Film}
          accentClass="text-emerald-400"
          item={mostWatched}
          posterUrl={posters[0] ?? data.backdrops[0]}
        />
        <GenreCard
          badge="Most Loved"
          icon={Heart}
          accentClass="text-rose-400"
          item={data.mostLovedGenre}
          posterUrl={posters[1] ?? data.backdrops[1]}
        />
        <GenreCard
          badge="Most Disliked"
          icon={ThumbsDown}
          accentClass="text-amber-400"
          item={data.mostDislikedGenre}
          posterUrl={posters[2] ?? data.backdrops[2]}
        />
      </div>

      <p className="text-xs text-zinc-500">@{data.username}</p>
    </div>
  )
}
