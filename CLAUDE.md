# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
pnpm dev          # Dev server (Next.js + Turbopack)
pnpm build        # Production build
pnpm start        # Start production server

pnpm lint         # Oxlint
pnpm lint:fix     # Oxlint with auto-fix
pnpm format       # oxfmt
pnpm watch        # tsc in watch mode

pnpm test         # Vitest
pnpm test:ui      # Vitest UI

pnpm add:book     # Interactively add a book to data/books.json
```

Pre-commit hooks (lefthook) run oxlint and oxfmt on staged files, and commitlint
(conventional commits; the subject must not start with an uppercase letter).

## Architecture Overview

A Japanese personal blog ("ura's notes") built with Next.js 16 App Router, using a
feature-based structure inspired by [Bulletproof React](https://github.com/alan2207/bulletproof-react).

```
src/
├── app/
│   ├── (pages)/      # HTML pages (composition only)
│   └── (api)/        # Route handlers: feeds, llms.txt, agent markdown, /contents/* images
├── features/         # Self-contained feature modules
│   ├── posts/        # Local Markdown posts + Zenn RSS
│   ├── books/        # Reading list (data/books.json)
│   ├── dev/          # Dev projects list
│   ├── crossing-game/# three.js / React Three Fiber game
│   └── about/
├── components/       # Shared UI (ui/) and layout (layouts/) components
├── constants/        # Shared constants (nav links, SNS)
├── hooks/            # Shared React hooks
├── lib/              # Shared utilities (date, frontmatter, toc, feed, read-items, ...)
├── providers/        # Theme provider
└── proxy.ts          # Rewrites `Accept: text/markdown` requests to agent-markdown
```

Each feature only has the folders it needs, from: `components/`, `server/` (data loading
for Server Components), `stores/` (client state such as read marks), `types/`, `utils/`,
`constants/`, `hooks/`.

### Dependency Rules

Enforced by Oxlint `no-restricted-imports` in `oxlint.config.ts`:

- `app → features → shared` (components, constants, hooks, lib, providers)
- Features must not import from other features or from `app`
- Shared layers must not import from features or `app`

```typescript
// app/(pages)/posts/page.tsx
import PostsPageContent from '@/features/posts/components/posts-page-content'
import { getPosts } from '@/features/posts/server/posts'

const PostsPage = async () => <PostsPageContent posts={await getPosts()} />
```

### Content

- **Local posts**: `contents/<slug>/index.md` with frontmatter (`title`, `date`, `published`,
  `tags`, `excerpt`, `thumbnail`, `updated`). `published: false` is a draft, shown only in
  development. Frontmatter is parsed by the in-house `lib/frontmatter.ts`.
- **Post images**: relative image links are rewritten to `/contents/<slug>/...` and served by
  `app/(api)/contents/[...path]/route.ts`; image dimensions are read at build time.
- **Zenn posts**: fetched from the Zenn RSS feed and merged with local posts.
- **Books**: `data/books.json`.
- Markdown is rendered with react-markdown + remark-gfm + rehype-slug; each element has its
  own component under `features/posts/components/markdown/`.

## Guidelines

- Load data in `features/*/server/` with React `cache()`; no client data-fetching library.
- Keep business logic in features, not in app routes.
- Use `'use client'` only where interactivity is needed.
- Colocate types with their feature.
- Tests: Vitest + jsdom + Testing Library, setup in `vitest.setup.ts`.
