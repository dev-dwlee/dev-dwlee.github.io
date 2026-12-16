import Link from 'next/link'
import {
  AnalysisIcon,
  TopologyIcon,
  GeometryIcon,
  AlgebraIcon,
  FoundationsIcon,
  KdsIcon,
  JmsIcon,
  SingleCalculusIcon,
  QuantumIcon,
} from './AnimatedIcons'

const academicCategories = [
  {
    title: 'Foundations & Logic',
    href: '/math/foundations/',
    icon: <FoundationsIcon color="#4338ca" />,
    topics: [
      { name: 'Set Theory', href: '/math/foundations/set-theory/' },
      { name: 'Logic', href: '/math/foundations/logic/' },
      { name: 'Calculus (Practice)', href: '/math/enjoy/calculus/' },
    ],
  },
  {
    title: 'Analysis',
    href: '/math/analysis/',
    icon: <AnalysisIcon color="#2563eb" />,
    topics: [
      { name: 'Intro', href: '/math/analysis/intro/' },
      { name: 'Multivariable', href: '/math/analysis/multi/' },
      { name: 'Complex', href: '/math/analysis/complex/' },
      { name: 'Measure Theory', href: '/math/analysis/measure/' },
    ],
  },
  {
    title: 'Topology',
    href: '/math/topology/',
    icon: <TopologyIcon color="#059669" />,
    topics: [{ name: 'General Topology', href: '/math/topology/general/' }],
  },
  {
    title: 'Algebra',
    href: '/math/algebra/',
    icon: <AlgebraIcon color="#7e22ce" />,
    topics: [
      { name: 'Linear', href: '/math/algebra/linear/' },
      { name: 'Abstract', href: '/math/algebra/abstract/' },
    ],
  },
  {
    title: 'Geometry',
    href: '/math/geometry/',
    icon: <GeometryIcon color="#e11d48" />,
    topics: [
      { name: 'Differential', href: '/math/geometry/differential/' },
      { name: 'Algebraic', href: '/math/geometry/algebraic/' },
      { name: 'Complex', href: '/math/geometry/complex/' },
    ],
  },
]

const communityStudies = [
  {
    title: 'KDS 7th',
    subtitle: '기초부터 시작하는 대학원 수학',
    href: '/math/enjoy/kds/',
    icon: <KdsIcon color="#d97706" />,
    topics: [
      { name: 'Graduate Math', href: '/math/enjoy/kds/' },
      { name: '7th Archive', href: '/math/enjoy/kds/' },
    ],
  },
  {
    title: 'JMS 발췌반 4.5th',
    subtitle: '직장인과 문과생들을 위한 수학',
    href: '/math/enjoy/jms/',
    icon: <JmsIcon color="#ea580c" />,
    topics: [
      { name: 'General Math', href: '/math/enjoy/jms/' },
      { name: '4.5th Archive', href: '/math/enjoy/jms/' },
    ],
  },
  {
    title: '일변수미적분학(기본) 2nd',
    subtitle: '일변수미적분학 기본 스터디',
    href: '/math/enjoy/calculus/',
    icon: <SingleCalculusIcon color="#0284c7" />,
    topics: [
      { name: 'Calculus', href: '/math/enjoy/calculus/' },
      { name: '2nd Archive', href: '/math/enjoy/calculus/' },
    ],
  },
  {
    title: '양자컴퓨팅',
    subtitle: 'Quantum Computing 세부 스터디',
    href: '/math/enjoy/quantum/',
    icon: <QuantumIcon color="#7c3aed" />,
    topics: [
      { name: 'Quantum Information', href: '/math/enjoy/quantum/' },
      { name: 'Special Study', href: '/math/enjoy/quantum/' },
    ],
  },
]

function CategoryCard({ cat }) {
  return (
    <Link href={cat.href} className="math-card group">
      <div className="flex-1 mb-6">
        <h3 className="math-card-title group-hover:underline decoration-1 underline-offset-4">
          {cat.title}
        </h3>
        {cat.subtitle && <p className="math-card-desc">{cat.subtitle}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {cat.topics.map((topic) => (
          <span
            key={topic.name}
            className="px-2 py-0.5 border border-gray-300 text-[0.7rem] uppercase tracking-wider text-gray-500 bg-gray-50"
          >
            {topic.name}
          </span>
        ))}
      </div>
    </Link>
  )
}

export default function CategoryGrid() {
  return (
    <div className="my-10 not-prose font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {academicCategories.map((cat) => (
          <CategoryCard key={cat.title} cat={cat} />
        ))}
      </div>
    </div>
  )
}

export function EnjoyingMathGrid() {
  return (
    <div className="my-10 not-prose font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 px-1">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Study Groups</h2>
          <p className="text-sm text-zinc-500 font-medium mt-0.5">수학의 즐거움 커뮤니티</p>
        </div>

        <a
          href="https://www.youtube.com/@enjoyingmath9346"
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-center inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:border-red-200 hover:bg-red-50/50 hover:shadow-md transition-all group/yt"
          title="수학의 즐거움 유튜브 채널"
        >
          <svg viewBox="0 0 288 202" className="w-5 h-auto transition-transform group-hover/yt:scale-110">
            <path
              fill="#FF0000"
              d="M282.8 31.7c-3.3-12.4-13.1-22.1-25.5-25.5C234.8 0 144 0 144 0S53.2 0 30.7 6.2C18.3 9.6 8.5 19.3 5.2 31.7 0 54.3 0 101 0 101s0 46.7 5.2 69.3c3.3 12.4 13.1 22.1 25.5 25.5 22.5 6.2 113.3 6.2 113.3 6.2s90.8 0 113.3-6.2c12.4-3.3 22.1-13.1 25.5-25.5 5.2-22.5 5.2-69.3 5.2-69.3s0-46.7-5.2-69.3z"
            />
            <polygon fill="#FFFFFF" points="115.2,143.6 190.1,101 115.2,58.4" />
          </svg>
          <span className="text-xs font-semibold text-zinc-700 group-hover/yt:text-red-700 transition-colors">
            YouTube Channel
          </span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {communityStudies.map((study) => (
          <CategoryCard key={study.title} cat={study} />
        ))}
      </div>
    </div>
  )
}
