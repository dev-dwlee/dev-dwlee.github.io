import fs from 'node:fs'
import path from 'node:path'
import { SITE } from '@/data/site'
import { getAllBlogPosts, getAllResearchPapers } from '@/lib/markdown'

export const dynamic = 'force-static'

function collectMdxRoutes(baseDir, urlPrefix) {
  if (!fs.existsSync(baseDir)) return []
  const routes = []

  function walk(currentDir, segments) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(currentDir, entry.name), [...segments, entry.name])
      } else if (entry.isFile() && entry.name === 'page.mdx') {
        const rel = segments.length > 0 ? `${segments.join('/')}/` : ''
        routes.push(`${urlPrefix}${rel}`)
      }
    }
  }

  walk(baseDir, [])
  return routes.sort()
}

export default function sitemap() {
  const now = new Date()

  const staticRoutes = [
    '/',
    '/about/',
    '/logs/',
    '/projects/',
    '/research/',
    '/research/papers/',
    '/math/',
    '/blog/',
  ]

  const mathRoutes = collectMdxRoutes(
    path.join(process.cwd(), 'src', 'app', 'math'),
    '/math/'
  )
  const paperRoutes = getAllResearchPapers().map(
    (p) => `/research/papers/${p.slug}/`
  )
  const blogRoutes = getAllBlogPosts().map(
    (b) => `/blog/${b.lang}/${b.slug}/`
  )

  const uniqueRoutes = Array.from(
    new Set([...staticRoutes, ...mathRoutes, ...paperRoutes, ...blogRoutes])
  )

  return uniqueRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
  }))
}
