import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const [action, lang, slug, ...words] = process.argv.slice(2)

function fail(message) {
  console.error(message)
  process.exit(1)
}

if (!['ko', 'en'].includes(lang) || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === 'readme') {
  fail('Usage: npm run post:new -- ko|en my-post [title]  /  npm run post:ready -- ko|en my-post')
}

const dir = fileURLToPath(new URL('../content/blog/' + lang + '/', import.meta.url))
const draft = join(dir, slug + '.draft.md')
const article = join(dir, slug + '.md')

if (existsSync(article)) fail('Already exists: ' + article)
if (action === 'new') {
  if (existsSync(draft)) fail('Draft already exists: ' + draft)
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date())
  const title = words.join(' ').trim() || slug
  const header = ['---', 'title: ' + JSON.stringify(title), 'date: "' + date + '"', 'lang: ' + lang,
    'summary: ""', 'tags: []', 'status: draft', '---', '', '']
  mkdirSync(dir, { recursive: true })
  writeFileSync(draft, header.join('\n'), { flag: 'wx' })
  console.log(draft)
} else if (action === 'ready') {
  if (!existsSync(draft)) fail('Missing draft: ' + draft)
  const { default: matter } = await import('gray-matter')
  const raw = readFileSync(draft, 'utf8')
  const { data, content } = matter(raw)
  if (data.status !== 'draft' || data.lang !== lang || !String(data.title || '').trim() || !content.trim()) {
    fail('Check draft status, language, title and body before marking ready.')
  }
  const ready = raw.replace(/^(status:[ \t]*)draft([ \t]*\r?)$/m, '$1published$2')
  if (matter(ready).data.status !== 'published') fail('Use a separate status: draft line in the header.')
  writeFileSync(article, ready, { flag: 'wx' })
  unlinkSync(draft)
  console.log(article)
} else {
  fail('Expected new or ready.')
}
