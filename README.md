# Dongwoo Lee — Portfolio and blog

The main navigation links to Home, Blog, Projects and About. Each published article can belong to several subjects. The blog builds its filters from the tags in Markdown files.

## Writing

Run `npm run post:new -- ko my-post "글 제목"` or use `en` for English.
Edit `content/blog/ko/my-post.draft.md` and visit `http://127.0.0.1:3000/blog/` with `npm run dev`.
The development server marks drafts with **DRAFT**. Files ending in `.draft.md` are ignored by Git and excluded from static exports.

Save your edits, then run `npm run post:ready -- ko my-post`. This replaces the draft with `my-post.md` and sets
`status: published`. Run `npm run check` and review the diff before committing. A push to main deploys the site.

For a translated pair set each file's `translationSlug` to the other filename without its extension.
KaTeX renders inline and display math. See [the VS Code guide](VSCODE.ko.md) for the local editor setup.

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
