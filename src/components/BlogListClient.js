'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { tagKey, uniqueTags } from '@/lib/tags'

const languages = [['', '전체'], ['ko', '한국어'], ['en', 'English']]

function Archive({ posts, params = new URLSearchParams() }) {
  const query = params.get('q') || ''
  const lang = params.get('lang') || ''
  const selected = uniqueTags(params.getAll('tag'))
  const keys = selected.map(tagKey)
  const tags = uniqueTags([...posts.flatMap(post => post.tags), ...selected])
  const term = tagKey(query)
  const results = posts.filter(post => {
    if (lang && lang !== post.lang) return false
    if (term && !tagKey([post.title, post.summary, ...post.tags].join(' ')).includes(term)) return false
    const postKeys = post.tags.map(tagKey)
    return keys.every(key => postKeys.includes(key))
  })

  function update(changes, replace = false) {
    const next = new URLSearchParams(params.toString())
    for (const [name, value] of Object.entries(changes)) {
      next.delete(name)
      for (const part of [value].flat()) if (part) next.append(name, part)
    }
    const url = next.size ? '/blog/?' + next : '/blog/'
    if (replace) window.history.replaceState(null, '', url)
    else window.history.pushState(null, '', url)
  }

  function toggle(tag) {
    const key = tagKey(tag)
    update({ tag: keys.includes(key) ? selected.filter(t => tagKey(t) !== key) : [...selected, tag] })
  }

  return (
    <section className="panel" lang="ko">
      <div className="panel-body grid gap-4 border-b border-edge">
        <div className="flex flex-wrap items-center gap-3">
          <input type="search" aria-label="글 검색" placeholder="제목, 요약, 태그 검색"
            className="min-w-0 flex-1 basis-60 rounded-xl border border-zinc-200 px-4 py-3 text-sm"
            value={query} onChange={event => update({ q: event.target.value }, true)} />
          <div role="group" aria-label="언어" className="flex rounded-lg bg-zinc-100 p-1 text-sm">
            {languages.map(([code, label]) => (
              <button key={code} type="button" aria-pressed={lang === code} onClick={() => update({ lang: code })}
                className="cursor-pointer rounded-md px-3 py-2 text-zinc-600 aria-pressed:bg-white aria-pressed:text-black aria-pressed:shadow-sm">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="태그" className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <button key={tag} type="button" aria-pressed={keys.includes(tagKey(tag))} onClick={() => toggle(tag)}
              className="cursor-pointer break-all rounded-full border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 hover:border-zinc-500 aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">
              #{tag}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <span role="status">{keys.length > 1 && '선택한 태그를 모두 포함하는 '}글 {results.length}개</span>
          {(query || lang || keys.length > 0) && (
            <button type="button" className="cursor-pointer underline underline-offset-4"
              onClick={() => update({ q: '', lang: '', tag: [] })}>필터 초기화</button>
          )}
        </div>
      </div>
      <div className="divide-y divide-edge">
        {results.map(post => (
          <article key={post.lang + post.slug} lang={post.lang} className="panel-body">
            <Link href={`/blog/${post.lang}/${post.slug}/`} className="group block">
              <span className="font-mono text-xs text-muted">{post.status === 'draft' && <strong className="text-amber-800">DRAFT · </strong>}{post.date} · {post.lang.toUpperCase()}</span>
              <h2 className="mt-2 text-lg font-semibold group-hover:underline underline-offset-4">{post.title}</h2>
              {post.summary && <p className="mt-2 text-sm leading-relaxed text-muted">{post.summary}</p>}
            </Link>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-600">
              {post.tags.map(tag => (
                <button key={tag} type="button" aria-pressed={keys.includes(tagKey(tag))} onClick={() => toggle(tag)}
                  className="cursor-pointer break-all hover:underline aria-pressed:font-semibold aria-pressed:text-black">#{tag}</button>
              ))}
            </div>
          </article>
        ))}
        {!results.length && <p className="panel-body text-muted">조건에 맞는 글이 없습니다. 태그를 하나 빼거나 검색어를 바꿔 보세요.</p>}
      </div>
    </section>
  )
}

function FilteredArchive({ posts }) {
  const params = useSearchParams()
  return <Archive posts={posts} params={params} />
}

export default function BlogListClient({ posts }) {
  return (
    <Suspense fallback={<Archive posts={posts} />}>
      <FilteredArchive posts={posts} />
    </Suspense>
  )
}
