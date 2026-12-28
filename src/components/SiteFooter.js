import Link from 'next/link'
import { NAV_ITEMS, SITE } from '@/data/site'

export default function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 pb-12 pt-4">
      <div className="panel">
        <div className="panel-body flex flex-col items-center justify-between gap-2 text-xs font-mono text-muted sm:flex-row">
          <p>&copy; 2026 {SITE.name}. All rights reserved.</p>
          <nav aria-label="Footer" className="flex items-center gap-4">
            {NAV_ITEMS.map(({ key, href, label }) => (
              <Link key={key} href={href} className="hover:text-fg transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
