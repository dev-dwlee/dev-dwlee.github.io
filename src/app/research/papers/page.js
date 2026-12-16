import Link from 'next/link'
import { getAllResearchPapers } from '@/lib/markdown'

export const metadata = {
  title: 'Papers',
  description: 'Structured paper review index and markdown literature archive.',
  alternates: { canonical: '/research/papers/' },
}

export default function ResearchPapersPage() {
  const papers = getAllResearchPapers()

  return (
    <section className="panel">
      <div className="panel-header flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase text-muted mb-1">Literature Archive</p>
          <h1>Papers</h1>
        </div>
        <Link
          href="/research/"
          className="font-mono text-xs text-muted hover:text-fg underline underline-offset-4"
        >
          &larr; Research Overview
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
            <h2 className="mt-2 text-base font-semibold text-fg">{paper.title}</h2>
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
  )
}
