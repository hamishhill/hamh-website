import Link from 'next/link'
import { NAV_ITEMS } from '@/lib/site'
import type { Profile } from '@/sanity/types'

export function SiteFooter({ profile }: { profile: Profile }) {
  const name = profile?.name || 'Hamish Hill'
  return (
    <footer className="site-footer">
      <div className="wrap row">
        <span>
          © {new Date().getFullYear()} {name}
        </span>
        <nav aria-label="Footer">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            {profile?.linkedinUrl && (
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
