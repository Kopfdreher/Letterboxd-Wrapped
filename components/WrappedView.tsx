import { useRef, useState } from 'react'
import { motion } from 'motion/react'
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">
          Showing results for{' '}
          <span className="font-semibold text-zinc-100">@{data.username}</span>
        </p>
        <button
          type="button"
          onClick={handleDownload}
          disabled={exporting}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:border-emerald-500 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 disabled:opacity-50"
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
        <div className="rounded-2xl border border-amber-900/60 bg-amber-950/30 p-4 text-sm text-amber-200">
          Only {data.count} diary {data.count === 1 ? 'entry' : 'entries'}{' '}
          found. Letterboxd&apos;s RSS feed only includes films logged to your
          Diary with a date—movies marked &ldquo;Watched&rdquo; without a date
          are not exposed.
        </div>
      )}

      <StatsGrid data={data} />
      <HotTakesGrid hotTakes={data.hotTakes} />

      <section className="grid gap-4 sm:grid-cols-2">
        <BarList title="Top Genres" items={data.topGenres} />
        <BarList title="Top Directors & Creators" items={data.topDirectors} />
        <BarList title="Most Watched Cast" items={data.topCast} />
        <BarList title="Release Decades" items={data.decades} />
      </section>

      <ShareCard data={data} cardRef={shareCardRef} />
    </motion.div>
  )
}
