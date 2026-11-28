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
