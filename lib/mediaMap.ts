import type { WrappedData } from '@/lib/analytics'

const GENRE_TRACK_MAP: Record<string, string> = {
  'science fiction': '/audio/scifi.mp3',
  'sci-fi': '/audio/scifi.mp3',
  horror: '/audio/horror.mp3',
  thriller: '/audio/horror.mp3',
  comedy: '/audio/comedy.mp3',
  animation: '/audio/comedy.mp3',
  drama: '/audio/drama.mp3',
  romance: '/audio/drama.mp3',
}

/**
 * Maps a user's top genre to a local royalty-free audio track path in `public/audio/`.
 */
export function getTrackForGenre(topGenre?: string | null): string {
  if (!topGenre) return '/audio/default.mp3'
  const normalized = topGenre.trim().toLowerCase()
  return GENRE_TRACK_MAP[normalized] ?? '/audio/default.mp3'
}

/**
 * Maps Wrapped stats to a local reaction GIF path in `public/gifs/`.
 */
export function getGifForStat(data: WrappedData): string {
  const biggestTake = data.hotTakes[0]
  if (biggestTake && Math.abs(biggestTake.diff) >= 1.5) {
    return '/gifs/hot-take.gif'
  }
  if (data.rewatchCount >= 3) {
    return '/gifs/rewatch.gif'
  }
  return '/gifs/cinephile.gif'
}
