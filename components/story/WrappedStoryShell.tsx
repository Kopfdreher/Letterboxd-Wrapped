'use client'

import { Pause, Play, Share2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { shareSlide } from '@/lib/shareSlide'
import {
  resolveWrappedBundle,
  toStoryUsers,
  type WrappedBundle,
} from '@/lib/toStoryUsers'

interface WrappedStoryShellProps {
  bundle: WrappedBundle
}

export function WrappedStoryShell({ bundle }: WrappedStoryShellProps) {
  const decks = useMemo(() => toStoryUsers(bundle), [bundle])
  const resolved = useMemo(() => resolveWrappedBundle(bundle), [bundle])
  const username = resolved.last50.username

  const [deckIndex, setDeckIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [progress, setProgress] = useState(0)

  const slideContainerRef = useRef<HTMLDivElement>(null)
  const pointerDownTimeRef = useRef<number>(0)
  const elapsedRef = useRef<number>(0)

  const activeDeck = decks[deckIndex] ?? decks[0]
  const activeSlide = activeDeck.stories[slideIndex] ?? activeDeck.stories[0]
  const duration = activeSlide.duration

  const pause = useCallback(() => setIsPaused(true), [])
  const resume = useCallback(() => setIsPaused(false), [])

  const next = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    if (slideIndex < activeDeck.stories.length - 1) {
      setSlideIndex((i) => i + 1)
    } else if (deckIndex < decks.length - 1) {
      setDeckIndex((d) => d + 1)
      setSlideIndex(0)
    } else {
      setDeckIndex(0)
      setSlideIndex(0)
    }
  }, [slideIndex, activeDeck.stories.length, deckIndex, decks.length])

  const prev = useCallback(() => {
    elapsedRef.current = 0
    setProgress(0)
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1)
    } else if (deckIndex > 0) {
      const prevDeck = decks[deckIndex - 1]
      setDeckIndex((d) => d - 1)
      setSlideIndex(prevDeck.stories.length - 1)
    } else {
      setSlideIndex(0)
    }
  }, [slideIndex, deckIndex, decks])

  // Auto-advance timer using requestAnimationFrame
  useEffect(() => {
    if (isPaused || isSharing) return

    let lastTime = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const delta = now - lastTime
      lastTime = now
      elapsedRef.current += delta

      const nextProgress = Math.min(elapsedRef.current / duration, 1)
      setProgress(nextProgress)

      if (elapsedRef.current >= duration) {
        next()
        return
      }
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isPaused, isSharing, duration, next])

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === ' ') {
        e.preventDefault()
        setIsPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [next, prev])

  const handlePointerDown = () => {
    pointerDownTimeRef.current = performance.now()
    pause()
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const heldMs = performance.now() - pointerDownTimeRef.current
    resume()

    // Treat quick taps (< 200ms) as navigation
    if (heldMs < 200) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      if (x < rect.width * 0.33) {
        prev()
      } else {
        next()
      }
    }
  }

  const handleShare = async () => {
    if (isSharing) return
    setIsSharing(true)
    try {
      await shareSlide({
        element: slideContainerRef.current,
        filename: `letterboxd-wrapped-${username}-${activeSlide.id}.png`,
        title: `@${username} — Letterboxd Wrapped`,
        controls: { pause, resume },
      })
    } finally {
      setIsSharing(false)
    }
  }

  const SlideComponent = activeSlide.component

  return (
    <div className="relative mx-auto flex w-full max-w-[400px] flex-col items-center gap-3">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-black bg-zinc-950 font-[family-name:var(--font-display)] shadow-[8px_8px_0px_0px_#000] select-none">
        {/* Progress bars */}
        <div
          data-share-ignore="true"
          className="pointer-events-none absolute inset-x-3 top-3 z-30 flex gap-1.5"
        >
          {activeDeck.stories.map((story, idx) => {
            const widthPct =
              idx < slideIndex
                ? 100
                : idx === slideIndex
                  ? Math.round(progress * 1000) / 10
                  : 0
            return (
              <div
                key={story.id}
                className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800/90"
              >
                <div
                  className="h-full bg-emerald-400 transition-none"
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            )
          })}
        </div>

        {/* Top controls bar */}
        <div
          data-share-ignore="true"
          className="absolute inset-x-3 top-6 z-30 flex items-center justify-between gap-2"
        >
          <div className="flex items-center rounded-full border-2 border-black bg-zinc-900 px-3 py-1 text-xs font-bold text-zinc-100 shadow-[2px_2px_0px_0px_#000]">
            <span className="max-w-[140px] truncate">@{username}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume story' : 'Pause story'}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-zinc-900 text-zinc-100 shadow-[2px_2px_0px_0px_#000] transition hover:bg-zinc-800 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              disabled={isSharing}
              aria-label="Share this slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-emerald-400 text-black shadow-[2px_2px_0px_0px_#000] transition hover:bg-emerald-300 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-60"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Slide content + tap/hold gesture area */}
        <div
          ref={slideContainerRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={resume}
          className="h-full w-full cursor-pointer"
        >
          <SlideComponent
            pause={pause}
            resume={resume}
            next={next}
            prev={prev}
          />
        </div>
      </div>
    </div>
  )
}
