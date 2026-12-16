# Agent Guidelines — `dev-dwlee.github.io`

Canonical repository for `https://dev-dwlee.github.io/` (unified Next.js 16 App Router static site).

## Core Rules

1. **Static Export Preservation**: Always preserve `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }` in `next.config.mjs`. Keep `export const dynamic = 'force-static'` on `src/app/robots.js` and `src/app/sitemap.js`.
2. **Local Toolchain**: Use `fnm` + Node `22` (`.nvmrc`) and `npm ci`. Do not add Dockerfiles or global package dependencies for static site builds.
3. **Internal Links**: Every internal route uses trailing slashes (`/about/`, `/math/`, `/research/`, `/projects/`, `/blog/`, `/logs/`) and Next.js `<Link>`. Never reference legacy or renamed `.github.io` domains.
4. **Repository Scope**: Only include active public repositories in `src/data/projects.json`; exclude deprecated or archived prototypes.

## Verification Before Commit

```bash
npm run lint
npm run build
git diff --check
```

Do not push to remote automatically; obtain explicit user approval before running `git push`.
