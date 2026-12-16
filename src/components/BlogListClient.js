'use client'

import { useState } from 'react'
import Link from 'next/link'

const LANG_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'ko', label: '한국어 (KO)' },
  { key: 'en', label: 'English (EN)' },
]

export default function BlogListClient({ posts }) {
  const [langFilter, setLangFilter] = useState('all')

  const visiblePosts =
    langFilter === 'all' ? posts : posts.filter((post) => post.lang === langFilter)

  return (
    <section className="panel">
      <div className="panel-header flex flex-wrap items-center justify-between gap-3">
        <h2>Articles</h2>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs" aria-label="Filter articles by language">
          {LANG_OPTIONS.map((opt) => {
            const count =
              opt.key === 'all'
                ? posts.length
                : posts.filter((p) => p.lang === opt.key).length
            const active = langFilter === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setLangFilter(opt.key)}
                className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'bg-zinc-50 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-200 text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="panel-body grid gap-4">
        {visiblePosts.length > 0 ? (
          visiblePosts.map((post) => (
            <Link
              key={`${post.lang}-${post.slug}`}
              href={`/blog/${post.lang}/${post.slug}/`}
              className="project-card block"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 text-white font-mono text-[10px] uppercase">
                    {post.lang}
                  </span>
                  <span className="font-mono text-xs text-muted">{post.date}</span>
                </div>
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 font-mono text-[10px] text-zinc-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-fg">{post.title}</h3>
              {post.summary && (
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{post.summary}</p>
              )}
            </Link>
          ))
        ) : (
          <div className="p-8 text-center font-mono text-sm text-muted border border-dashed border-zinc-200 rounded-xl">
            No articles published for this language yet.
          </div>
        )}
      </div>
    </section>
  )
}
