'use client'

import { Scale } from 'lucide-react'
import type { StorySlideProps } from './IntroSlide'

export function getCriticVerdict(diff: number | null, drift: number | null) {
  if (diff === null) {
    return {
      label: 'Mystery Critic',
      badgeClass: 'bg-zinc-800 text-zinc-300',
      joke: 'You kept your star ratings close to the vest — not even others know what you really think.',
    }
  }

  const highDrift = drift !== null && drift >= 0.6

  if (highDrift) {
    if (Math.abs(diff) <= 0.15) {
      if (drift >= 0.9) {
        return {
          label: 'Chaotic Neutral',
          badgeClass: 'bg-violet-500/15 text-violet-400',
          joke: 'Your average matches others, but watch by watch you’re a total wildcard—your hot takes cancel each other out.',
        }
      }
      return {
        label: 'Wildcard Critic',
        badgeClass: 'bg-violet-500/15 text-violet-400',
        joke: 'Same average as others on paper, but you rarely agree on the actual picks.',
      }
    }
    if (diff <= -0.5) {
      return {
        label: 'Ruthless Contrarian',
        badgeClass: 'bg-rose-500/15 text-rose-400',
        joke: 'Tough crowd with a mind of your own—you’re harsher than others and unpredictable.',
      }
    }
    if (diff < -0.15) {
      return {
        label: 'Selective Skeptic',
        badgeClass: 'bg-amber-500/15 text-amber-400',
        joke: 'Slightly tougher than average, and you definitely don’t follow the crowd.',
      }
    }
    if (diff >= 0.5) {
      return {
        label: 'Unpredictable Optimist',
        badgeClass: 'bg-[#00C26E]/20 text-[#00C26E]',
        joke: 'You hand out love generously, just not always to the picks others expect.',
      }
    }
    return {
      label: 'Independent Optimist',
      badgeClass: 'bg-[#00C26E]/20 text-[#00C26E]',
      joke: 'A bit warmer than others overall, with plenty of rogue picks along the way.',
    }
  }
  if (diff <= -0.5) {
    return {
      label: 'Ruthless Critic',
      badgeClass: 'bg-rose-500/15 text-rose-400',
      joke: 'Tough crowd! You hand out 5 stars like they cost you rent.',
    }
  }
  if (diff < -0.1) {
    return {
      label: 'Slightly Critical',
      badgeClass: 'bg-amber-500/15 text-amber-400',
      joke: 'Harder to please than the average viewer — nobody gets a free pass from you.',
    }
  }
  if (diff >= 0.5) {
    return {
      label: 'Pure Cinephile Optimist',
      badgeClass: 'bg-[#00C26E]/20 text-[#00C26E]',
      joke: 'You love cinema so much you’d probably give a blank screen 4 stars if the projectionist was nice.',
    }
  }
  if (diff > 0.1) {
    return {
      label: 'Generous Viewer',
      badgeClass: 'bg-[#00C26E]/20 text-[#00C26E]',
      joke: 'You’re nicer than the internet — honestly, movies need more fans like you.',
    }
  }
  return {
    label: 'Dead-On Consensus',
    badgeClass: 'bg-[#2563EB]/20 text-[#60A5FA]',
    joke: 'You and everyone else share one brain cell. Perfectly balanced.',
  }
}

export function CriticScoreSlide({ data, label }: StorySlideProps) {
  const userAvg = data.averageRating
  const tmdbAvg = data.averageTmdbRating
  const drift = data.averageRatingDrift
  const diff =
    userAvg !== null && tmdbAvg !== null
      ? Math.round((userAvg - tmdbAvg) * 10) / 10
      : null

  const verdict = getCriticVerdict(diff, drift)
  const diffLabel =
    diff === null
      ? '—'
      : diff > 0
        ? `+${diff.toFixed(1)}★ vs others`
        : `${diff.toFixed(1)}★ vs others`

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-6 pt-16 text-zinc-100">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
          {label} · Critic Meter
        </p>
        <h2 className="text-2xl font-bold text-white">How Critical Are You?</h2>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]">
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">
              Your Avg
            </p>
            <p className="mt-1 text-3xl font-bold text-white">
              {userAvg !== null ? `${userAvg.toFixed(1)}★` : '—'}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]">
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">
              Others Avg
            </p>
            <p className="mt-1 text-3xl font-bold text-zinc-300">
              {tmdbAvg !== null ? `${tmdbAvg.toFixed(1)}★` : '—'}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 rounded-2xl border-2 border-black bg-zinc-900 p-4 shadow-[4px_4px_0px_0px_#000]">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${verdict.badgeClass}`}
            >
              <Scale className="h-3.5 w-3.5" />
              {verdict.label}
            </span>
            <span className="text-xs font-semibold text-zinc-300">
              {diffLabel}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-200">
            {verdict.joke}
          </p>
        </div>
      </div>

      <p className="text-xs text-zinc-500">@{data.username}</p>
    </div>
  )
}
