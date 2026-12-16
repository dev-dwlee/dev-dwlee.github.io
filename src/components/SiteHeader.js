'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/data/site'

function normalizePath(path) {
  if (!path) return '/'
  const clean = path.replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

export default function SiteHeader() {
  const pathname = normalizePath(usePathname())

  const isActive = (item) => {
    const target = normalizePath(item.href)
    if (target === '/') {
      return pathname === '/'
    }
    return pathname === target || pathname.startsWith(`${target}/`)
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`nav-link ${isActive(item) ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
