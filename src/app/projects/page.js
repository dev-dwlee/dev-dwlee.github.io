import Link from 'next/link'
import PageHero from '@/components/PageHero'
import projects from '@/data/projects.json'

export const metadata = {
  title: 'Software',
  description: 'Open-source computational tools, formal proof environments, and research software.',
  alternates: { canonical: '/projects/' },
}

export default function ProjectsPage() {
  return (
    <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl">
        <PageHero
          eyebrow="Engineering & Research"
          title="Software"
          description="Open-source computational tools, formal proof workflows, and research software implementations."
        />

        <section className="panel">
          <div className="panel-header flex flex-wrap items-center justify-between gap-3">
            <h2>Indexed Repositories</h2>
            <a
              href="https://github.com/dev-dwlee"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted hover:text-fg underline underline-offset-4"
            >
              GitHub Profile &nearr;
            </a>
          </div>

          <div className="panel-body grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="project-card flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase text-emerald-700 font-medium">
                      {p.status} &middot; {p.domain}
                    </span>
                    {p.year && (
                      <span className="font-mono text-xs text-muted">{p.year}</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-fg">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{p.summary}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                  {p.source && (
                    <a
                      href={p.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-900 hover:text-blue-600 underline underline-offset-4"
                    >
                      Source &nearr;
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-900 hover:text-blue-600 underline underline-offset-4"
                    >
                      Live &nearr;
                    </a>
                  )}
                  {p.writeup && (
                    <Link
                      href={p.writeup}
                      className="text-zinc-900 hover:text-blue-600 underline underline-offset-4"
                    >
                      Write-up &rarr;
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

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
