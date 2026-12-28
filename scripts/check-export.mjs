import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const read = file => readFileSync(join('out', file), 'utf8')
const urls = new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]))
const problems = []
const pages = readdirSync('out', { recursive: true }).filter(file =>
  /(^|\/)index\.html$/.test(file) && !/^(404|_not-found)\//.test(file)
)
for (const file of pages) {
  const html = read(file)
  const route = '/' + file.slice(0, -'index.html'.length)
  const expected = 'https://040019080e081506.github.io' + route
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (canonical !== expected) problems.push(route + ' canonical ' + canonical)
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html)
  if (urls.delete(expected) === noindex) problems.push(route + ' sitemap mismatch')
  for (const [, href] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = decodeURIComponent(href.split(/[?#]/)[0])
    if (!existsSync(join('out', path, path.endsWith('/') ? 'index.html' : ''))) {
      problems.push(route + ' missing ' + path)
    }
  }
  if (html.includes('katex-error')) problems.push(route + ' invalid math')
}
for (const url of urls) problems.push('Missing page ' + url)
if (problems.length) throw Error(problems.join('\n'))
console.log('Checked', pages.length, 'pages, canonical URLs, sitemap, internal links and math.')
