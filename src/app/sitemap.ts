import type { MetadataRoute } from 'next'
import { defineQuery } from 'next-sanity'
import { client } from '@/sanity/client'
import { SITE_URL } from '@/lib/site'

const SITEMAP_QUERY = defineQuery(`{
  "profile": *[_type == "profile" && _id == "profile"][0]._updatedAt,
  "projects": *[_type == "project" && defined(slug.current)] | order(orderRank asc){ "slug": slug.current, _updatedAt }
}`)

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { profile, projects } = await client.fetch<{ profile?: string; projects: { slug: string; _updatedAt: string }[] }>(SITEMAP_QUERY)
  return [
    { url: SITE_URL, lastModified: profile },
    { url: `${SITE_URL}/about`, lastModified: profile },
    { url: `${SITE_URL}/projects` },
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: p._updatedAt })),
  ]
}
