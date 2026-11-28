import type { Metadata } from 'next'
import Link from 'next/link'
import { PageView } from '@/components/PageView'
import { sanityFetch } from '@/sanity/client'
import { PAGE_QUERY } from '@/sanity/queries'
import type { Page } from '@/sanity/types'

const getHome = () => sanityFetch<Page>({ query: PAGE_QUERY, params: { slug: 'home' }, tags: ['page'] })

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHome()
  return { title: page?.seo?.title || undefined, description: page?.seo?.description || page?.intro }
}

export default async function HomePage() {
  const page = await getHome()
  if (!page) {
    return (
      <p className="mt-8 text-neutral-500">
        No homepage yet. Create a Page with slug <code>home</code> in the <Link className="underline" href="/studio">Studio</Link>.
      </p>
    )
  }
  return <PageView page={page} />
}
