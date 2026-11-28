import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectFilter } from '@/components/ProjectFilter'
import { getProjects } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected GTM technology, AI and revenue operations projects, with scope and results.',
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects', url: '/projects' },
}

export default async function ProjectsPage() {
  const projects = await getProjects()
  const counts = new Map<string, number>()
  for (const p of projects) if (p.category) counts.set(p.category, (counts.get(p.category) || 0) + 1)
  const categories = [...counts].map(([name, count]) => ({ name, count }))

  return (
    <>
      <header className="page-head">
        <h1>Projects</h1>
        <p className="lede">Outcomes first. Pick a project for the problem, approach and results.</p>
      </header>
      <Suspense fallback={null}>
        <ProjectFilter categories={categories} total={projects.length} listId="project-list" />
      </Suspense>
      <ul className="grid" id="project-list">
        {projects.map((p) => (
          <ProjectCard key={p._id} project={p} headingLevel={2} />
        ))}
      </ul>
    </>
  )
}
