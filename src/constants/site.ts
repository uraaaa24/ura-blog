/** サイト全体で使う名前や説明。メタデータ、フィード、構造化データなどはここを参照する。 */
export const SITE = {
  name: "ura's notes",
  description:
    'uraがReact、Next.js、TypeScriptを中心に、フロントエンド開発や日々の学びを記録する個人ブログです。',
  author: 'ura',
  /** publicディレクトリからのパス */
  icon: '/ura-icon.png',
  /** OGPのlocale */
  locale: 'ja_JP',
  /** HTML・schema.orgの言語タグ */
  language: 'ja-JP'
} as const

/** excerptが無い記事の説明文。 */
export const getPostDescription = (post: { title: string; excerpt?: string }) =>
  post.excerpt || `${post.title}について書いた記事です。`
