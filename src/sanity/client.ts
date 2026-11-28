import { createClient, type QueryParams } from 'next-sanity'
import { apiVersion, dataset, projectId } from './env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
})

/**
 * Fetch published content with tag-based caching.
 * Sanity's webhook hits /api/revalidate with the document _type, which
 * expires every query tagged with that type.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
}: {
  query: string
  params?: QueryParams
  tags: string[]
}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate: 3600, tags },
  })
}
