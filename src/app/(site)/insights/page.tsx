import type { Metadata } from 'next'
import Link from 'next/link'
import { sanityFetch } from '@/sanity/client'
import { POSTS_QUERY } from '@/sanity/queries'
import type { PostSummary } from '@/sanity/types'

export const metadata: Metadata = { title: 'Insights' }

export default async function InsightsPage() {
  const posts = await sanityFetch<PostSummary[]>({ query: POSTS_QUERY, tags: ['post'] })
  return (
    <section>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight">Insights</h1>
      <ul className="mt-10 space-y-8">
        {posts.map((post) => (
          <li key={post._id}>
            <Link href={`/insights/${post.slug}`} className="group block">
              <h2 className="text-xl font-semibold group-hover:underline underline-offset-4">{post.title}</h2>
              {post.publishedAt && (
                <time className="text-sm text-neutral-500" dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' })}
                </time>
              )}
              {post.excerpt && <p className="mt-2 text-neutral-600 dark:text-neutral-400">{post.excerpt}</p>}
            </Link>
          </li>
        ))}
        {posts.length === 0 && <li className="text-neutral-500">Nothing published yet.</li>}
      </ul>
    </section>
  )
}
