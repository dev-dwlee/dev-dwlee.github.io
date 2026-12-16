import Link from 'next/link'
import CategoryGrid, { EnjoyingMathGrid } from '@/components/CategoryGrid'

export const metadata = {
  title: 'Math Archive',
  description: 'Mathematical notebook, formal verification notes, and Enjoying Math study archives.',
  alternates: { canonical: '/math/' },
}

export default function MathOverviewPage() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
        Mathematical Archive
      </p>
      <h1>Mathematics &amp; Study Notes</h1>
      <p>
        Personal notebook and working archive for foundational mathematics, formal proofs, and{' '}
        <Link href="/math/enjoy/">Enjoying Math</Link> study tracks. Highlight sample:{' '}
        <Link href="/math/analysis/intro/kds-04a-completeness/">
          KDS 04-a Completeness Axiom Note
        </Link>
        .
      </p>

      <EnjoyingMathGrid />

      <div className="mt-10 flex items-center justify-between border-b border-zinc-200 pb-2 not-prose">
        <h2 className="!m-0 !border-none !p-0 text-xl font-bold text-zinc-900">
          Subject Notebooks
        </h2>
        <Link
          href="/math/topics/"
          className="font-mono text-xs text-zinc-600 hover:text-zinc-900 underline underline-offset-4"
        >
          Browse Topics Index &rarr;
        </Link>
      </div>
      <CategoryGrid />
    </div>
  )
}
