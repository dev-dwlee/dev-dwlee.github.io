import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { getAllResearchPapers } from '@/lib/markdown'

export const metadata = {
  title: 'Research Notes',
  description:
    'Working archive for academic paper reviews, literature summaries, and theoretical methodologies across digital healthcare, mathematics, and quantum computing.',
  alternates: { canonical: '/research/' },
}

export default function ResearchIndexPage() {
  const papers = getAllResearchPapers()

  return (
    <>
      <PageHero
        eyebrow="Research Archive"
        title="Research Notes"
        description="Working archive for academic paper reviews, literature summaries, and theoretical methodologies across digital healthcare, mathematics, and quantum computing."
      />

      <section className="panel">
        <div className="panel-header flex items-center justify-between gap-3">
          <h2>Paper Reviews &amp; Notes</h2>
          <Link
            href="/research/papers/"
            className="font-mono text-xs text-muted hover:text-fg underline underline-offset-4"
          >
            All Papers &rarr;
          </Link>
        </div>

        <div className="panel-body grid gap-4">
          {papers.map((paper) => (
            <Link
              key={paper.slug}
              href={`/research/papers/${paper.slug}/`}
              className="project-card block"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase text-blue-600 font-medium">
                  {paper.status}
                </span>
                {paper.year && (
                  <span className="font-mono text-xs text-muted">{paper.year}</span>
                )}
              </div>
              <h3 className="mt-2 text-base font-semibold text-fg">{paper.title}</h3>
              {paper.authors && (
                <p className="mt-1 font-mono text-xs text-muted">{paper.authors}</p>
              )}
              {paper.summary && (
                <p className="mt-2 text-sm text-muted leading-relaxed">{paper.summary}</p>
              )}
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
