'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

function normalizePath(path) {
  if (!path) return '/research'
  const clean = path.replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

export default function ResearchSubNav() {
  const pathname = normalizePath(usePathname())
  const isPapers = pathname.startsWith('/research/papers')

  return (
    <div className="border-b border-zinc-200 bg-zinc-50/70">
      <div className="mx-auto flex max-w-4xl items-center px-4 py-2.5 sm:px-6">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs" aria-label="Research Archive sub-navigation">
          <span className="uppercase tracking-wider text-zinc-400">Research Archive</span>
          <div className="h-3.5 w-px bg-zinc-200" aria-hidden="true" />
          <Link
            href="/research/"
            className={`transition-colors ${!isPapers ? 'text-zinc-900 font-semibold' : 'text-zinc-500 hover:text-zinc-900 font-medium'}`}
          >
            Research
          </Link>
          <Link
            href="/research/papers/"
            className={`transition-colors ${isPapers ? 'text-zinc-900 font-semibold' : 'text-zinc-500 hover:text-zinc-900 font-medium'}`}
          >
            Papers
          </Link>
        </nav>
      </div>
    </div>
  )
}
