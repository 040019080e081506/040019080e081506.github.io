import Link from 'next/link'
import { tagHref } from '@/lib/tags'

export default function TagLinks({ tags }) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-600">
      {tags.map(tag => (
        <Link key={tag} href={tagHref(tag)} className="break-all hover:text-black hover:underline underline-offset-4">
          #{tag}
        </Link>
      ))}
    </div>
  )
}
