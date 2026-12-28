import projects from '@/data/projects.json'
import { getLogs } from '@/data/logs'
import { SITE } from '@/data/site'
import { getAllBlogPosts, getAllResearchPapers } from '@/lib/markdown'

export const dynamic = 'force-static'

export default function sitemap() {
  const now = new Date()

  const staticRoutes = [
    '/',
    '/about/',
    ...(getLogs().length ? ['/logs/'] : []),
    ...(projects.length ? ['/projects/'] : []),
    ...(getAllResearchPapers().length ? ['/research/', '/research/papers/'] : []),
    '/blog/',
  ]

  const paperRoutes = getAllResearchPapers().map(
    (p) => `/research/papers/${p.slug}/`
  )
  const blogRoutes = getAllBlogPosts().map(
    (b) => `/blog/${b.lang}/${b.slug}/`
  )

  const uniqueRoutes = Array.from(
    new Set([...staticRoutes, ...paperRoutes, ...blogRoutes])
  )

  return uniqueRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
  }))
}
