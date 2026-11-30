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
  const first = items[0]
  const runnersUp = items.slice(1, 3)

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>

      {!first ? (
        <p className="text-sm text-zinc-400">Not enough data yet.</p>
      ) : (
        <div className="space-y-3">
          {/* #1 Big Hero Card */}
          <div className="relative flex items-center gap-4 overflow-hidden rounded-2xl border border-emerald-500/40 bg-zinc-900/95 p-4 shadow-lg">
            {first.imageUrl ? (
              <>
                <img
                  src={first.imageUrl}
                  alt={first.name}
                  className="h-24 w-20 shrink-0 rounded-xl object-cover bg-zinc-800"
                />
              </>
            ) : (
              <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-emerald-400">
                <FallbackIcon className="h-8 w-8" />
              </div>
            )}
            <div className="min-w-0 flex-1 space-y-1">
              <span className="inline-block rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                #1
              </span>
              <p className="truncate text-xl font-bold text-white">
                {first.name}
              </p>
              <p className="text-xs text-zinc-400">
                {formatCountWithRating(first, unitLabel)}
              </p>
            </div>
          </div>

          {/* #2 and #3 Smaller Underneath */}
          {runnersUp.length > 0 && (
            <div className="grid grid-cols-2 gap-2.5">
              {runnersUp.map((item, idx) => (
                <div
                  key={item.name}
                  className="flex flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3"
                >
                  <div className="flex items-center gap-2.5">
                    {item.imageUrl ? (
                      <>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-12 w-10 shrink-0 rounded-lg object-cover bg-zinc-800"
                        />
                      </>
                    ) : (
                      <div className="flex h-12 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-zinc-500">
                        <FallbackIcon className="h-4 w-4" />
                      </div>
                    )}
                    <span className="text-xs font-bold text-zinc-400">
                      #{idx + 2}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {formatCountWithRating(item, unitLabel)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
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
      eyebrow={`${label} · Most Watched Directors`}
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
      eyebrow={`${label} · Most Watched Decade`}
      title="Your Favorite Eras"
      items={items}
      username={data.username}
      fallbackIcon={Calendar}
      unitLabel="watch"
    />
  )
}
