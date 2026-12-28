import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/markdown'

export const metadata = {
  title: 'Math',
  robots: { index: false },
  alternates: { canonical: '/math/' },
}

export default function MathPage() {
  const posts = getAllBlogPosts().filter(post => post.tags.some(tag => tag.toLowerCase() === 'math'))
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <section className="panel">
        <div className="panel-header flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">#Math</h1>
          <Link href="/blog/?tag=Math" className="text-sm underline underline-offset-4">Browse tags →</Link>
        </div>
        <div className="divide-y divide-edge">
          {posts.map(post => (
            <Link key={post.lang + post.slug} href={`/blog/${post.lang}/${post.slug}/`} lang={post.lang}
              className="panel-body block hover:bg-zinc-50">
              <span className="font-mono text-xs text-muted">{post.date} · {post.lang.toUpperCase()}</span>
              <h2 className="mt-2 text-lg font-semibold">{post.title}</h2>
              <p className="mt-1 text-sm text-muted">{post.summary}</p>
            </Link>
          ))}
          {!posts.length && <p className="panel-body">No posts tagged Math yet.</p>}
        </div>
      </section>
    </main>
  )
}
