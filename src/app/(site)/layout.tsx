import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { sanityFetch } from '@/sanity/client'
import { SETTINGS_QUERY } from '@/sanity/queries'
import type { Settings } from '@/sanity/types'

async function getSettings() {
  return sanityFetch<Settings>({ query: SETTINGS_QUERY, tags: ['siteSettings'] })
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  const title = settings?.title || 'HAMH'
  return {
    title: { default: title, template: `%s · ${title}` },
    description: settings?.description,
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 sm:px-6">
          <header className="flex items-center justify-between py-8">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              {settings?.title || 'HAMH'}
            </Link>
            <nav className="flex gap-6 text-sm">
              {settings?.navigation?.map((item) => (
                <Link key={item._key} href={item.href} className="hover:underline underline-offset-4">
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="flex-1 pb-24">{children}</main>
          <footer className="border-t border-neutral-200 py-8 text-sm text-neutral-500 dark:border-neutral-800">
            {settings?.footerText || `© ${new Date().getFullYear()} ${settings?.title || 'HAMH'}`}
          </footer>
        </div>
      </body>
    </html>
  )
}
