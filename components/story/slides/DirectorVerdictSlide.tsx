'use client'

import { Clapperboard, Heart, ThumbsDown } from 'lucide-react'
import type { RankedItem } from '@/lib/analytics'
import { StoryMediaCard } from '../StoryMediaCard'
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
    <StoryMediaCard
      imageUrl={item?.profileUrl}
      imageAlt={item?.name ?? badge}
      fallback={<Icon className="h-6 w-6" />}
    >
      <div className="p-3.5">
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
    </StoryMediaCard>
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
