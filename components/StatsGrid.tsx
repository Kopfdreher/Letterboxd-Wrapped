import { Clock, Film, Star } from 'lucide-react'
import type { WrappedData } from '@/lib/analytics'
import { formatRuntime } from '@/lib/format'

export function StatsGrid({ data }: { data: WrappedData }) {
  return (
    <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
          <Film className="h-3.5 w-3.5 text-[#FF5C35]" aria-hidden="true" />
          Logged
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tabular-nums">
          {data.count}
        </p>
        <p className="mt-1 text-xs text-zinc-600">
          {data.movieCount} films · {data.tvCount} shows
        </p>
      </div>

      <div className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
          <Clock className="h-3.5 w-3.5 text-[#FF5C35]" aria-hidden="true" />
          Watch time
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tabular-nums">
          {formatRuntime(data.totalMinutes)}
        </p>
        <p className="mt-1 text-xs text-zinc-600">
          {data.rewatchCount} rewatches
        </p>
      </div>

      <div className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
          <Star className="h-3.5 w-3.5 text-[#008A4E]" aria-hidden="true" />
          Your average
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tabular-nums text-[#008A4E]">
          {data.averageRating !== null ? `${data.averageRating} ★` : '—'}
        </p>
        <p className="mt-1 text-xs text-zinc-600">out of 5.0</p>
      </div>

      <div className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
          <Star className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          TMDB average
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tabular-nums text-[#2563EB]">
          {data.averageTmdbRating !== null
            ? `${data.averageTmdbRating} ★`
            : '—'}
        </p>
        <p className="mt-1 text-xs text-zinc-600">scaled to 5.0</p>
      </div>
    </section>
  )
}
