import { NextResponse } from 'next/server'
import { fetchLetterboxdRss } from '@/lib/letterboxd'
import { fetchTmdbForEntries } from '@/lib/tmdb'

export const maxDuration = 30

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params

  try {
    const entries = await fetchLetterboxdRss(username)
    const tmdbMap = await fetchTmdbForEntries(entries)

    const enriched = entries.map((entry) => ({
      ...entry,
      tmdb: tmdbMap.get(`${entry.mediaType}:${entry.tmdbId}`) ?? null,
    }))

    return NextResponse.json({
      username,
      count: entries.length,
      entries: enriched,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'UNKNOWN_ERROR'

    if (message === 'INVALID_USERNAME') {
      return NextResponse.json({ error: 'Invalid username.' }, { status: 400 })
    }
    if (message === 'USER_NOT_FOUND') {
      return NextResponse.json(
        { error: 'Letterboxd user not found.' },
        { status: 404 },
      )
    }

    return NextResponse.json(
      { error: 'Failed to fetch Letterboxd RSS feed.' },
      { status: 502 },
    )
  }
}
