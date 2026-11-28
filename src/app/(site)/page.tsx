import type { Metadata } from 'next'
import Link from 'next/link'
import { MetricGrid } from '@/components/MetricGrid'
import { ProjectCard } from '@/components/ProjectCard'
import { SITE_URL, getProfile } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile()
  // Omit `title` so the layout's default (name | headline) applies.
  return { alternates: { canonical: '/' }, description: profile?.seo?.description || profile?.valueProposition }
}

export default async function HomePage() {
  const profile = await getProfile()
  if (!profile) {
    return <p className="hero lede">Content is on its way.</p>
  }
  const featured = (profile.featuredProjects || []).filter((p) => p !== null)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline,
    url: SITE_URL,
    ...(profile.location ? { address: { '@type': 'PostalAddress', addressLocality: profile.location } } : {}),
    sameAs: profile.linkedinUrl ? [profile.linkedinUrl] : [],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="hero" data-testid="hero" aria-labelledby="hero-heading">
        <p className="eyebrow" data-testid="hero-name">
          {profile.name}
        </p>
        <h1 id="hero-heading">{profile.headline}</h1>
        <p className="lede" data-testid="hero-value">
          {profile.valueProposition}
        </p>
        <div className="cta">
          <Link className="btn primary" href="/projects">
            View projects
          </Link>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </section>

      <MetricGrid metrics={profile.metrics} label="Headline results" />

      {featured.length > 0 && (
        <section className="section reveal" aria-labelledby="featured-heading" data-testid="featured-projects">
          <h2 id="featured-heading">Featured projects</h2>
          <ul className="grid three">
            {featured.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/projects" className="underline underline-offset-4">
              See all projects
            </Link>
          </p>
        </section>
      )}

      {profile.aboutTeaser && (
        <section className="section reveal" aria-labelledby="about-heading" data-testid="about-teaser">
          <h2 id="about-heading">About</h2>
          <p className="lede" style={{ marginTop: 0 }}>
            {profile.aboutTeaser}
          </p>
          <Link className="btn" href="/about">
            More about me
          </Link>
        </section>
      )}
    </>
  )
}
