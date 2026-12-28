import PageHero from '@/components/PageHero'
import BlogListClient from '@/components/BlogListClient'
import { getAllBlogPosts } from '@/lib/markdown'

export const metadata = {
  title: 'Blog',
  description: 'Korean and English writing, organized by tag.',
  alternates: { canonical: '/blog/' },
}

export default function BlogIndexPage() {
  const posts = getAllBlogPosts({ drafts: true }).map(({ title, summary, tags, slug, lang, date, status }) =>
    ({ title, summary, tags, slug, lang, date, status })
  )

  return (
    <main className="overflow-x-hidden px-4 pt-8 sm:pt-10 pb-6">
      <div className="mx-auto max-w-4xl">
        <PageHero
          eyebrow="Korean & English Writing"
          title="Blog"
          description="태그로 관심 분야의 글을 찾아보세요."
        />

        <BlogListClient posts={posts} />
      </div>
    </main>
  )
}
