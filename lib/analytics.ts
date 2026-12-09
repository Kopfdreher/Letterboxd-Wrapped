import type { LetterboxdEntry } from '@/lib/letterboxd'
import type { TmdbMedia } from '@/lib/tmdb'

export interface EnrichedEntry extends LetterboxdEntry {
  tmdb: TmdbMedia | null
}

export interface RankedItem {
  name: string
  count: number
  averageRating: number | null
  profileUrl?: string | null
  posterUrl?: string | null
}

export interface HotTake {
  title: string
  userRating: number
  tmdbRating: number
  diff: number
  posterUrl: string | null
  backdropUrl: string | null
  review: string | null
}

export interface RewatchItem {
  title: string
  count: number
  posterUrl: string | null
  backdropUrl: string | null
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
  averageRatingDrift: number | null
  topGenres: RankedItem[]
  mostLovedGenre: RankedItem | null
  mostDislikedGenre: RankedItem | null
  topDirectors: RankedItem[]
  mostLovedDirector: RankedItem | null
  mostDislikedDirector: RankedItem | null
  topCast: RankedItem[]
  topDecade: RankedItem | null
  decades: RankedItem[]
  hotTakes: HotTake[]
  topRewatches: RewatchItem[]
  backdrops: string[]
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w780'
const TMDB_PROFILE_BASE = 'https://image.tmdb.org/t/p/w185'

const toPosterUrl = (path: string | null | undefined) =>
  path ? `${TMDB_IMAGE_BASE}${path}` : null

const toBackdropUrl = (path: string | null | undefined) =>
  path ? `${TMDB_BACKDROP_BASE}${path}` : null

const toProfileUrl = (path: string | null | undefined) =>
  path ? `${TMDB_PROFILE_BASE}${path}` : null

const round1 = (n: number) => Math.round(n * 10) / 10

interface StatBucket {
  count: number
  ratingSum: number
  ratedCount: number
  profilePath: string | null
  bestMovieRating: number
  bestMoviePosterPath: string | null
  worstMovieRating: number
  worstMoviePosterPath: string | null
}

const recordStat = (
  map: Map<string, StatBucket>,
  name: string,
  rating: number | null,
  profilePath: string | null = null,
  posterPath: string | null = null,
) => {
  const existing = map.get(name)
  const score = rating ?? -1
  if (existing) {
    existing.count++
    if (rating !== null) {
      existing.ratingSum += rating
      existing.ratedCount++
    }
    if (!existing.profilePath && profilePath) {
      existing.profilePath = profilePath
    }
    if (
      posterPath &&
      (!existing.bestMoviePosterPath || score > existing.bestMovieRating)
    ) {
      existing.bestMovieRating = score
      existing.bestMoviePosterPath = posterPath
    }
    if (
      posterPath &&
      (!existing.worstMoviePosterPath ||
        (rating !== null && rating < existing.worstMovieRating))
    ) {
      existing.worstMovieRating = rating ?? Infinity
      existing.worstMoviePosterPath = posterPath
    }
  } else {
    map.set(name, {
      count: 1,
      ratingSum: rating ?? 0,
      ratedCount: rating !== null ? 1 : 0,
      profilePath,
      bestMovieRating: posterPath ? score : -1,
      bestMoviePosterPath: posterPath,
      worstMovieRating: posterPath && rating !== null ? rating : Infinity,
      worstMoviePosterPath: posterPath,
    })
  }
}

const toRankedItems = (
  map: Map<string, StatBucket>,
  includeProfile = false,
): RankedItem[] =>
  [...map.entries()].map(([name, bucket]) => ({
    name,
    count: bucket.count,
    averageRating:
      bucket.ratedCount > 0
        ? round1(bucket.ratingSum / bucket.ratedCount)
        : null,
    ...(includeProfile ? { profileUrl: toProfileUrl(bucket.profilePath) } : {}),
    ...(bucket.bestMoviePosterPath
      ? { posterUrl: toPosterUrl(bucket.bestMoviePosterPath) }
      : {}),
  }))

const sortByCountThenRating = (
  items: RankedItem[],
  limit: number,
): RankedItem[] =>
  [...items]
    .sort(
      (a, b) =>
        b.count - a.count ||
        (b.averageRating ?? -1) - (a.averageRating ?? -1) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, limit)

const pickByRating = (
  map: Map<string, StatBucket>,
  direction: 'highest' | 'lowest',
  includeProfile = false,
): RankedItem | null => {
  const entries = [...map.entries()].filter(([, b]) => b.ratedCount > 0)
  if (entries.length === 0) return null

  const multiRated = entries.filter(([, b]) => b.ratedCount >= 2)
  const pool = multiRated.length > 0 ? multiRated : entries

  pool.sort(([nameA, a], [nameB, b]) => {
    const avgA = a.ratingSum / a.ratedCount
    const avgB = b.ratingSum / b.ratedCount
    if (avgA !== avgB) {
      return direction === 'highest' ? avgB - avgA : avgA - avgB
    }
    return b.count - a.count || nameA.localeCompare(nameB)
  })

  const [name, bucket] = pool[0]
  const posterPath =
    direction === 'lowest'
      ? bucket.worstMoviePosterPath
      : bucket.bestMoviePosterPath
  return {
    name,
    count: bucket.count,
    averageRating: round1(bucket.ratingSum / bucket.ratedCount),
    ...(includeProfile ? { profileUrl: toProfileUrl(bucket.profilePath) } : {}),
    ...(posterPath ? { posterUrl: toPosterUrl(posterPath) } : {}),
  }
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
  const ratingDrifts: number[] = []
  const genreStats = new Map<string, StatBucket>()
  const directorStats = new Map<string, StatBucket>()
  const castStats = new Map<string, StatBucket>()
  const decadeStats = new Map<string, StatBucket>()
  const hotTakeMap = new Map<string, HotTake>()
  const rewatchMap = new Map<string, RewatchItem>()
  const backdropSet = new Set<string>()

  for (const entry of entries) {
    if (entry.mediaType === 'tv') tvCount++
    else movieCount++

    if (entry.rewatch) {
      rewatchCount++
      const key = entry.tmdb?.key ?? entry.title
      const existing = rewatchMap.get(key)
      if (existing) {
        existing.count++
      } else {
        rewatchMap.set(key, {
          title: entry.title,
          count: 1,
          posterUrl: toPosterUrl(entry.tmdb?.posterPath),
          backdropUrl: toBackdropUrl(entry.tmdb?.backdropPath),
        })
      }
    }
    if (entry.rating !== null) userRatings.push(entry.rating)

    const tmdb = entry.tmdb
    if (!tmdb) continue

    const backdropUrl = toBackdropUrl(tmdb.backdropPath)
    if (backdropUrl && backdropSet.size < 6) {
      backdropSet.add(backdropUrl)
    }

    if (tmdb.runtime) totalMinutes += tmdb.runtime
    for (const genre of tmdb.genres) {
      recordStat(
        genreStats,
        genre,
        entry.rating,
        null,
        entry.tmdb?.posterPath ?? null,
      )
    }
    for (const director of tmdb.directors) {
      recordStat(
        directorStats,
        director.name,
        entry.rating,
        director.profilePath,
      )
    }
    for (const actor of tmdb.cast) {
      recordStat(castStats, actor.name, entry.rating, actor.profilePath)
    }

    const year = tmdb.releaseYear ?? entry.year
    if (year) {
      recordStat(decadeStats, `${Math.floor(year / 10) * 10}s`, entry.rating)
    }

    if (tmdb.voteAverage !== null && tmdb.voteAverage > 0) {
      const scaledTmdb = round1(tmdb.voteAverage / 2)
      tmdbRatings.push(scaledTmdb)

      if (entry.rating !== null) {
        const diff = round1(entry.rating - scaledTmdb)
        ratingDrifts.push(Math.abs(diff))
        const existing = hotTakeMap.get(tmdb.key)

        if (!existing || Math.abs(diff) > Math.abs(existing.diff)) {
          hotTakeMap.set(tmdb.key, {
            title: entry.title,
            userRating: entry.rating,
            tmdbRating: scaledTmdb,
            diff,
            posterUrl: toPosterUrl(tmdb.posterPath),
            backdropUrl: toBackdropUrl(tmdb.backdropPath),
            review: entry.review,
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

  const decadeItems = toRankedItems(decadeStats)
  const topDecade = sortByCountThenRating(decadeItems, 1)[0] ?? null

  const topRewatches = [...rewatchMap.values()]
    .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title))
    .slice(0, 5)

  return {
    username,
    count: entries.length,
    movieCount,
    tvCount,
    rewatchCount,
    totalMinutes,
    averageRating: avg(userRatings),
    averageTmdbRating: avg(tmdbRatings),
    averageRatingDrift: avg(ratingDrifts),
    topGenres: sortByCountThenRating(toRankedItems(genreStats), 5),
    mostLovedGenre: pickByRating(genreStats, 'highest'),
    mostDislikedGenre: pickByRating(genreStats, 'lowest'),
    topDirectors: sortByCountThenRating(toRankedItems(directorStats, true), 5),
    mostLovedDirector: pickByRating(directorStats, 'highest', true),
    mostDislikedDirector: pickByRating(directorStats, 'lowest', true),
    topCast: sortByCountThenRating(toRankedItems(castStats, true), 5),
    topDecade,
    decades: sortByCountThenRating(decadeItems, 10).sort((a, b) =>
      a.name.localeCompare(b.name),
    ),
    hotTakes,
    topRewatches,
    backdrops: [...backdropSet],
  }
}
