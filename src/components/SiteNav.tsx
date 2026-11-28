'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

type Item = { label: string; href: string }

function isCurrent(pathname: string, href: string, items: readonly Item[]) {
  if (pathname === href) return true
  // Section match, unless a more specific nav item matches exactly
  return pathname.startsWith(`${href}/`) && !items.some((i) => i.href !== href && pathname === i.href)
}

export function SiteNav({ items }: { items: readonly Item[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const links = (onClick?: () => void) =>
    [...items, { label: 'Contact', href: '#contact' }].map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={onClick}
        aria-current={item.href.startsWith('/') && isCurrent(pathname, item.href, items) ? 'page' : undefined}
      >
        {item.label}
      </Link>
    ))

  return (
    <>
      <nav aria-label="Primary" className="nav-links">
        {links()}
      </nav>
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        Menu
      </button>
      <div id="mobile-menu" ref={menuRef} className="mobile-menu" hidden={!open} style={{ flexBasis: '100%' }}>
        <ul>
          {links(() => setOpen(false)).map((link) => (
            <li key={link.key}>{link}</li>
          ))}
        </ul>
      </div>
    </>
  )
}
