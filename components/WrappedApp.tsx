'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { WrappedData } from '@/lib/analytics'
import { SearchForm } from '@/components/SearchForm'
import { WrappedView } from '@/components/WrappedView'

interface WrappedAppProps {
  initialUsername?: string
}

async function fetchWrapped(
  clean: string,
  signal?: AbortSignal,
): Promise<{ data?: WrappedData; error?: string }> {
  const res = await fetch(`/api/wrapped/${encodeURIComponent(clean)}`, {
    signal,
  })
  const body = await res.json()
  if (!res.ok) {
    return { error: body.error ?? 'Something went wrong.' }
  }
  return { data: body }
}

export function WrappedApp({ initialUsername }: WrappedAppProps) {
  const router = useRouter()
  const [username, setUsername] = useState(initialUsername ?? '')
  const [data, setData] = useState<WrappedData | null>(null)
  const [loading, setLoading] = useState(Boolean(initialUsername))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const clean = initialUsername?.trim()
    if (!clean) return

    const controller = new AbortController()
    fetchWrapped(clean, controller.signal)
      .then((result) => {
        if (result.error) setError(result.error)
        else if (result.data) setData(result.data)
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return
        setError('Network error. Please try again.')
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [initialUsername])

  const handleRetry = () => {
    const clean = initialUsername?.trim()
    if (!clean) return
    setError(null)
    setLoading(true)
    fetchWrapped(clean)
      .then((result) => {
        if (result.error) setError(result.error)
        else if (result.data) setData(result.data)
      })
      .catch(() => {
        setError('Network error. Please try again.')
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const clean = username.trim()
    if (!clean) return
    router.push(`/${encodeURIComponent(clean)}`)
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-12 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Letterboxd <span className="text-emerald-400">Last 50</span>
          </h1>
          <p className="text-zinc-400">
            Enter a public Letterboxd username to analyze their most recent
            diary logs with TMDB data.
          </p>
        </header>

        <SearchForm
          username={username}
          loading={loading}
          onChange={setUsername}
          onSubmit={handleSubmit}
        />

        {loading ? (
          <div
            role="status"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center text-zinc-400"
          >
            Fetching Letterboxd RSS and enriching with TMDB...
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-2xl border border-red-900/60 bg-red-950/40 p-4 text-center text-red-300"
          >
            <p>{error}</p>
            {initialUsername ? (
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-lg border border-red-800/80 bg-red-900/40 px-3 py-1.5 text-xs font-medium text-red-200 transition hover:bg-red-900/70"
              >
                Try again
              </button>
            ) : null}
          </div>
        ) : null}

        {data ? <WrappedView data={data} onExportError={setError} /> : null}

        <footer className="border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500">
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </footer>
      </div>
    </main>
  )
}
