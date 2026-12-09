import type { FormEvent } from 'react'
import { Loader2 } from 'lucide-react'

interface SearchFormProps {
  username: string
  loading: boolean
  onChange: (value: string) => void
  onSubmit: (e: FormEvent) => void
}

export function SearchForm({
  username,
  loading,
  onChange,
  onSubmit,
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
          aria-label="Letterboxd username"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="flex-1 rounded-xl border-2 border-black bg-zinc-900 px-4 py-3 text-[#FAF6EE] placeholder-zinc-400 shadow-[4px_4px_0px_0px_#000] transition focus-visible:bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
        />
        <button
          type="submit"
          disabled={loading || !username.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-black bg-[#FF5C35] px-6 py-3 font-bold text-white shadow-[4px_4px_0px_0px_#000] transition hover:bg-[#ff471a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {loading ? 'Loading...' : 'Open Wrapped'}
        </button>
      </form>
    </div>
  )
}
