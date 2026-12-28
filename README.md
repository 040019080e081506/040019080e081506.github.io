# Dongwoo Lee — Portfolio and blog

The main navigation links to Home, Blog, Projects and About. Each published article can belong to several subjects. The blog builds its filters from the tags in Markdown files.

## Writing

Create `content/blog/ko/<slug>.md` or `content/blog/en/<slug>.md`. Example front matter for an unpublished post

```yaml
---
title: "글 제목"
date: "2026-12-28"
lang: ko
summary: "글 요약"
tags: [Math, Lean, Proof]
status: draft
---
```

Set `status` to `published` to include a post. For a translated pair set each file's `translationSlug` to the other filename without its extension. KaTeX renders inline and display math.

- `/blog/?tag=Math&tag=Lean` selects posts with both tags. Search and language filters can be combined with tags.
- `/math/` lists posts tagged `Math`. The former course tree has been retired.
- `/logs/` lists posts tagged `Log`. Research papers and projects still have their own routes.
- Project listings live in `src/data/projects.json`.

## Local Development (`fnm` + Node 22 LTS)

This repository includes `.nvmrc` pinned to Node `22`. Avoid global npm installs.

```bash
fnm use
npm ci
npm run dev
```

Static production build & lint check:

```bash
npm run lint
npm run build
```

The postbuild check verifies canonical URLs, sitemap membership, internal links and KaTeX errors.

The static bundle is generated under `out/` with `trailingSlash: true` and `public/.nojekyll`.
