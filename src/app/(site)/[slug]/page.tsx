import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageView } from '@/components/PageView'
import { client, sanityFetch } from '@/sanity/client'
import { PAGE_QUERY, PAGE_SLUGS_QUERY } from '@/sanity/queries'
import type { Page } from '@/sanity/types'

type Props = { params: Promise<{ slug: string }> }

const getPage = (slug: string) => sanityFetch<Page>({ query: PAGE_QUERY, params: { slug }, tags: ['page'] })

export async function generateStaticParams() {
  return client.withConfig({ useCdn: false }).fetch<{ slug: string }[]>(PAGE_SLUGS_QUERY)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug)
  if (!page) return {}
  return { title: page.seo?.title || page.title, description: page.seo?.description || page.intro }
}

export default async function SlugPage({ params }: Props) {
  const page = await getPage((await params).slug)
  if (!page) notFound()
  return <PageView page={page} />
}
