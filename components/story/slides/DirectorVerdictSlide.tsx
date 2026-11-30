'use client'

import { Clapperboard, Heart, ThumbsDown } from 'lucide-react'
import type { RankedItem } from '@/lib/analytics'
import type { StorySlideProps } from './IntroSlide'

function DirectorCard({
  badge,
  icon: Icon,
  accentClass,
  item,
}: {
  badge: string
  icon: typeof Clapperboard
  accentClass: string
  item: RankedItem | null | undefined
}) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3.5">
      {item?.profileUrl ? (
        <>
          <img
            src={item.profileUrl}
            alt={item.name}
            className="h-14 w-14 shrink-0 rounded-xl object-cover bg-zinc-800"
          />
        </>
      ) : (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-zinc-500">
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

export function DirectorVerdictSlide({ data, label }: StorySlideProps) {
  const mostWatched = data.topDirectors[0]

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {label} · Director Verdict
        </p>
        <h2 className="text-2xl font-bold text-white">Behind the Camera</h2>
      </div>

      <div className="space-y-3">
        <DirectorCard
          badge="Most Watched"
          icon={Clapperboard}
          accentClass="text-emerald-400"
          item={mostWatched}
        />
        <DirectorCard
          badge="Most Loved"
          icon={Heart}
          accentClass="text-rose-400"
          item={data.mostLovedDirector}
        />
        <DirectorCard
          badge="Most Disliked"
          icon={ThumbsDown}
          accentClass="text-amber-400"
          item={data.mostDislikedDirector}
        />
      </div>

      <p className="text-xs text-zinc-500">@{data.username}</p>
    </div>
  )
}
