'use client'

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { getTrackForGenre } from '@/lib/mediaMap'

interface StoryAudioProps {
  topGenre?: string | null
  autoStart?: boolean
}

export function StoryAudio({ topGenre, autoStart = false }: StoryAudioProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState(!autoStart)
  const trackSrc = getTrackForGenre(topGenre)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = muted
    if (!muted) {
      audio.play().catch(() => {
        setMuted(true)
      })
    }
  }, [muted])

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    setMuted((prev) => !prev)
  }

  return (
    <>
      <audio ref={audioRef} src={trackSrc} loop playsInline preload="auto" />
      <button
        type="button"
        data-share-ignore="true"
        aria-label={muted ? 'Unmute story audio' : 'Mute story audio'}
        onClick={toggleMute}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute right-12 top-3.5 z-50 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-100 backdrop-blur-sm transition hover:border-emerald-400/60 hover:text-emerald-400"
      >
        {muted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4 text-emerald-400" />
        )}
      </button>
    </>
  )
}
