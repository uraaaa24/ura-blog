import { BASE_URL } from './envs'
import { SITE } from '@/constants/site'
import { SOCIAL_LINKS } from '@/constants/sns'

type LLMPost = {
  href: string
  title: string
  excerpt?: string
}

/**
 * llms.txt形式のコンテンツを生成
 * LLMがウェブサイトのコンテンツを理解しやすくするための標準フォーマット
 */
export function generateLLMSTxt(posts: LLMPost[]): string {
  const currentDate = new Date().toISOString().split('T')[0]

  // 最新の記事（最大10件）
  const recentPosts = posts
    .slice(0, 10)
    .map((post) => {
      const url = new URL(post.href, BASE_URL).toString()
      const description = post.excerpt || post.title
      return `- ${url}: ${description}`
    })
    .join('\n')

  return `# ${SITE.name}

${SITE.description}

> Author: ${SITE.author}
> Language: Japanese
> Last Updated: ${currentDate}

# Main Pages

- ${BASE_URL}: ホームページ - 最新の記事一覧
- ${BASE_URL}/about: Aboutページ - ブログの著者について
- ${BASE_URL}/posts: Posts一覧 - 全記事の一覧

# Recent Blog Posts

${recentPosts}

# Content Categories

- フロントエンド開発
- プログラミング
- Web開発
- JavaScript/TypeScript
- React/Next.js

# Technical Details

- Framework: Next.js 16 (App Router)
- Styling: Tailwind CSS
- Content: Markdown with frontmatter
- Features: Dark mode, RSS feed, Search

# API

- API docs: ${BASE_URL}/docs/api.md
- OpenAPI: ${BASE_URL}/openapi.json
- Article list (JSON): ${BASE_URL}/articles.json
- Markdown: send \`Accept: text/markdown\` to ${BASE_URL}/, ${BASE_URL}/posts, or ${BASE_URL}/posts/{slug}

# Feeds

- RSS: ${BASE_URL}/feed.xml
- Atom: ${BASE_URL}/atom.xml

# Sitemap

- Sitemap: ${BASE_URL}/sitemap.xml

# Contact & Social

- GitHub: ${SOCIAL_LINKS.github.href}
- X (Twitter): ${SOCIAL_LINKS.x.href}
- Zenn: ${SOCIAL_LINKS.zenn.href}
`
}
