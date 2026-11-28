'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

type Category = { name: string; count: number }

/**
 * Progressive enhancement: the server renders every card; this island hides
 * cards whose data-category doesn't match the selected filter.
 */
export function ProjectFilter({ categories, total, listId }: { categories: Category[]; total: number; listId: string }) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get('category')
  const active = categories.some((c) => c.name === raw) ? raw : null

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(`#${listId} [data-testid="project-card"]`)
    cards.forEach((card) => {
      card.hidden = !!active && card.dataset.category !== active
    })
  }, [active, listId])

  const select = (name: string | null) => {
    const next = new URLSearchParams(params.toString())
    if (name) next.set('category', name)
    else next.delete('category')
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const shown = active ? categories.find((c) => c.name === active)?.count ?? 0 : total

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        <button type="button" aria-pressed={!active} data-count={total} onClick={() => select(null)}>
          All<span className="count">{total}</span>
        </button>
        {categories.map((c) => (
          <button
            key={c.name}
            type="button"
            aria-pressed={active === c.name}
            data-category={c.name}
            data-count={c.count}
            onClick={() => select(c.name)}
          >
            {c.name}
            <span className="count">{c.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Showing {shown} of {total} projects
      </p>
    </>
  )
}
