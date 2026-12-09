import { useRef, useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import type { WrappedData } from '@/lib/analytics'
import { BarList } from '@/components/BarList'
import { HotTakesGrid } from '@/components/HotTakesGrid'
import { ShareCard } from '@/components/ShareCard'
import { StatsGrid } from '@/components/StatsGrid'

export function WrappedView({
  data,
  onExportError,
}: {
  data: WrappedData
  onExportError: (msg: string) => void
}) {
  const [exporting, setExporting] = useState(false)
  const shareCardRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!shareCardRef.current) return
    setExporting(true)
    try {
      const { toPng } = await import('html-to-image')
      const dataUrl = await toPng(shareCardRef.current, {
        width: 360,
        height: 640,
        canvasWidth: 1080,
        canvasHeight: 1920,
        pixelRatio: 3,
        cacheBust: true,
      })
      const link = document.createElement('a')
      link.download = `${data.username}-letterboxd-last50.png`
      link.href = dataUrl
      link.click()
    } catch {
      onExportError('Could not export image. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="rounded-xl border-2 border-black bg-[#FAF6EE] px-4 py-2 text-sm text-zinc-700 shadow-[4px_4px_0px_0px_#000]">
          Showing results for{' '}
          <span className="font-bold text-[#111111]">@{data.username}</span>
        </p>
        <button
          type="button"
          onClick={handleDownload}
          disabled={exporting}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#FACC15] px-4 py-2 text-sm font-bold text-[#111111] shadow-[4px_4px_0px_0px_#000] transition hover:bg-[#fde047] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] disabled:opacity-50"
        >
          {exporting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          {exporting ? 'Exporting...' : 'Download 9:16 Card'}
        </button>
      </div>

      {data.count < 5 && (
        <div className="rounded-2xl border-2 border-black bg-[#FEF3C7] p-4 text-sm text-[#111111] shadow-[4px_4px_0px_0px_#000]">
          Only {data.count} diary {data.count === 1 ? 'entry' : 'entries'}{' '}
          found. Letterboxd&apos;s feed only includes films logged to your Diary
          with a date—movies marked &ldquo;Watched&rdquo; without a date are not
          included.
        </div>
      )}

      <StatsGrid data={data} />

      <section className="grid gap-4 sm:grid-cols-3">
        {(() => {
          const total = data.movieCount + data.tvCount
          const moviePct =
            total > 0 ? Math.round((data.movieCount / total) * 100) : 50
          const tvPct = total > 0 ? 100 - moviePct : 50
          return (
            <div className="flex flex-col justify-between space-y-4 rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold">
                Movies vs. shows
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-[#008A4E]">
                    {data.movieCount} Movies ({moviePct}%)
                  </span>
                  <span className="text-[#2563EB]">
                    {data.tvCount} Shows ({tvPct}%)
                  </span>
                </div>
                <div className="flex h-3.5 w-full overflow-hidden rounded-full border-2 border-black bg-[#EDE6D8]">
                  <div
                    className="h-full bg-[#00C26E] transition-all duration-500"
                    style={{ width: `${moviePct}%` }}
                  />
                  <div
                    className="h-full bg-[#2563EB] transition-all duration-500"
                    style={{ width: `${tvPct}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })()}

        {(() => {
          const userAvg = data.averageRating
          const tmdbAvg = data.averageTmdbRating
          let verdict = 'Not enough ratings to judge your taste yet.'
          if (userAvg !== null && tmdbAvg !== null) {
            const diff = Math.round((userAvg - tmdbAvg) * 10) / 10
            if (diff <= -0.5) {
              verdict =
                'Tough crowd! Even Oscar winners are sweating when you open Letterboxd.'
            } else if (diff < -0.1) {
              verdict =
                'Slightly more critical than average—you definitely notice the plot holes.'
            } else if (diff >= 0.5) {
              verdict =
                'Pure cinema optimist! You hand out stars like Oprah hands out cars.'
            } else if (diff > 0.1) {
              verdict =
                'Less critical than average—you just love having a good time at the movies.'
            } else {
              verdict =
                'Right on the money—you and the hive mind share the exact same braincell.'
            }
          }
          return (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 flex flex-col justify-between space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Your Critic Vibe
              </h2>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <div>
                  <span className="text-zinc-400">You: </span>
                  <span className="text-lg font-bold text-emerald-400">
                    {userAvg !== null ? `${userAvg}★` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">TMDB Avg: </span>
                  <span className="text-lg font-bold text-zinc-100">
                    {tmdbAvg !== null ? `${tmdbAvg}★` : '—'}
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-zinc-300">{verdict}</p>
            </div>
          )
        })()}

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Top Rewatches
          </h2>
          {data.topRewatches.length === 0 ? (
            <p className="text-sm text-zinc-500">No rewatches logged yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {data.topRewatches.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    {item.posterUrl ? (
                      <>
                        <img
                          src={item.posterUrl}
                          alt={item.title}
                          className="h-7 w-5 shrink-0 rounded object-cover ring-1 ring-zinc-700"
                        />
                      </>
                    ) : (
                      <span className="h-7 w-5 shrink-0 rounded bg-zinc-800 ring-1 ring-zinc-700" />
                    )}
                    <span className="truncate text-zinc-100">{item.title}</span>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-emerald-400">
                    {item.count}×
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Genre Highlights
          </h2>
          <dl className="space-y-2 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-zinc-400">Most Watched</dt>
              <dd className="font-medium text-zinc-100">
                {data.topGenres[0]?.name ?? '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-zinc-400">Most Loved</dt>
              <dd className="font-medium text-emerald-400">
                {data.mostLovedGenre
                  ? `${data.mostLovedGenre.name} (${data.mostLovedGenre.averageRating}★)`
                  : '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-zinc-400">Most Disliked</dt>
              <dd className="font-medium text-rose-400">
                {data.mostDislikedGenre
                  ? `${data.mostDislikedGenre.name} (${data.mostDislikedGenre.averageRating}★)`
                  : '—'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Director Highlights
          </h2>
          <dl className="space-y-2 text-sm">
            {[
              {
                label: 'Most Watched',
                item: data.topDirectors[0],
                tone: 'text-zinc-100',
                suffix: '',
              },
              {
                label: 'Most Loved',
                item: data.mostLovedDirector,
                tone: 'text-emerald-400',
                suffix:
                  data.mostLovedDirector?.averageRating != null
                    ? ` (${data.mostLovedDirector.averageRating}★)`
                    : '',
              },
              {
                label: 'Most Disliked',
                item: data.mostDislikedDirector,
                tone: 'text-rose-400',
                suffix:
                  data.mostDislikedDirector?.averageRating != null
                    ? ` (${data.mostDislikedDirector.averageRating}★)`
                    : '',
              },
            ].map(({ label, item, tone, suffix }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2"
              >
                <dt className="shrink-0 text-zinc-400">{label}</dt>
                <dd
                  className={`flex min-w-0 items-center gap-2 font-medium ${tone}`}
                >
                  {item?.profileUrl && (
                    <>
                      <img
                        src={item.profileUrl}
                        alt={item.name}
                        className="h-5 w-5 shrink-0 rounded-full object-cover ring-1 ring-zinc-700"
                      />
                    </>
                  )}
                  <span className="truncate">
                    {item ? `${item.name}${suffix}` : '—'}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 flex flex-col justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Most Watched Decade
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-zinc-100">
            {data.topDecade?.name ?? '—'}
          </p>
        </div>
      </section>

      <HotTakesGrid hotTakes={data.hotTakes} />

      <section className="grid gap-4 sm:grid-cols-2">
        <BarList title="Most Watched Genres" items={data.topGenres} />
        <BarList
          title="Most Watched Directors & Creators"
          items={data.topDirectors}
          showAvatars
        />
        <BarList title="Most Watched Cast" items={data.topCast} showAvatars />
        <BarList title="Most Watched Decades" items={data.decades} />
      </section>

      <ShareCard data={data} cardRef={shareCardRef} />
    </div>
  )
}
