import type { RefObject } from 'react'
import { Clock, Film, Flame, Star } from 'lucide-react'
import type { WrappedData } from '@/lib/analytics'
import { formatRuntime } from '@/lib/format'

export function ShareCard({
  data,
  cardRef,
}: {
  data: WrappedData
  cardRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div className="pointer-events-none fixed -left-[9999px] top-0">
      <div
        ref={cardRef}
        className="flex h-[640px] w-[360px] flex-col justify-between bg-zinc-950 p-6 text-zinc-100"
      >
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
            Letterboxd Last 50
          </p>
          <h2 className="truncate text-2xl font-bold">@{data.username}</h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-400">
              <Film className="h-3.5 w-3.5 text-emerald-400" />
              Logged
            </div>
            <p className="mt-1 text-xl font-bold">{data.count}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              Watch Time
            </div>
            <p className="mt-1 text-xl font-bold">
              {formatRuntime(data.totalMinutes)}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-400">
              <Star className="h-3.5 w-3.5 text-emerald-400" />
              Your Avg
            </div>
            <p className="mt-1 text-xl font-bold text-emerald-400">
              {data.averageRating !== null ? `${data.averageRating} ★` : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-400">
              <Star className="h-3.5 w-3.5 text-sky-400" />
              TMDB Avg
            </div>
            <p className="mt-1 text-xl font-bold text-sky-400">
              {data.averageTmdbRating !== null
                ? `${data.averageTmdbRating} ★`
                : '—'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Top Genres
          </p>
          <div className="flex flex-wrap gap-1.5">
            {data.topGenres.slice(0, 4).map((g) => (
              <span
                key={g.name}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200"
              >
                {g.name} ({g.count})
              </span>
            ))}
          </div>
        </div>

        {data.hotTakes.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              Hottest Takes
            </div>
            <div className="grid grid-cols-3 gap-2">
              {data.hotTakes.map((take) => {
                const isHigher = take.diff > 0
                return (
                  <div
                    key={take.title}
                    className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
                  >
                    {take.posterUrl ? (
                      <>
                        {/* oxlint-disable-next-line next/no-img-element */}
                        <img
                          src={take.posterUrl}
                          alt={take.title}
                          crossOrigin="anonymous"
                          className="h-28 w-full object-cover"
                        />
                      </>
                    ) : (
                      <div className="flex h-28 items-center justify-center bg-zinc-800 text-[10px] text-zinc-500">
                        No poster
                      </div>
                    )}
                    <div className="p-1.5">
                      <p className="truncate text-[10px] font-medium">
                        {take.title}
                      </p>
                      <p
                        className={`font-mono text-[10px] font-semibold ${
                          isHigher ? 'text-emerald-400' : 'text-orange-400'
                        }`}
                      >
                        {isHigher ? `+${take.diff}` : take.diff} ★
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <p className="text-center text-[10px] text-zinc-500">
          Powered by Letterboxd RSS &amp; TMDB
        </p>
      </div>
    </div>
  )
}
