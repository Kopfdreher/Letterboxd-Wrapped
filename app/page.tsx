'use client'

import { useState, type FormEvent } from 'react'
import type { WrappedData } from '@/lib/analytics'
import { SearchForm } from '@/components/SearchForm'
import { WrappedView } from '@/components/WrappedView'

export default function HomePage() {
  const [username, setUsername] = useState('')
  const [data, setData] = useState<WrappedData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadWrapped = async (targetUser: string) => {
    const clean = targetUser.trim()
    if (!clean) return

    setLoading(true)
    setError(null)
    setData(null)

    try {
      const res = await fetch(`/api/wrapped/${encodeURIComponent(clean)}`)
      const body = await res.json()

      if (!res.ok) {
        setError(body.error ?? 'Something went wrong.')
        return
      }
      setData(body)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    loadWrapped(username)
  }

  const handleDemo = () => {
    setUsername('sergeballiet')
    loadWrapped('sergeballiet')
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
          onDemo={handleDemo}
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
            className="rounded-2xl border border-red-900/60 bg-red-950/40 p-4 text-center text-red-300"
          >
            {error}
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
