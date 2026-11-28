import type { PortableTextBlock } from 'next-sanity'

export type Seo = { title?: string; description?: string }

export type Settings = {
  title?: string
  description?: string
  navigation?: { _key: string; label: string; href: string }[]
  footerText?: string
} | null

export type Page = {
  _id: string
  title: string
  slug: string
  heading?: string
  intro?: string
  body?: PortableTextBlock[]
  seo?: Seo
} | null

export type PostSummary = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  publishedAt?: string
}

export type Post = (PostSummary & { body?: PortableTextBlock[]; seo?: Seo }) | null
