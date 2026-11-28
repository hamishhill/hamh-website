import type { Profile } from '@/sanity/types'

export function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Let&apos;s talk.</h2>
      {profile?.availability && <p data-testid="availability">{profile.availability}</p>}
      <p className="cta">
        {profile?.email && (
          <a className="btn primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        )}
        {profile?.linkedinUrl && (
          <a className="btn" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn<span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </p>
    </section>
  )
}
