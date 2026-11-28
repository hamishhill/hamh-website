import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MetricGrid } from '@/components/MetricGrid'
import { RichText } from '@/components/RichText'
import { client, sanityFetch } from '@/sanity/client'
import { PROJECT_QUERY, PROJECT_SLUGS_QUERY } from '@/sanity/queries'
import { roleYears, type Project } from '@/sanity/types'

type Props = { params: Promise<{ slug: string }> }

const getProject = (slug: string) => sanityFetch<Project>({ query: PROJECT_QUERY, params: { slug }, tags: ['project', 'role'] })

export const dynamicParams = true

export async function generateStaticParams() {
  return client.fetch<{ slug: string }[]>(PROJECT_SLUGS_QUERY)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  const title = project.seo?.title || project.title
  const description = project.seo?.description || project.summary
  return { title, description, alternates: { canonical: `/projects/${slug}` }, openGraph: { title, description, url: `/projects/${slug}` } }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const sections = [
    { id: 'problem', title: 'Problem', value: project.problem },
    { id: 'approach', title: 'Approach', value: project.approach },
    { id: 'results', title: 'Results', value: project.results },
  ].filter((s) => s.value?.length)

  return (
    <article>
      <nav aria-label="Breadcrumb" className="breadcrumb page-head" style={{ paddingBottom: 0 }}>
        <ol>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <header style={{ padding: '24px 0 32px' }}>
        <p className="cat" data-testid="project-category">
          {project.category}
        </p>
        <h1 className="mt-3" style={{ fontSize: 'clamp(32px, 5vw, 52px)', maxWidth: '22ch' }}>
          {project.title}
        </h1>
        <p className="lede" data-testid="project-summary">
          {project.summary}
        </p>
        <p className="result" data-testid="project-result" style={{ fontWeight: 500, fontSize: 18 }}>
          {project.keyResult}
        </p>
      </header>

      <MetricGrid metrics={project.metrics} label="Project results" />

      <div className="detail-grid section" style={{ paddingTop: 48 }}>
        <div>
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={`h-${s.id}`} data-testid={`project-${s.id}`}>
              <h2 id={`h-${s.id}`} className="text-3xl mt-2">
                {s.title}
              </h2>
              <RichText value={s.value} />
            </section>
          ))}
          <RichText value={project.body} />
        </div>
        {(project.stack?.length || project.role) && (
          <aside className="aside" aria-label="Project facts">
            <dl>
              {project.role && (
                <>
                  <dt>Role</dt>
                  <dd data-testid="project-role">
                    {project.role.title}, {project.role.company} ({roleYears(project.role)})
                  </dd>
                </>
              )}
              {!!project.stack?.length && (
                <>
                  <dt>Stack</dt>
                  <dd>
                    <ul className="tags" data-testid="project-stack">
                      {project.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </dd>
                </>
              )}
            </dl>
          </aside>
        )}
      </div>

      <nav aria-label="More projects" className="pager">
        {project.prev && (
          <Link href={`/projects/${project.prev.slug}`} rel="prev">
            <span>Previous</span>
            {project.prev.title}
          </Link>
        )}
        {project.next && (
          <Link href={`/projects/${project.next.slug}`} rel="next" className="next">
            <span>Next</span>
            {project.next.title}
          </Link>
        )}
      </nav>
    </article>
  )
}
