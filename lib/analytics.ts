import type { LetterboxdEntry } from '@/lib/letterboxd'
import type { TmdbMedia } from '@/lib/tmdb'

export interface EnrichedEntry extends LetterboxdEntry {
  tmdb: TmdbMedia | null
}

export interface RankedItem {
  name: string
  count: number
}

export interface HotTake {
  title: string
  userRating: number
  tmdbRating: number
  diff: number
  posterUrl: string | null
}

export interface WrappedData {
  username: string
  count: number
  movieCount: number
  tvCount: number
  rewatchCount: number
  totalMinutes: number
  averageRating: number | null
  averageTmdbRating: number | null
  topGenres: RankedItem[]
  topDirectors: RankedItem[]
  topCast: RankedItem[]
  decades: RankedItem[]
  hotTakes: HotTake[]
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

const toPosterUrl = (path: string | null | undefined) =>
  path ? `${TMDB_IMAGE_BASE}${path}` : null

const round1 = (n: number) => Math.round(n * 10) / 10

const countTop = (values: string[], limit = 5): RankedItem[] => {
  const counts = new Map<string, number>()
  for (const val of values) {
    counts.set(val, (counts.get(val) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit)
}

export const buildWrapped = (
  username: string,
  entries: EnrichedEntry[],
): WrappedData => {
  let movieCount = 0
  let tvCount = 0
  let rewatchCount = 0
  let totalMinutes = 0

  const userRatings: number[] = []
  const tmdbRatings: number[] = []
  const genres: string[] = []
  const directors: string[] = []
  const cast: string[] = []
  const decades: string[] = []
  const hotTakeMap = new Map<string, HotTake>()

  for (const entry of entries) {
    if (entry.mediaType === 'tv') tvCount++
    else movieCount++

    if (entry.rewatch) rewatchCount++
    if (entry.rating !== null) userRatings.push(entry.rating)

    const tmdb = entry.tmdb
    if (!tmdb) continue

    if (tmdb.runtime) totalMinutes += tmdb.runtime
    genres.push(...tmdb.genres)
    directors.push(...tmdb.directors)
    cast.push(...tmdb.cast)

    const year = tmdb.releaseYear ?? entry.year
    if (year) {
      decades.push(`${Math.floor(year / 10) * 10}s`)
    }

    if (tmdb.voteAverage !== null && tmdb.voteAverage > 0) {
      const scaledTmdb = round1(tmdb.voteAverage / 2)
      tmdbRatings.push(scaledTmdb)

      if (entry.rating !== null) {
        const diff = round1(entry.rating - scaledTmdb)
        const existing = hotTakeMap.get(tmdb.key)

        if (!existing || Math.abs(diff) > Math.abs(existing.diff)) {
          hotTakeMap.set(tmdb.key, {
            title: entry.title,
            userRating: entry.rating,
            tmdbRating: scaledTmdb,
            diff,
            posterUrl: toPosterUrl(tmdb.posterPath),
          })
        }
      }
    }
  }

  const avg = (nums: number[]) =>
    nums.length > 0
      ? round1(nums.reduce((sum, n) => sum + n, 0) / nums.length)
      : null

  const hotTakes = [...hotTakeMap.values()]
    .sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff))
    .slice(0, 3)

  return {
    username,
    count: entries.length,
    movieCount,
    tvCount,
    rewatchCount,
    totalMinutes,
    averageRating: avg(userRatings),
    averageTmdbRating: avg(tmdbRatings),
    topGenres: countTop(genres, 5),
    topDirectors: countTop(directors, 5),
    topCast: countTop(cast, 5),
    decades: countTop(decades, 10).sort((a, b) => a.name.localeCompare(b.name)),
    hotTakes,
  }
}
