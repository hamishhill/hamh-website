import type { MetadataRoute } from 'next'
import { client } from '@/sanity/client'
import { defineQuery } from 'next-sanity'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hamh-website.vercel.app'

const SITEMAP_QUERY = defineQuery(`{
  "pages": *[_type == "page" && defined(slug.current)]{ "slug": slug.current, _updatedAt },
  "posts": *[_type == "post" && defined(slug.current)]{ "slug": slug.current, _updatedAt }
}`)

type Entry = { slug: string; _updatedAt: string }

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages, posts } = await client.fetch<{ pages: Entry[]; posts: Entry[] }>(SITEMAP_QUERY)
  return [
    ...pages.map((p) => ({
      url: p.slug === 'home' ? baseUrl : `${baseUrl}/${p.slug}`,
      lastModified: p._updatedAt,
    })),
    { url: `${baseUrl}/insights` },
    ...posts.map((p) => ({ url: `${baseUrl}/insights/${p.slug}`, lastModified: p._updatedAt })),
  ]
}
