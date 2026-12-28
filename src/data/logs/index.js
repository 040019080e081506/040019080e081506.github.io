import { getAllBlogPosts } from '@/lib/markdown'

export function getLogs() {
  return getAllBlogPosts()
    .filter(post => post.tags.includes('Log'))
    .map(post => ({
      id: post.lang + '/' + post.slug,
      date: post.date,
      title: post.title,
      tag: post.tags.find(tag => tag !== 'Log') || 'Log',
      summary: post.summary,
      href: `/blog/${post.lang}/${post.slug}/`,
    }))
}
