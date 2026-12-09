'use client'

import { motion } from 'motion/react'
import { useRef } from 'react'

const STICKERS = [
  {
    src: '/images/sticker-1.webp',
    alt: 'Sticker 1',
    className: 'left-[6%] top-[10%] w-28 sm:w-36 md:w-44',
    rotate: -12,
  },
  {
    src: '/images/sticker-2.webp',
    alt: 'Sticker 2',
    className: 'right-[6%] top-[14%] w-28 sm:w-36 md:w-44',
    rotate: 10,
  },
  {
    src: '/images/sticker-3.webp',
    alt: 'Sticker 3',
    className: 'bottom-[12%] left-[8%] w-28 sm:w-36 md:w-44',
    rotate: 8,
  },
  {
    src: '/images/sticker-4.webp',
    alt: 'Sticker 4',
    className: 'bottom-[10%] right-[8%] w-28 sm:w-36 md:w-44',
    rotate: -10,
  },
]

interface StoryBackgroundProps {
  posterUrls?: string[]
}

const POSTER_SLOTS = [
  { className: 'left-[2%] top-[4%] w-20 sm:w-24', rotate: -8 },
  { className: 'left-[18%] top-[18%] w-20 sm:w-24', rotate: 6 },
  { className: 'right-[18%] top-[6%] w-20 sm:w-24', rotate: -5 },
  { className: 'right-[3%] top-[22%] w-20 sm:w-24', rotate: 9 },
  { className: 'left-[3%] top-[44%] w-20 sm:w-24', rotate: 7 },
  { className: 'right-[4%] top-[50%] w-20 sm:w-24', rotate: -7 },
  { className: 'left-[16%] bottom-[22%] w-20 sm:w-24', rotate: -6 },
  { className: 'right-[18%] bottom-[18%] w-20 sm:w-24', rotate: 5 },
  { className: 'left-[4%] bottom-[4%] w-20 sm:w-24', rotate: 8 },
  { className: 'right-[3%] bottom-[5%] w-20 sm:w-24', rotate: -9 },
]

/**
 * Full-viewport background image with animated movie posters and draggable, throwable stickers.
 */
export function StoryBackground({ posterUrls = [] }: StoryBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const visiblePosters = posterUrls.slice(0, POSTER_SLOTS.length)

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden bg-zinc-950 select-none"
    >
      <img
        src="/images/background.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none h-full w-full object-cover opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-zinc-950/35"
      />

      {visiblePosters.map((url, idx) => {
        const slot = POSTER_SLOTS[idx]
        return (
          <motion.img
            key={url}
            src={url}
            alt=""
            aria-hidden="true"
            draggable={false}
            drag
            dragConstraints={containerRef}
            dragElastic={0.2}
            dragMomentum
            dragTransition={{
              bounceStiffness: 300,
              bounceDamping: 20,
              power: 0.4,
              timeConstant: 250,
            }}
            initial={{ rotate: slot.rotate }}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.12 }}
            className={`absolute aspect-[2/3] cursor-grab touch-none rounded-xl border-2 border-white object-cover shadow-[4px_4px_0px_0px_#fff] active:cursor-grabbing ${slot.className}`}
          />
        )
      })}

      {STICKERS.map((sticker) => (
        <motion.img
          key={sticker.src}
          src={sticker.src}
          alt={sticker.alt}
          draggable={false}
          drag
          dragConstraints={containerRef}
          dragElastic={0.2}
          dragMomentum
          dragTransition={{
            bounceStiffness: 300,
            bounceDamping: 20,
            power: 0.4,
            timeConstant: 250,
          }}
          initial={{ rotate: sticker.rotate }}
          whileHover={{ scale: 1.08 }}
          whileDrag={{ scale: 1.12 }}
          className={`absolute cursor-grab touch-none [filter:drop-shadow(0_8px_16px_rgba(0,0,0,0.6))] active:cursor-grabbing ${sticker.className}`}
        />
      ))}
    </div>
  )
}
