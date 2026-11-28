import type { Metadata } from 'next'
import Link from 'next/link'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'
import { ContactSection } from '@/components/ContactSection'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { NAV_ITEMS, SITE_URL, getProfile, getSettings } from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['opsz'] })

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()])
  const name = profile?.name || settings?.title || 'Hamish Hill'
  const siteTitle = profile?.headline ? `${name} | ${profile.headline}` : name
  const description = profile?.seo?.description || profile?.valueProposition || settings?.description
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: profile?.seo?.title || siteTitle, template: `%s · ${name}` },
    description,
    openGraph: { type: 'website', siteName: name, title: siteTitle, description, url: '/' },
    twitter: { card: 'summary_large_image', title: siteTitle, description },
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile()
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap bar" style={{ flexWrap: 'wrap' }}>
            <Link href="/" className="brand">
              {profile?.name || 'Hamish Hill'}
              {profile?.location && <span>{profile.location}</span>}
            </Link>
            <SiteNav items={NAV_ITEMS} />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="wrap">
          {children}
          <ContactSection profile={profile} />
        </main>
        <SiteFooter profile={profile} />
      </body>
    </html>
  )
}
