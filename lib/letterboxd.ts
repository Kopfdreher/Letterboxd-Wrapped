import { XMLParser } from 'fast-xml-parser'

export type MediaType = 'movie' | 'tv'

export interface LetterboxdEntry {
  guid: string
  tmdbId: string
  mediaType: MediaType
  title: string
  year: number | null
  watchedDate: string | null
  rating: number | null
  rewatch: boolean
  link: string
}

interface RawRssItem {
  guid?: string
  link?: string
  'tmdb:movieId'?: number | string
  'tmdb:tvId'?: number | string
  'letterboxd:filmTitle'?: string
  'letterboxd:filmYear'?: number | string
  'letterboxd:watchedDate'?: string
  'letterboxd:memberRating'?: number | string
  'letterboxd:rewatch'?: string
}

const parser = new XMLParser({
  ignoreAttributes: true,
  isArray: (tagName) => tagName === 'item',
})

export const fetchLetterboxdRss = async (
  username: string,
): Promise<LetterboxdEntry[]> => {
  const cleanUser = username.trim().toLowerCase()
  if (!/^[a-z0-9_]+$/.test(cleanUser)) throw new Error('INVALID_USERNAME')

  const res = await fetch(`https://letterboxd.com/${cleanUser}/rss/`, {
    cache: 'no-store',
    headers: {
      'User-Agent': 'LetterboxdWrappedMVP/1.0',
    },
    signal: AbortSignal.timeout(5000),
  })

  if (res.status === 404) throw new Error('USER_NOT_FOUND')
  if (!res.ok) throw new Error(`LETTERBOX_HTTP_${res.status}`)

  const xml = await res.text()
  const parsed = parser.parse(xml)
  const items: RawRssItem[] = parsed?.rss?.channel?.item ?? []

  return items
    .filter((item) => {
      const guid = item.guid ?? ''
      const isLog =
        guid.startsWith('letterboxd-watch-') ||
        guid.startsWith('letterboxd-review-')
      return isLog && Boolean(item['tmdb:movieId'] || item['tmdb:tvId'])
    })
    .map((item) => {
      const isTv = Boolean(item['tmdb:tvId'])
      return {
        guid: String(item.guid),
        tmdbId: String(isTv ? item['tmdb:tvId'] : item['tmdb:movieId']),
        mediaType: isTv ? 'tv' : 'movie',
        title: String(item['letterboxd:filmTitle'] ?? 'Unknown Title'),
        year: item['letterboxd:filmYear']
          ? Number(item['letterboxd:filmYear'])
          : null,
        watchedDate: item['letterboxd:watchedDate'] ?? null,
        rating:
          item['letterboxd:memberRating'] !== undefined
            ? Number(item['letterboxd:memberRating'])
            : null,
        rewatch: item['letterboxd:rewatch'] === 'Yes',
        link: String(item.link ?? ''),
      }
    })
}
