'use client'

import { useRef, useState } from 'react'
import { Clapperboard, Flame, Heart, Share2, User } from 'lucide-react'
import { shareSlide } from '@/lib/shareSlide'
import { getCriticVerdict } from './CriticScoreSlide'
import type { StorySlideProps } from './IntroSlide'

const GENRE_SENTENCES: Record<string, string> = {
  drama: 'You live for the tension, the heartbreak, and the quiet devastation.',
  comedy: 'Life is heavy enough—you showed up for the laughs.',
  action:
    'If nothing exploded or nobody sprinted across a rooftop, were you even entertained?',
  horror: 'You sleep with the lights off and still ask for more nightmares.',
  thriller: 'You love being kept on edge until the very last frame.',
  'science fiction': 'Earth was clearly not enough for you this year.',
  romance: 'A hopeless romantic with a watchlist to prove it.',
  animation: 'Proof that the best storytelling has no age limit.',
  documentary: 'Reality hit harder than fiction for you.',
  crime: 'Heists, alibis, and morally gray antiheroes had your full attention.',
  mystery: 'You never met a whodunit you did not want to solve.',
  fantasy: 'You came for the world-building and stayed for the magic.',
  adventure: 'You wanted a journey, and your watchlist delivered.',
  family: 'Warmth, comfort, and stories everyone can root for.',
  history: 'You spent your screen time revisiting the past.',
  music: 'Soundtrack first, everything else second.',
  war: 'You gravitated toward stories of grit, sacrifice, and survival.',
  western: 'Dusty horizons and standoffs still hit different.',
}

function getGenreSentence(genreName: string | undefined): string {
  if (!genreName) return 'A year of cinema that was unmistakably yours.'
  const key = genreName.toLowerCase()
  return GENRE_SENTENCES[key] ?? `Nobody loved ${genreName} quite like you did.`
}

export function SummarySlide({ data, label, pause, resume }: StorySlideProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [sharing, setSharing] = useState(false)

  const topHotTake = data.hotTakes[0]
  const topDirector = data.mostLovedDirector ?? data.topDirectors[0]
  const topActor = data.topCast[0]
  const lovedGenre = data.mostLovedGenre ?? data.topGenres[0]
  const genreSentence = getGenreSentence(lovedGenre?.name)
  const ratingDiff =
    data.averageRating !== null && data.averageTmdbRating !== null
      ? Math.round((data.averageRating - data.averageTmdbRating) * 10) / 10
      : null
  const criticVerdict = getCriticVerdict(ratingDiff, data.averageRatingDrift)

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()
    setSharing(true)
    try {
      await shareSlide({
        element: cardRef.current,
        filename: `letterboxd-wrapped-${data.username}.png`,
        title: `@${data.username}'s Letterboxd Wrapped`,
        controls: { pause, resume },
      })
    } finally {
      setSharing(false)
    }
  }

  return (
    <div
      ref={cardRef}
      className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100"
    >
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          {label} · Best Of
        </p>
        <h2 className="truncate text-2xl font-bold text-white">
          @{data.username}
        </h2>
        <p className="text-xs leading-relaxed text-zinc-300">
          {criticVerdict.joke}
        </p>
      </div>

      <div className="space-y-2.5">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            <Flame className="h-3.5 w-3.5 text-emerald-400" />
            #1 Hot Take
          </div>
          {topHotTake ? (
            <div className="mt-1.5 flex items-center gap-3">
              {topHotTake.posterUrl && (
                <img
                  src={topHotTake.posterUrl}
                  alt={topHotTake.title}
                  className="h-12 w-8 shrink-0 rounded-md bg-zinc-800 object-cover"
                />
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-sm font-bold text-white">
                    {topHotTake.title}
                  </p>
                  <span className="shrink-0 text-xs font-medium text-emerald-400">
                    {topHotTake.userRating}★
                  </span>
                </div>
                {topHotTake.review && (
                  <p className="line-clamp-6 text-[11px] italic leading-snug text-zinc-300">
                    &ldquo;{topHotTake.review}&rdquo;
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-zinc-500">—</p>
          )}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            <Clapperboard className="h-3.5 w-3.5 text-emerald-400" />
            Most Liked Director
          </div>
          {topDirector ? (
            <div className="mt-1.5 flex items-center gap-3">
              {topDirector.profileUrl && (
                <img
                  src={topDirector.profileUrl}
                  alt={topDirector.name}
                  className="h-10 w-10 shrink-0 rounded-full bg-zinc-800 object-cover"
                />
              )}
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                <p className="truncate text-sm font-bold text-white">
                  {topDirector.name}
                </p>
                <span className="shrink-0 text-xs text-zinc-400">
                  {topDirector.averageRating
                    ? `${topDirector.averageRating}★ avg`
                    : `${topDirector.count} watches`}
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-zinc-500">—</p>
          )}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            <User className="h-3.5 w-3.5 text-emerald-400" />
            Most Watched Actor
          </div>
          {topActor ? (
            <div className="mt-1.5 flex items-center gap-3">
              {topActor.profileUrl && (
                <img
                  src={topActor.profileUrl}
                  alt={topActor.name}
                  className="h-10 w-10 shrink-0 rounded-full bg-zinc-800 object-cover"
                />
              )}
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                <p className="truncate text-sm font-bold text-white">
                  {topActor.name}
                </p>
                <span className="shrink-0 text-xs text-zinc-400">
                  {topActor.count} {topActor.count === 1 ? 'watch' : 'watches'}
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-zinc-500">—</p>
          )}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            <Heart className="h-3.5 w-3.5 text-emerald-400" />
            Most Loved Genre
          </div>
          {lovedGenre ? (
            <div className="mt-1 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-bold text-white">
                  {lovedGenre.name}
                </p>
                <span className="shrink-0 text-xs text-zinc-400">
                  {lovedGenre.averageRating
                    ? `${lovedGenre.averageRating}★ avg`
                    : `${lovedGenre.count} watches`}
                </span>
              </div>
              <p className="text-[11px] leading-snug text-zinc-400">
                {genreSentence}
              </p>
            </div>
          ) : (
            <p className="mt-1 text-sm text-zinc-500">—</p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          data-share-ignore="true"
          disabled={sharing}
          onClick={handleShare}
          onPointerDown={(e) => e.stopPropagation()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 disabled:opacity-60"
        >
          <Share2 className="h-4 w-4" />
          {sharing ? 'Rendering 1080×1920…' : 'Share Wrapped'}
        </button>

        <p className="text-center text-[11px] text-zinc-500">
          letterboxd-wrapped · TMDB metadata
        </p>
      </div>
    </div>
  )
}
