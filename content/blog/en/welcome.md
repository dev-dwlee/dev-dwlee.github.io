---
title: "Launching the Unified Research, Math & Bilingual Blog"
date: "2026-12-16"
lang: "en"
summary: "Consolidating the personal portfolio, MDX/KaTeX math archive, research reviews, and Korean/English technical blog into a single Next.js 16 static site."
tags:
  - "Architecture"
  - "Math"
  - "Workflow"
translationSlug: "welcome"
status: "published"
---

Previously separated archives—the portfolio (`/`), math study notes (`/math/`), paper reviews (`/research/`), and software index (`/projects/`)—are now unified under one Next.js 16 App Router codebase and static export pipeline.

## Key Design Decisions

1. **Separation of Content and UI**: Blog articles live under `content/blog/ko/` and `content/blog/en/` as plain Markdown with YAML frontmatter, decoupling writing from layout maintenance.
2. **Build-Time KaTeX Rendering**: Equations inside Markdown (`remark-math` + `rehype-katex`) and MDX compile cleanly at build time with zero server overhead.

For instance, the Fisher Information Matrix capturing local statistical curvature in Information Geometry renders natively:

$$
I_{ij}(\theta) = \mathbb{E}_{X \sim p(\cdot;\theta)} \left[ \frac{\partial \log p(X;\theta)}{\partial \theta_i} \frac{\partial \log p(X;\theta)}{\partial \theta_j} \right]
$$

Paired Korean and English essays will grow incrementally from here.
