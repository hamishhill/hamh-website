import type { Metadata } from 'next'
import { RichText } from '@/components/RichText'
import { SkillTags } from '@/components/SkillTags'
import { Timeline } from '@/components/Timeline'
import { getProfile, getRoles } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile()
  const description = profile?.aboutTeaser || `About ${profile?.name || 'Hamish Hill'}: career, skills and experience.`
  return { title: 'About', description, alternates: { canonical: '/about' }, openGraph: { title: 'About', description, url: '/about' } }
}

export default async function AboutPage() {
  const [profile, roles] = await Promise.all([getProfile(), getRoles()])
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">About</p>
        <h1>{profile?.name || 'About'}</h1>
        {profile?.headline && <p className="lede">{profile.headline}</p>}
      </header>

      <section className="two-col section reveal" style={{ paddingTop: 24 }} aria-label="Bio and skills">
        <div data-testid="bio">
          <RichText value={profile?.bio} />
        </div>
        <SkillTags groups={profile?.skillGroups} />
      </section>

      <section className="section reveal" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <Timeline roles={roles} />
        {profile?.education && (
          <p className="text-[var(--mute)]" data-testid="education">
            {profile.education}
          </p>
        )}
      </section>

      <p className="section">
        <a className="btn primary" href="#contact">
          Get in touch
        </a>
      </p>
    </>
  )
}
