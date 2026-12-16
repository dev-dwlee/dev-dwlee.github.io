import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllBlogPosts, getBlogPost } from '@/lib/markdown'

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    lang: post.lang,
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params
  const post = await getBlogPost(lang, slug)
  if (!post) return { title: 'Post Not Found' }

  const altLang = lang === 'ko' ? 'en' : 'ko'
  const altPost = post.translationSlug
    ? await getBlogPost(altLang, post.translationSlug)
    : null

  const languages = {
    [lang === 'ko' ? 'ko-KR' : 'en-US']: `/blog/${lang}/${slug}/`,
  }
  if (altPost) {
    languages[altLang === 'ko' ? 'ko-KR' : 'en-US'] = `/blog/${altLang}/${altPost.slug}/`
  }

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${lang}/${slug}/`,
      languages,
    },
  }
}

export default async function BlogPostPage({ params }) {
  const { lang, slug } = await params
  const post = await getBlogPost(lang, slug)
  if (!post) notFound()

  const altLang = lang === 'ko' ? 'en' : 'ko'
  const altPost = post.translationSlug
    ? await getBlogPost(altLang, post.translationSlug)
    : null

  return (
    <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl">
        <article className="panel" lang={post.lang}>
          <div className="panel-header">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-2 py-0.5 rounded bg-zinc-900 text-white uppercase text-[10px]">
                  {post.lang}
                </span>
                <span className="text-muted">{post.date}</span>
              </div>

              <div className="flex items-center gap-4 font-mono text-xs">
                {altPost && (
                  <Link
                    href={`/blog/${altLang}/${altPost.slug}/`}
                    className="px-2.5 py-1 rounded border border-zinc-300 bg-zinc-50 text-zinc-800 hover:border-zinc-900 transition-colors"
                  >
                    {altLang === 'ko' ? '한국어 버전 →' : 'English Version →'}
                  </Link>
                )}
                <Link
                  href="/blog/"
                  className="text-muted hover:text-fg underline underline-offset-4"
                >
                  &larr; All Posts
                </Link>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">
              {post.title}
            </h1>
            {post.summary && (
              <p className="mt-2 text-sm text-muted leading-relaxed">{post.summary}</p>
            )}
          </div>

          <div className="panel-body">
            <div
              className="prose-article prose prose-zinc max-w-none"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>
        </article>
      </div>
    </main>
  )
}
