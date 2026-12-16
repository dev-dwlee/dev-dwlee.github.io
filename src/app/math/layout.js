import MathHeaderNav from '@/components/MathHeaderNav'

export const metadata = {
  title: {
    default: 'Math Archive',
    template: '%s - Math Archive | Dongwoo Lee',
  },
  description: "Dongwoo Lee's math archive for notes, studies, and formalizations.",
}

export default function MathLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <MathHeaderNav />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 bg-white">
        <article className="math-article prose prose-zinc max-w-none">
          {children}
        </article>
      </main>
    </div>
  )
}
