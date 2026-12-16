import PageHero from '@/components/PageHero'
import BlogListClient from '@/components/BlogListClient'
import { getAllBlogPosts } from '@/lib/markdown'

export const metadata = {
  title: 'Blog',
  description: 'Bilingual Korean and English writing on mathematics, biomedical engineering, and scientific software.',
  alternates: { canonical: '/blog/' },
}

export default function BlogIndexPage() {
  const posts = getAllBlogPosts()

  return (
    <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl">
        <PageHero
          eyebrow="Korean & English Writing"
          title="Blog"
          description="Technical essays, study walkthroughs, and engineering notes written in Korean and English."
        />

        <BlogListClient posts={posts} />
      </div>
    </main>
  )
}
