'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function LogsFeed({ logs }) {
  const tags = ['All', ...new Set(logs.map(log => log.tag))]
  const [activeTag, setActiveTag] = useState('All')

  const filteredLogs =
    activeTag === 'All' ? logs : logs.filter((log) => log.tag === activeTag)

  return (
    <section className="panel">
      <div className="panel-header flex flex-wrap items-center justify-between gap-3">
        <h2>Archive Feed</h2>
        <div
          className="flex flex-wrap items-center gap-2 font-mono text-xs"
          aria-label="Filter logs by tag"
        >
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                activeTag === tag
                  ? 'bg-zinc-900 text-white shadow-md ring-2 ring-zinc-900/20'
                  : 'bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tag}
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  activeTag === tag
                    ? 'bg-zinc-800 text-zinc-300'
                    : 'bg-zinc-200 text-zinc-500'
                }`}
              >
                {tag === 'All'
                  ? logs.length
                  : logs.filter((l) => l.tag === tag).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="panel-body mt-2">
        {filteredLogs.length > 0 ? (
          <div className="relative border-l border-zinc-200 ml-4 md:ml-6 pb-4">
            {filteredLogs.map((log, idx) => (
              <div
                key={log.id}
                className={`relative pl-8 md:pl-10 ${
                  idx === filteredLogs.length - 1 ? 'mb-0' : 'mb-10'
                }`}
              >
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-400 ring-4 ring-white" />
                <article className="group relative p-5 rounded-2xl border border-zinc-200/60 bg-white/40 backdrop-blur-md shadow-sm hover:shadow-md hover:border-zinc-300 hover:-translate-y-1 transition-all duration-300 ease-out">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-zinc-500">
                        {log.date}
                      </span>
                      {log.tag && (
                        <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[10px] font-mono text-zinc-600 border border-zinc-200">
                          {log.tag}
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-800 group-hover:text-zinc-950 transition-colors mb-2">
                    <Link href={log.href} className="hover:underline">{log.title}</Link>
                  </h3>
                  <div className="text-sm text-zinc-600 leading-relaxed prose prose-sm max-w-none">
                    {log.summary}
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-sm font-mono text-zinc-400 border border-dashed border-zinc-200 rounded-2xl bg-zinc-50/50">
            No logs found for tag &quot;{activeTag}&quot;.
          </div>
        )}
      </div>
    </section>
  )
}
