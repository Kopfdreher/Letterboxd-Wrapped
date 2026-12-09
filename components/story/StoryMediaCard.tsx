'use client'

import type { ReactNode } from 'react'

interface StoryMediaCardProps {
  imageUrl?: string | null
  imageAlt?: string
  fallback?: ReactNode
  mediaWidthClass?: string
  roundedClass?: string
  children: ReactNode
}

/**
 * Neobrutalist story card with a full-height left media/icon slot.
 */
export function StoryMediaCard({
  imageUrl,
  imageAlt = '',
  fallback,
  mediaWidthClass = 'w-16',
  roundedClass = 'rounded-2xl',
  children,
}: StoryMediaCardProps) {
  return (
    <div
      className={`flex items-stretch overflow-hidden border-2 border-black bg-zinc-900 shadow-[4px_4px_0px_0px_#000] ${roundedClass}`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          className={`${mediaWidthClass} shrink-0 border-r-2 border-black bg-zinc-800 object-cover`}
        />
      ) : fallback ? (
        <div
          className={`${mediaWidthClass} flex shrink-0 items-center justify-center border-r-2 border-black bg-zinc-800 text-zinc-500`}
        >
          {fallback}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {children}
      </div>
    </div>
  )
}
