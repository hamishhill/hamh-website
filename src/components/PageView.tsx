import { RichText } from './RichText'
import type { Page } from '@/sanity/types'

export function PageView({ page }: { page: NonNullable<Page> }) {
  return (
    <article>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">{page.heading || page.title}</h1>
      {page.intro && <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400">{page.intro}</p>}
      <div className="mt-8">
        <RichText value={page.body} />
      </div>
    </article>
  )
}
