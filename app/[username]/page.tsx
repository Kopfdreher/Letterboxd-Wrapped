'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { StoryBackground } from '@/components/story/StoryBackground'
import { WrappedStoryShell } from '@/components/story/WrappedStoryShell'
import { resolveWrappedBundle, type WrappedBundle } from '@/lib/toStoryUsers'

function StoryLoadingFallback({ label }: { label: string }) {
  return (
    <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-3 rounded-3xl border border-zinc-800 bg-zinc-900/50">
      <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
      <p className="text-sm text-zinc-400">{label}</p>
    </div>
  )
}

function UserStoryContent() {
  const params = useParams<{ username: string }>()
  const rawUsername = params.username ?? ''
  let username = rawUsername.trim()
  try {
    username = decodeURIComponent(rawUsername).trim()
  } catch {
    // Keep rawUsername if percent-decoding fails
  }

  const [bundle, setBundle] = useState<WrappedBundle | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!username) return
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/wrapped/${encodeURIComponent(username)}`)
        const json = await res.json()
        if (!res.ok) {
          throw new Error(json.error ?? 'Failed to load Wrapped')
        }
        if (!cancelled) {
          setBundle(json)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Something went wrong')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [username])

  const posterUrls = useMemo(() => {
    if (!bundle) return []
    const resolved = resolveWrappedBundle(bundle)
    const datasets = [resolved.year2026, resolved.last50].filter(
      (d): d is NonNullable<typeof d> => Boolean(d),
    )
    const urls = new Set<string>()
    for (const d of datasets) {
      for (const h of d.hotTakes) {
        if (h.posterUrl) urls.add(h.posterUrl)
      }
      for (const g of d.topGenres) {
        if (g.posterUrl) urls.add(g.posterUrl)
      }
      if (d.topDecade?.posterUrl) urls.add(d.topDecade.posterUrl)
      if (d.mostLovedGenre?.posterUrl) urls.add(d.mostLovedGenre.posterUrl)
    }
    return Array.from(urls)
  }, [bundle])

  return (
    <>
      <StoryBackground posterUrls={posterUrls} />
      <div className="relative z-10 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          New search
        </Link>
        <span className="text-xs font-medium text-zinc-500">@{username}</span>
      </div>

      {loading && (
        <StoryLoadingFallback label={`Building @${username}'s Wrapped…`} />
      )}

      {error && !loading && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
          <p className="text-sm font-medium text-rose-300">{error}</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700"
          >
            Try another username
          </Link>
        </div>
      )}

      {bundle && !loading && (
        <div className="relative z-10">
          <WrappedStoryShell bundle={bundle} />
        </div>
      )}
    </>
  )
}

export default function UserStoryPage() {
  return (
    <main className="relative min-h-screen px-4 py-8 text-zinc-100">
      <div className="pointer-events-none relative z-10 mx-auto max-w-md space-y-6 [&>*]:pointer-events-auto">
        <Suspense fallback={<StoryLoadingFallback label="Loading Wrapped…" />}>
          <UserStoryContent />
        </Suspense>
      </div>
    </main>
  )
}
