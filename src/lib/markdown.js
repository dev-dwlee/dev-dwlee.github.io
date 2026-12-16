import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkRehype from 'remark-rehype'
import rehypeKatex from 'rehype-katex'
import rehypeStringify from 'rehype-stringify'

const RESEARCH_PAPERS_DIR = path.join(process.cwd(), 'content', 'research', 'papers')
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export async function renderMarkdownToHtml(markdown) {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeKatex)
    .use(rehypeStringify)
    .process(markdown)

  return String(result)
}

function readMarkdownFiles(dir, { excludeReadme = true } = {}) {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile() || !entry.name.endsWith('.md')) return false
      if (excludeReadme && entry.name.toLowerCase() === 'readme.md') return false
      return true
    })
    .map((entry) => entry.name)
    .sort()
}

export function getAllResearchPapers() {
  return readMarkdownFiles(RESEARCH_PAPERS_DIR).map((fileName) => {
    const slug = fileName.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(RESEARCH_PAPERS_DIR, fileName), 'utf8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title || slug,
      authors: data.authors || '',
      year: data.year || '',
      status: data.status || 'Note',
      summary: data.summary || '',
      link: data.link || '',
      content,
    }
  })
}

export async function getResearchPaperBySlug(slug) {
  const filePath = path.join(RESEARCH_PAPERS_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const html = await renderMarkdownToHtml(content)
  return {
    slug,
    title: data.title || slug,
    authors: data.authors || '',
    year: data.year || '',
    status: data.status || 'Note',
    summary: data.summary || '',
    link: data.link || '',
    html,
  }
}

export function getBlogPostsByLang(lang) {
  const langDir = path.join(BLOG_DIR, lang)
  return readMarkdownFiles(langDir)
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const raw = fs.readFileSync(path.join(langDir, fileName), 'utf8')
      const { data, content } = matter(raw)
      return {
        slug,
        lang: data.lang || lang,
        title: data.title || slug,
        date: data.date ? String(data.date).slice(0, 10) : '',
        summary: data.summary || '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        translationSlug: data.translationSlug || null,
        status: data.status || 'published',
        content,
      }
    })
    .filter((post) => post.status !== 'draft')
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
}

export function getAllBlogPosts() {
  const all = [...getBlogPostsByLang('ko'), ...getBlogPostsByLang('en')]
  return all.sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : `${a.lang}/${a.slug}`.localeCompare(`${b.lang}/${b.slug}`)
  )
}

export async function getBlogPost(lang, slug) {
  if (lang !== 'ko' && lang !== 'en') return null
  const filePath = path.join(BLOG_DIR, lang, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const html = await renderMarkdownToHtml(content)
  return {
    slug,
    lang: data.lang || lang,
    title: data.title || slug,
    date: data.date ? String(data.date).slice(0, 10) : '',
    summary: data.summary || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    translationSlug: data.translationSlug || null,
    status: data.status || 'published',
    html,
  }
}
