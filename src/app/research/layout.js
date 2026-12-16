import ResearchSubNav from '@/components/ResearchSubNav'

export const metadata = {
  title: {
    default: 'Research Notes',
    template: '%s - Research Notes | Dongwoo Lee',
  },
  description:
    'Research notes on digital healthcare, mathematical biology, information geometry, and quantum computing.',
}

export default function ResearchLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <ResearchSubNav />
      <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  )
}
