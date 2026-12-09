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
    <section className="rounded-2xl border-2 border-black bg-[#FAF6EE] p-5 text-[#111111] shadow-[6px_6px_0px_0px_#000]">
      <h2 className="mb-4 font-[family-name:var(--font-display)] text-base font-bold">
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-zinc-600">Not enough data yet.</p>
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
                          className="h-7 w-7 shrink-0 rounded-full border-2 border-black object-cover"
                        />
                      </>
                    ) : (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#EDE6D8] text-xs font-bold text-[#111111]">
                        {item.name.charAt(0).toUpperCase()}
                      </span>
                    ))}
                  <span className="truncate font-medium text-[#111111]">
                    {item.name}
                  </span>
                </div>
                <span className="shrink-0 font-mono tabular-nums text-zinc-600">
                  {item.averageRating !== null && (
                    <span className="mr-2 font-semibold text-[#008A4E]">
                      {item.averageRating}★
                    </span>
                  )}
                  {item.count}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-black bg-[#EDE6D8]">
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
