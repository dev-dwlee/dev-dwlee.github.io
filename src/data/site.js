export const URLS = {
  portfolio: '/',
  about: '/about/',
  research: '/research/',
  math: '/math/',
  projects: '/projects/',
  blog: '/blog/',
  logs: '/logs/',
}

export const SITE = {
  name: 'Dongwoo Lee',
  url: 'https://dev-dwlee.github.io',
  title: 'Dongwoo Lee - Portfolio & Academic Archive',
  description:
    'Dongwoo Lee is an undergraduate researcher focusing on digital healthcare, mathematical biology, formal mathematics, and quantum computing.',
  email: 'hepsdata@gmail.com',
  location: 'Dongtan, South Korea',
  github: 'https://github.com/dev-dwlee',
  portfolio: URLS.portfolio,
}

export const NAV_ITEMS = [
  { label: 'Home', href: URLS.portfolio, key: 'portfolio' },
  { label: 'About', href: URLS.about, key: 'about' },
  { label: 'Research', href: URLS.research, key: 'research' },
  { label: 'Math', href: URLS.math, key: 'math' },
  { label: 'Software', href: URLS.projects, key: 'projects' },
  { label: 'Blog', href: URLS.blog, key: 'blog' },
  { label: 'Notes', href: URLS.logs, key: 'logs' },
]

export const ARCHIVE_CARDS = [
  {
    title: 'Research Archive',
    eyebrow: 'Literature & Theory',
    href: URLS.research,
    description:
      'Paper reviews, mathematical formulations, and methodological notes across digital healthcare, information geometry, and quantum algorithms.',
  },
  {
    title: 'Math Archive',
    eyebrow: 'Notes & Proofs',
    href: URLS.math,
    description:
      'Subject notebooks across foundations, analysis, topology, algebra, and geometry, along with Enjoying Math curriculum notes.',
  },
  {
    title: 'Software',
    eyebrow: 'Tools & Systems',
    href: URLS.projects,
    description:
      'Open-source research software, Lean 4 / LaTeX workflows, and computational tools.',
  },
  {
    title: 'Bilingual Blog',
    eyebrow: 'Korean & English',
    href: URLS.blog,
    description:
      'Essays and technical walkthroughs in Korean and English bridging mathematics, scientific computing, and Linux workflows.',
  },
]

export const SOCIALS = [
  {
    name: 'GitHub',
    handle: '@dev-dwlee',
    href: 'https://github.com/dev-dwlee',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  },
  {
    name: 'YouTube',
    handle: '@DongwooLee',
    href: 'https://www.youtube.com/@DongwooLee-ti2kv',
    img: 'https://www.svgrepo.com/show/475700/youtube-color.svg',
  },
]

export const LANGUAGES = [
  { name: 'C', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
  { name: 'C++', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Lean 4', img: '/lean.svg' },
  { name: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Julia', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/julia/julia-original.svg' },
  { name: 'R', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg' },
  { name: 'MATLAB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matlab/matlab-original.svg' },
]

export const TOOLS = [
  { name: 'PyTorch', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'TensorFlow', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'LaTeX', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/latex/latex-original.svg' },
]
