import type { PortableTextBlock } from 'next-sanity'

export type Seo = { title?: string; description?: string }

export type Settings = { title?: string; description?: string } | null

export type Metric = { _key: string; value: string; label: string }

export type SkillGroup = { _key: string; title: string; skills?: string[] }

export type ProjectCard = {
  _id: string
  title: string
  slug: string
  category?: string
  summary?: string
  keyResult?: string
}

export type ProjectLink = { title: string; slug: string } | null

export type RoleSummary = { company: string; title: string; startYear: number; endYear?: number }

export type Project =
  | (ProjectCard & {
      problem?: PortableTextBlock[]
      approach?: PortableTextBlock[]
      results?: PortableTextBlock[]
      metrics?: Metric[]
      stack?: string[]
      role?: RoleSummary | null
      body?: PortableTextBlock[]
      seo?: Seo
      prev?: ProjectLink
      next?: ProjectLink
    })
  | null

export type Role = RoleSummary & { _id: string; blurb?: string }

export type Profile = {
  name?: string
  location?: string
  headline?: string
  valueProposition?: string
  metrics?: Metric[]
  featuredProjects?: (ProjectCard | null)[]
  aboutTeaser?: string
  bio?: PortableTextBlock[]
  skillGroups?: SkillGroup[]
  education?: string
  availability?: string
  email?: string
  linkedinUrl?: string
  seo?: Seo
} | null

export function roleYears(r: { startYear: number; endYear?: number }) {
  return `${r.startYear} – ${r.endYear ?? 'Present'}`
}
