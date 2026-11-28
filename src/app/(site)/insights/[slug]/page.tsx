import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/RichText'
import { client, sanityFetch } from '@/sanity/client'
import { POST_QUERY, POST_SLUGS_QUERY } from '@/sanity/queries'
import type { Post } from '@/sanity/types'

type Props = { params: Promise<{ slug: string }> }

const getPost = (slug: string) => sanityFetch<Post>({ query: POST_QUERY, params: { slug }, tags: ['post'] })

export async function generateStaticParams() {
  return client.withConfig({ useCdn: false }).fetch<{ slug: string }[]>(POST_SLUGS_QUERY)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return { title: post.seo?.title || post.title, description: post.seo?.description || post.excerpt }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  return (
    <article>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight">{post.title}</h1>
      {post.publishedAt && (
        <time className="mt-2 block text-sm text-neutral-500" dateTime={post.publishedAt}>
          {new Date(post.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' })}
        </time>
      )}
      <div className="mt-8">
        <RichText value={post.body} />
      </div>
    </article>
  )
}
