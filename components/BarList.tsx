import { motion } from 'motion/react'
import type { RankedItem } from '@/lib/analytics'

export function BarList({
  title,
  items,
  showAvatars = false,
}: {
  title: string
  items: RankedItem[]
  showAvatars?: boolean
}) {
  const max = Math.max(...items.map((i) => i.count), 1)

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-zinc-500">Not enough data yet.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, idx) => (
            <li key={item.name} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="flex min-w-0 items-center gap-2.5">
                  {showAvatars &&
                    (item.profileUrl ? (
                      <>
                        <img
                          src={item.profileUrl}
                          alt={item.name}
                          className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-zinc-700"
                        />
                      </>
                    ) : (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-400 ring-1 ring-zinc-700">
                        {item.name.charAt(0).toUpperCase()}
                      </span>
                    ))}
                  <span className="truncate text-zinc-100">{item.name}</span>
                </div>
                <span className="shrink-0 font-mono tabular-nums text-zinc-400">
                  {item.averageRating !== null && (
                    <span className="mr-2 text-emerald-400/90">
                      {item.averageRating}★
                    </span>
                  )}
                  {item.count}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.count / max) * 100}%` }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="h-full rounded-full bg-emerald-500"
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
