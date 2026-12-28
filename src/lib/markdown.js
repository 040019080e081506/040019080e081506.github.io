import { uniqueTags } from './tags'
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

function isPublicPaper(status) {
  return !['draft', 'template', 'private'].includes(String(status).toLowerCase())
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
  }).filter(paper => isPublicPaper(paper.status))
}

export async function getResearchPaperBySlug(slug) {
  const filePath = path.join(RESEARCH_PAPERS_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  if (!isPublicPaper(data.status)) return null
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

function postDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return value ? String(value).slice(0, 10) : ''
}

// Opt in only on the blog preview. Feeds and the sitemap always use public posts.
function readPost(lang, slug, preview) {
  if (!['ko', 'en'].includes(lang) || !slug || /[/\\]/.test(slug) || slug.endsWith('.draft')) return null
  const base = path.join(BLOG_DIR, lang, slug)
  const local = !fs.existsSync(base + '.md')
  if (local && !preview) return null
  const file = base + (local ? '.draft.md' : '.md')
  if (!fs.existsSync(file)) return null
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  const status = local ? 'draft' : data.status || 'published'
  if (status !== 'published' && !(preview && status === 'draft')) return null
  return {
    slug, lang, status, content,
    title: data.title || slug,
    date: postDate(data.date),
    summary: data.summary || '',
    tags: Array.isArray(data.tags) ? uniqueTags(data.tags) : [],
    translationSlug: data.translationSlug || null,
  }
}

export function getBlogPostsByLang(lang, { drafts = false } = {}) {
  const preview = drafts && process.env.NODE_ENV === 'development'
  const slugs = new Set(readMarkdownFiles(path.join(BLOG_DIR, lang))
    .filter(name => preview || !name.endsWith('.draft.md'))
    .map(name => name.replace(/(?:\.draft)?\.md$/, '')))
  return [...slugs].map(slug => readPost(lang, slug, preview)).filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export function getAllBlogPosts(options) {
  const all = [...getBlogPostsByLang('ko', options), ...getBlogPostsByLang('en', options)]
  return all.sort((a, b) => b.date.localeCompare(a.date) ||
    (a.lang + '/' + a.slug).localeCompare(b.lang + '/' + b.slug))
}

export async function getBlogPost(lang, slug) {
  const post = readPost(lang, slug, process.env.NODE_ENV === 'development')
  if (!post) return null
  const { content, ...metadata } = post
  return { ...metadata, html: await renderMarkdownToHtml(content) }
}
