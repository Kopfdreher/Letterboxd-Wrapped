import Image from 'next/image'
import { Flame } from 'lucide-react'
import type { HotTake } from '@/lib/analytics'

export function HotTakesGrid({ hotTakes }: { hotTakes: HotTake[] }) {
  if (hotTakes.length === 0) return null

  return (
    <section className="space-y-4">
      <h2 className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#FACC15] px-3.5 py-1.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111111] shadow-[4px_4px_0px_0px_#000]">
        <Flame className="h-4 w-4 text-[#FF5C35]" aria-hidden="true" />
        Top 3 hottest takes (you vs. TMDB)
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {hotTakes.map((take) => {
          const isHigher = take.diff > 0
          return (
            <article
              key={take.title}
              className="overflow-hidden rounded-2xl border-2 border-black bg-[#FAF6EE] text-[#111111] shadow-[6px_6px_0px_0px_#000]"
            >
              {take.posterUrl ? (
                <Image
                  src={take.posterUrl}
                  alt={take.title}
                  width={342}
                  height={513}
                  unoptimized
                  className="h-64 w-full border-b-2 border-black object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center border-b-2 border-black bg-[#EDE6D8] text-sm text-zinc-600">
                  No poster
                </div>
              )}
              <div className="space-y-2 p-4">
                <h3 className="truncate font-[family-name:var(--font-display)] font-bold">
                  {take.title}
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">
                    You {take.userRating}★ · TMDB {take.tmdbRating}★
                  </span>
                  <span
                    className={`rounded-full border border-black px-2 py-0.5 font-mono text-xs font-bold ${
                      isHigher
                        ? 'bg-[#A7F3D0] text-[#111111]'
                        : 'bg-[#FECACA] text-[#111111]'
                    }`}
                  >
                    {isHigher ? `+${take.diff}` : take.diff}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
