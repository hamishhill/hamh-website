import { sanityFetch } from '@/sanity/client'
import { PROFILE_QUERY, PROJECTS_QUERY, ROLES_QUERY, SETTINGS_QUERY } from '@/sanity/queries'
import type { Profile, ProjectCard, Role, Settings } from '@/sanity/types'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hamh-website.vercel.app'
export const SHOWCASE_SLUG = 'how-this-site-is-built'

export const NAV_ITEMS = [
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'How this site is built', href: `/projects/${SHOWCASE_SLUG}` },
] as const

export const getProfile = () => sanityFetch<Profile>({ query: PROFILE_QUERY, tags: ['profile', 'project'] })
export const getSettings = () => sanityFetch<Settings>({ query: SETTINGS_QUERY, tags: ['siteSettings'] })
export const getProjects = () => sanityFetch<ProjectCard[]>({ query: PROJECTS_QUERY, tags: ['project'] })
export const getRoles = () => sanityFetch<Role[]>({ query: ROLES_QUERY, tags: ['role'] })

const OG_IMAGE = { url: '/og', width: 1200, height: 630, alt: 'Hamish Hill, GTM Technology & AI Leader' }

/**
 * Complete per-page metadata. Next.js replaces (not merges) `openGraph` and
 * `twitter` objects from the layout, so every page sets them in full here.
 */
export function pageMetadata({ title, description, path }: { title?: string; description?: string; path: string }) {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website' as const, title, description, url: path, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [OG_IMAGE.url] },
  }
}
