import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllResearchPapers, getResearchPaperBySlug } from '@/lib/markdown'

export function generateStaticParams() {
  return getAllResearchPapers().map((paper) => ({ slug: paper.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const paper = await getResearchPaperBySlug(slug)
  if (!paper) return { title: 'Paper Not Found' }
  return {
    title: paper.title,
    description: paper.summary || 'Research paper review and notes.',
    alternates: { canonical: `/research/papers/${slug}/` },
  }
}

export default async function ResearchPaperDetailPage({ params }) {
  const { slug } = await params
  const paper = await getResearchPaperBySlug(slug)
  if (!paper) notFound()

  return (
    <article className="panel">
      <div className="panel-header">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="font-mono text-xs uppercase text-blue-600 font-medium">
            {paper.status}
            {paper.year ? ` · ${paper.year}` : ''}
          </span>
          <Link
            href="/research/papers/"
            className="font-mono text-xs text-muted hover:text-fg underline underline-offset-4"
          >
            &larr; All Papers
          </Link>
        </div>
        {paper.authors && (
          <p className="font-mono text-xs text-muted mb-2">{paper.authors}</p>
        )}
        {paper.link && (
          <p className="font-mono text-xs">
            <a
              href={paper.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-700 hover:text-blue-600 underline underline-offset-4"
            >
              Reference Link &nearr;
            </a>
          </p>
        )}
      </div>

      <div className="panel-body">
        <div
          className="prose-article prose prose-zinc max-w-none"
          dangerouslySetInnerHTML={{ __html: paper.html }}
        />
      </div>
    </article>
  )
}
