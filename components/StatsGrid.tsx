import { Clock, Film, Star } from 'lucide-react'
import type { WrappedData } from '@/lib/analytics'
import { formatRuntime } from '@/lib/format'

export function StatsGrid({ data }: { data: WrappedData }) {
  return (
    <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
          <Film className="h-3.5 w-3.5 text-emerald-400" />
          Logged
        </p>
        <p className="mt-1 text-3xl font-bold">{data.count}</p>
        <p className="mt-1 text-xs text-zinc-500">
          {data.movieCount} films · {data.tvCount} shows
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
          <Clock className="h-3.5 w-3.5 text-emerald-400" />
          Watch Time
        </p>
        <p className="mt-1 text-3xl font-bold">
          {formatRuntime(data.totalMinutes)}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          {data.rewatchCount} rewatches
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
          <Star className="h-3.5 w-3.5 text-emerald-400" />
          Your Avg
        </p>
        <p className="mt-1 text-3xl font-bold text-emerald-400">
          {data.averageRating !== null ? `${data.averageRating} ★` : '—'}
        </p>
        <p className="mt-1 text-xs text-zinc-500">out of 5.0</p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-zinc-400">
          <Star className="h-3.5 w-3.5 text-sky-400" />
          TMDB Avg
        </p>
        <p className="mt-1 text-3xl font-bold text-sky-400">
          {data.averageTmdbRating !== null
            ? `${data.averageTmdbRating} ★`
            : '—'}
        </p>
        <p className="mt-1 text-xs text-zinc-500">scaled to 5.0</p>
      </div>
    </section>
  )
}
