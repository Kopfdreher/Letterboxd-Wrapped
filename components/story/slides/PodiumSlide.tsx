'use client'

import { Calendar, Clapperboard, Users } from 'lucide-react'
import type { RankedItem } from '@/lib/analytics'
import type { StorySlideProps } from './IntroSlide'

interface PodiumSlideConfig {
  eyebrow: string
  title: string
  items: (RankedItem & { imageUrl?: string | null })[]
  username: string
  fallbackIcon: typeof Users
  unitLabel: string
}

function formatCountWithRating(item: RankedItem, unitLabel: string): string {
  const countText = `${item.count} ${item.count === 1 ? unitLabel : `${unitLabel}es`}`
  return item.averageRating !== null
    ? `${countText} · ★ ${item.averageRating}`
    : countText
}

function PodiumLayout({
  eyebrow,
  title,
  items,
  username,
  fallbackIcon: FallbackIcon,
  unitLabel,
}: PodiumSlideConfig) {
  const topThree = items.slice(0, 3)

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>

      {topThree.length === 0 ? (
        <p className="text-sm text-zinc-400">Not enough data yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          {topThree.map((item, idx) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-2xl border-2 border-black bg-zinc-900 shadow-[4px_4px_0px_0px_#000]"
            >
              <div className="relative h-36 w-full bg-zinc-800">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-zinc-500">
                    <FallbackIcon className="h-6 w-6" />
                  </div>
                )}
                <span
                  className={`absolute left-1.5 top-1.5 rounded-full border-2 border-black px-2 py-0.5 text-[10px] font-extrabold ${
                    idx === 0
                      ? 'bg-[#FACC15] text-[#111111]'
                      : 'bg-zinc-950 text-white'
                  }`}
                >
                  #{idx + 1}
                </span>
              </div>
              <div className="p-2">
                <p className="truncate text-xs font-bold text-white">
                  {item.name}
                </p>
                <p className="truncate text-[10px] text-zinc-400">
                  {formatCountWithRating(item, unitLabel)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-zinc-500">@{username}</p>
    </div>
  )
}

export function TopActorsSlide({ data, label }: StorySlideProps) {
  const items = data.topCast.slice(0, 3).map((item) => ({
    ...item,
    imageUrl: item.profileUrl,
  }))

  return (
    <PodiumLayout
      eyebrow={`${label} · Most Watched Actors`}
      title="Most Watched Actors"
      items={items}
      username={data.username}
      fallbackIcon={Users}
      unitLabel="watch"
    />
  )
}

export function TopDirectorsSlide({ data, label }: StorySlideProps) {
  const items = data.topDirectors.slice(0, 3).map((item) => ({
    ...item,
    imageUrl: item.profileUrl,
  }))

  return (
    <PodiumLayout
      eyebrow={`${label} · Most Watched Actors`}
      title="Most Watched Directors"
      items={items}
      username={data.username}
      fallbackIcon={Clapperboard}
      unitLabel="watch"
    />
  )
}

export function TopDecadesSlide({ data, label }: StorySlideProps) {
  const posters = data.hotTakes
    .map((t) => t.posterUrl)
    .filter((p): p is string => Boolean(p))

  const items = data.decades.slice(0, 3).map((item, idx) => ({
    ...item,
    imageUrl: posters[idx] ?? data.backdrops[idx] ?? null,
  }))

  return (
    <PodiumLayout
      eyebrow={`${label} · Most Watched Actors`}
      title="Your Favorite Eras"
      items={items}
      username={data.username}
      fallbackIcon={Calendar}
      unitLabel="watch"
    />
  )
}
