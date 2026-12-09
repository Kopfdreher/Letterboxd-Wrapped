'use client'

import { Clapperboard, Users } from 'lucide-react'
import type { StorySlideProps } from './IntroSlide'

export function PeopleSlide({ data, label }: StorySlideProps) {
  const directors = data.topDirectors.slice(0, 3)
  const cast = data.topCast.slice(0, 4)

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
          {label} · Collaborators
        </p>
        <h2 className="text-2xl font-bold text-white">Favorite People</h2>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Clapperboard className="h-3.5 w-3.5 text-[#FF5C35]" />
            Most Watched Directors / Creators
          </div>
          {directors.length === 0 ? (
            <p className="text-xs text-zinc-500">No director data yet.</p>
          ) : (
            <ul className="space-y-2">
              {directors.map((person, idx) => (
                <li
                  key={person.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="truncate font-medium text-white">
                    {idx + 1}. {person.name}
                  </span>
                  <span className="shrink-0 text-xs text-[#00C26E]">
                    {person.count}×
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Users className="h-3.5 w-3.5 text-[#FF5C35]" />
            Most-Watched Cast
          </div>
          {cast.length === 0 ? (
            <p className="text-xs text-zinc-500">No cast data yet.</p>
          ) : (
            <ul className="space-y-2">
              {cast.map((person, idx) => (
                <li
                  key={person.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="truncate font-medium text-white">
                    {idx + 1}. {person.name}
                  </span>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {person.count}×
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="text-xs text-zinc-500">@{data.username}</p>
    </div>
  )
}
