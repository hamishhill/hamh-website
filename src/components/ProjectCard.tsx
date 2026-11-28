import Link from 'next/link'
import type { ProjectCard as Card } from '@/sanity/types'

export function ProjectCard({ project, headingLevel = 3 }: { project: Card; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <li className="card" data-testid="project-card" data-category={project.category}>
      <p className="cat" data-testid="project-category">
        {project.category}
      </p>
      <H>
        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
      </H>
      <p data-testid="project-summary">{project.summary}</p>
      {project.keyResult && (
        <p className="result" data-testid="project-result">
          {project.keyResult}
        </p>
      )}
    </li>
  )
}
