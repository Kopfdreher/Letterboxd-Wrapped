import PQueue from 'p-queue'
import type { LetterboxdEntry, MediaType } from '@/lib/letterboxd'

export interface TmdbPerson {
  name: string
  profilePath: string | null
}

export interface TmdbMedia {
  key: string
  tmdbId: string
  mediaType: MediaType
  runtime: number | null
  releaseYear: number | null
  genres: string[]
  directors: TmdbPerson[]
  cast: TmdbPerson[]
  countries: string[]
  posterPath: string | null
  backdropPath: string | null
  voteAverage: number | null
  popularity: number | null
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const fetchWithRetry = async (
  url: string,
  token: string,
  retries = 3,
): Promise<Response | null> => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(5000),
    })

    if (res.ok) return res
    if (res.status === 404) return null

    const isRetryable = res.status === 429 || res.status >= 500
    if (!isRetryable || attempt === retries) return null

    const retryAfter = Number(res.headers.get('Retry-After'))
    const delayMs =
      !Number.isNaN(retryAfter) && retryAfter > 0
        ? retryAfter * 1000
        : 400 * 2 ** attempt
    await sleep(delayMs)
  }
  return null
}
const fetchOneMedia = async (
  tmdbId: string,
  mediaType: MediaType,
  token: string,
): Promise<TmdbMedia | null> => {
  const url = `https://api.themoviedb.org/3/${mediaType}/${tmdbId}?append_to_response=credits`
  const res = await fetchWithRetry(url, token)
  if (!res) return null

  const data = await res.json()
  const dateStr: string =
    mediaType === 'tv' ? data.first_air_date : data.release_date

  const directors: TmdbPerson[] =
    mediaType === 'tv' && Array.isArray(data.created_by)
      ? data.created_by.map(
          (c: { name: string; profile_path?: string | null }) => ({
            name: c.name,
            profilePath: c.profile_path ?? null,
          }),
        )
      : (data.credits?.crew ?? [])
          .filter((c: { job: string }) => c.job === 'Director')
          .map((c: { name: string; profile_path?: string | null }) => ({
            name: c.name,
            profilePath: c.profile_path ?? null,
          }))

  const runtime: number | null =
    mediaType === 'tv'
      ? (data.episode_run_time?.[0] ?? null)
      : (data.runtime ?? null)

  return {
    key: `${mediaType}:${tmdbId}`,
    tmdbId,
    mediaType,
    runtime,
    releaseYear: dateStr ? Number(dateStr.slice(0, 4)) : null,
    genres: (data.genres ?? []).map((g: { name: string }) => g.name),
    directors,
    cast: (data.credits?.cast ?? [])
      .slice(0, 5)
      .map((c: { name: string; profile_path?: string | null }) => ({
        name: c.name,
        profilePath: c.profile_path ?? null,
      })),
    countries: (data.production_countries ?? []).map(
      (c: { name: string }) => c.name,
    ),
    posterPath: data.poster_path ?? null,
    backdropPath: data.backdrop_path ?? null,
    voteAverage:
      typeof data.vote_average === 'number' ? data.vote_average : null,
    popularity: typeof data.popularity === 'number' ? data.popularity : null,
  }
}

export type TmdbMediaMap = Map<string, TmdbMedia>

export const fetchTmdbForEntries = async (
  entries: LetterboxdEntry[],
): Promise<TmdbMediaMap> => {
  const token = process.env.TMDB_ACCESS_TOKEN
  if (!token) throw new Error('MISSING_TMDB_TOKEN')

  const uniqueTargets = new Map<
    string,
    { tmdbId: string; mediaType: MediaType }
  >()
  for (const entry of entries) {
    const key = `${entry.mediaType}:${entry.tmdbId}`
    if (!uniqueTargets.has(key)) {
      uniqueTargets.set(key, {
        tmdbId: entry.tmdbId,
        mediaType: entry.mediaType,
      })
    }
  }

  const queue = new PQueue({
    concurrency: 10,
    intervalCap: 20,
    interval: 1000,
  })

  const results = await Promise.all(
    [...uniqueTargets.values()].map(({ tmdbId, mediaType }) =>
      queue.add(() => fetchOneMedia(tmdbId, mediaType, token)),
    ),
  )

  const mediaMap = new Map<string, TmdbMedia>()
  for (const item of results) {
    if (item) mediaMap.set(item.key, item)
  }
  return mediaMap
}
