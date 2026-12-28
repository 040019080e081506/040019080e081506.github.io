export const tagKey = tag => tag.trim().normalize().toLowerCase()

export function uniqueTags(tags) {
  const names = new Map()
  for (const tag of tags) {
    if (typeof tag !== 'string') continue
    const key = tagKey(tag)
    if (key && !names.has(key)) names.set(key, tag.trim().normalize())
  }
  return [...names.values()]
}

export function tagHref(tag) {
  return '/blog/?' + new URLSearchParams({ tag })
}
