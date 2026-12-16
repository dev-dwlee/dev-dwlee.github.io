# Dongwoo Lee — Unified Academic Portfolio & Archive

Live site: [https://dev-dwlee.github.io/](https://dev-dwlee.github.io/)

Unified Next.js 16 App Router static site (`output: 'export'`, GitHub Pages) consolidating the personal portfolio, Math MDX/KaTeX archive, Research paper notes, Software index, and bilingual Korean/English blog.

## Directory Structure

- `src/app/` — App Router pages (`/` Home, `/about/`, `/math/`, `/research/`, `/projects/`, `/blog/`, `/logs/`, `sitemap.js`, `robots.js`)
- `src/components/` — Shared layout, Canvas visualizations, MDX callouts (`Def`, `Thm`, `Proof`, `Comment`, `KdsCurriculum`), and filter UI
- `src/lib/markdown.js` — Build-time `gray-matter` + `remark-math` + `rehype-katex` Markdown compiler
- `src/data/` — Navigation/profile config (`site.js`), KDS curriculum (`kds-curriculum.js`), software index (`projects.json`), activity logs (`logs/`)
- `content/research/papers/` — Research paper review Markdown files
- `content/blog/ko/` & `content/blog/en/` — Korean and English Markdown blog posts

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

The static bundle is generated under `out/` with `trailingSlash: true` and `public/.nojekyll`.

## Adding Content

- **Math MDX Note**: Create `src/app/math/<topic>/page.mdx` (if part of KDS, also add its lecture number to `writtenNotes` in `src/app/math/enjoy/kds/page.mdx`).
- **Research Paper Note**: Add `content/research/papers/<slug>.md` with YAML frontmatter (`title`, `authors`, `year`, `status`, `summary`, `link`).
- **Bilingual Blog Post**: Add `content/blog/ko/<slug>.md` and/or `content/blog/en/<slug>.md` (`title`, `date`, `lang`, `summary`, `tags`, `translationSlug`, `status: published`).
- **Software Entry**: Update `src/data/projects.json`.

## Post-Merge GitHub Pages Transition Checklist

After reviewing and merging branch `refactor/unified-site` into `main` (manual `git push` only):

1. Verify `https://dev-dwlee.github.io/`, `/math/`, `/research/`, `/projects/`, and `/blog/` load cleanly.
2. In the legacy repositories (`dev-dwlee/math`, `dev-dwlee/research`, `dev-dwlee/projects`), disable **Settings -> Pages** so GitHub Pages stops overriding `/math/`, `/research/`, and `/projects/`.
3. Archive those three legacy repositories as read-only for history preservation.
