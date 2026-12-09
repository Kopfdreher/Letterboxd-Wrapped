'use client'

import { useEffect, useState, type FormEvent } from 'react'
import type { WrappedData } from '@/lib/analytics'
import { SearchForm } from '@/components/SearchForm'
import { StoryBackground } from '@/components/story/StoryBackground'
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
    window.location.assign(`/${encodeURIComponent(clean)}`)
  }

  return (
    <main className="relative flex min-h-screen flex-col justify-center px-4 py-12 text-zinc-100">
      <StoryBackground />
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-4xl space-y-10 [&>*]:pointer-events-auto">
        <div className="mx-auto max-w-xl space-y-6 rounded-2xl border-2 border-black bg-[#141413]/95 p-6 text-[#FAF6EE] shadow-[8px_8px_0px_0px_#000] backdrop-blur-md sm:p-8">
          <header className="space-y-3 text-center font-[family-name:var(--font-display)]">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Letterboxd Last 50
            </h1>
            <p className="font-sans text-zinc-300">
              Enter a public Letterboxd username to see what your last 50 diary
              entries say about your taste.
            </p>
          </header>

          <SearchForm
            username={username}
            loading={loading}
            onChange={setUsername}
            onSubmit={handleSubmit}
          />
        </div>

        {loading ? (
          <div
            role="status"
            className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-8 text-center font-medium text-[#111111] shadow-[6px_6px_0px_0px_#000]"
          >
            Reading your last 50 diary entries...
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-2xl border-2 border-black bg-[#FFE4DE] p-5 text-center text-[#111111] shadow-[6px_6px_0px_0px_#000]"
          >
            <p className="font-medium">{error}</p>
            {initialUsername ? (
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-xl border-2 border-black bg-[#FF5C35] px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_0px_#000] transition hover:bg-[#ff471a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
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
