import Link from 'next/link'
import { SITE } from '@/data/site'

export default function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 pb-12 pt-4">
      <div className="panel">
        <div className="panel-body flex flex-col items-center justify-between gap-2 text-xs font-mono text-muted sm:flex-row">
          <p>&copy; 2026 {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-fg transition-colors">
              Home
            </Link>
            <Link href="/math/" className="hover:text-fg transition-colors">
              Math
            </Link>
            <Link href="/research/" className="hover:text-fg transition-colors">
              Research
            </Link>
            <Link href="/blog/" className="hover:text-fg transition-colors">
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
