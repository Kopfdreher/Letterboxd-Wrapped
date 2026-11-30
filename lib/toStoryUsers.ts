'use client'

import { createElement, type ComponentType } from 'react'
import { CriticScoreSlide } from '@/components/story/slides/CriticScoreSlide'
import { DecadesSlide } from '@/components/story/slides/DecadesSlide'
import { DirectorVerdictSlide } from '@/components/story/slides/DirectorVerdictSlide'
import { GenreVerdictSlide } from '@/components/story/slides/GenreVerdictSlide'
import { GenresSlide } from '@/components/story/slides/GenresSlide'
import { HotTakesSlide } from '@/components/story/slides/HotTakesSlide'
import {
  IntroSlide,
  type StoryItemControls,
} from '@/components/story/slides/IntroSlide'
import {
  TopActorsSlide,
  TopDirectorsSlide,
} from '@/components/story/slides/PodiumSlide'
import { SummarySlide } from '@/components/story/slides/SummarySlide'
import type { WrappedData } from '@/lib/analytics'

export type WrappedBundle =
  | WrappedData
  | {
      year2026: WrappedData
      last50: WrappedData
    }

export interface StorySlideItem {
  id: string
  duration: number
  component: ComponentType<StoryItemControls>
}

export interface StoryDeck {
  id: string
  username: string
  avatarUrl: string
  stories: StorySlideItem[]
}

function makeDeckStories(
  data: WrappedData,
  deckId: string,
  label: string,
): StorySlideItem[] {
  const bind = (
    Slide: ComponentType<
      StoryItemControls & { data: WrappedData; label: string }
    >,
  ): ComponentType<StoryItemControls> => {
    const BoundSlide = (controls: StoryItemControls) =>
      createElement(Slide, { ...controls, data, label })
    return BoundSlide
  }

  return [
    {
      id: `${deckId}-intro`,
      duration: 7000,
      component: bind(IntroSlide),
    },
    {
      id: `${deckId}-genres`,
      duration: 6000,
      component: bind(GenresSlide),
    },
    {
      id: `${deckId}-decades`,
      duration: 6000,
      component: bind(DecadesSlide),
    },
    {
      id: `${deckId}-genre-verdict`,
      duration: 6000,
      component: bind(GenreVerdictSlide),
    },
    {
      id: `${deckId}-director-verdict`,
      duration: 6000,
      component: bind(DirectorVerdictSlide),
    },
    {
      id: `${deckId}-top-actors`,
      duration: 6000,
      component: bind(TopActorsSlide),
    },
    {
      id: `${deckId}-top-directors`,
      duration: 6000,
      component: bind(TopDirectorsSlide),
    },
    {
      id: `${deckId}-critic-score`,
      duration: 6000,
      component: bind(CriticScoreSlide),
    },
    {
      id: `${deckId}-hottakes`,
      duration: 6500,
      component: bind(HotTakesSlide),
    },
    {
      id: `${deckId}-summary`,
      duration: 8000,
      component: bind(SummarySlide),
    },
  ]
}

export function resolveWrappedBundle(bundle: WrappedBundle): {
  year2026: WrappedData
  last50: WrappedData
} {
  if ('last50' in bundle && 'year2026' in bundle) {
    return bundle
  }
  return { year2026: bundle, last50: bundle }
}

/**
 * Maps a user's 2026 and Last-50 WrappedData into two story decks for 3D cube swiping.
 */
export function toStoryUsers(bundle: WrappedBundle): StoryDeck[] {
  const { year2026, last50 } = resolveWrappedBundle(bundle)
  const avatar =
    last50.backdrops?.[0] ??
    last50.hotTakes?.[0]?.posterUrl ??
    '/gifs/cinephile.gif'

  return [
    {
      id: '2026',
      username: '2026 (from last 50)',
      avatarUrl: avatar,
      stories: makeDeckStories(year2026, '2026', '2026'),
    },
    {
      id: 'last50',
      username: 'Last 50',
      avatarUrl: avatar,
      stories: makeDeckStories(last50, 'last50', 'Last 50'),
    },
  ]
}
