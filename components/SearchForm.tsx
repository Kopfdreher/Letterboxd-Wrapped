import type { FormEvent } from 'react'
import { Loader2 } from 'lucide-react'

interface SearchFormProps {
  username: string
  loading: boolean
  onChange: (value: string) => void
  onSubmit: (e: FormEvent) => void
  onDemo: () => void
}

export function SearchForm({
  username,
  loading,
  onChange,
  onSubmit,
  onDemo,
}: SearchFormProps) {
  return (
    <div className="space-y-3">
      <form
        onSubmit={onSubmit}
        className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={username}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Letterboxd username..."
          className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !username.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Loading...' : 'Generate'}
        </button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={onDemo}
          disabled={loading}
          className="text-sm text-zinc-400 underline underline-offset-4 hover:text-emerald-400"
        >
          Try demo profile (sergeballiet)
        </button>
      </div>
    </div>
  )
}
