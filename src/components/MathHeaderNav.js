'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

function normalizePath(path) {
  if (!path) return '/math'
  const clean = path.replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

export default function MathHeaderNav() {
  const pathname = normalizePath(usePathname())

  const navItems = [
    { label: 'Overview', href: '/math/', key: 'overview' },
    { label: 'Enjoying Math', href: '/math/enjoy/', key: 'enjoy' },
    { label: 'Topics', href: '/math/topics/', key: 'topics' },
  ]

  const isActive = (key) => {
    if (key === 'overview') return pathname === '/math'
    if (key === 'enjoy') return pathname.startsWith('/math/enjoy')
    return pathname !== '/math' && !pathname.startsWith('/math/enjoy')
  }

  return (
    <div className="border-b border-zinc-200 bg-zinc-50/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs" aria-label="Math Archive sub-navigation">
          <span className="uppercase tracking-wider text-zinc-400">Math Archive</span>
          <div className="h-3.5 w-px bg-zinc-200" aria-hidden="true" />
          {navItems.map((item) => {
            const active = isActive(item.key)
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`transition-colors ${
                  active
                    ? 'text-zinc-900 font-semibold'
                    : 'text-zinc-500 hover:text-zinc-900 font-medium'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
