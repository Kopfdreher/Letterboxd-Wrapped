import { motion } from 'motion/react'
import type { RankedItem } from '@/lib/analytics'

export function BarList({
  title,
  items,
}: {
  title: string
  items: RankedItem[]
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
              <div className="flex justify-between text-sm">
                <span className="truncate pr-2 text-zinc-100">{item.name}</span>
                <span className="font-mono tabular-nums text-zinc-400">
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
