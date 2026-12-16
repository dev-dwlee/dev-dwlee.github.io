import Link from 'next/link'
import PageHero from '@/components/PageHero'
import LogsFeed from '@/components/LogsFeed'

export const metadata = {
  title: 'Notes & Logs',
  description:
    "A living timeline of study progress in the 'Enjoying Math' community, technical notes, and interactive math canvas visualizations.",
  alternates: { canonical: '/logs/' },
}

export default function LogsPage() {
  return (
    <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl">
        <PageHero
          eyebrow="Portfolio section"
          title="Notes & Logs"
          description="A living timeline of study progress in the 'Enjoying Math' community, technical notes, and interactive math canvas visualizations."
        />

        <LogsFeed />

        <div className="h-8" />

        <section className="panel">
          <div className="panel-body flex justify-end text-sm text-muted">
            <Link href="/" className="font-mono text-xs text-fg hover:underline underline-offset-4">
              &larr; Back to Portfolio
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
