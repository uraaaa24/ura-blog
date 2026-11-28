import { BASE_URL } from './envs'
import { getPostDescription, SITE } from '@/constants/site'

/** XMLのテキストや属性値に入れられるようにエスケープする。 */
const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const toDescription = (post: FeedPost) => escapeXml(getPostDescription(post))

type FeedPost = {
  href: string
  title: string
  publishedAt: string
  excerpt?: string
  tags?: string[]
}

/**
 * RSS 2.0フィードを生成
 */
export function generateRSSFeed(posts: FeedPost[]): string {
  const buildDate = new Date().toUTCString()

  const rssItems = posts
    .map((post) => {
      const postUrl = new URL(post.href, BASE_URL).toString()
      const pubDate = new Date(post.publishedAt).toUTCString()

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description>${toDescription(post)}</description>
      <pubDate>${pubDate}</pubDate>
      ${post.tags ? post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('\n      ') : ''}
    </item>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)}</title>
    <link>${BASE_URL}</link>
    <description>${SITE.description}</description>
    <language>ja</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    ${rssItems}
  </channel>
</rss>`
}

/**
 * Atom 1.0フィードを生成
 */
export function generateAtomFeed(posts: FeedPost[]): string {
  const updatedDate = new Date().toISOString()

  const atomEntries = posts
    .map((post) => {
      const postUrl = new URL(post.href, BASE_URL).toString()
      const published = new Date(post.publishedAt).toISOString()

      return `
  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${postUrl}" />
    <id>${postUrl}</id>
    <updated>${published}</updated>
    <published>${published}</published>
    <summary>${toDescription(post)}</summary>
    <author>
      <name>${SITE.author}</name>
    </author>
    ${post.tags ? post.tags.map((tag) => `<category term="${escapeXml(tag)}"/>`).join('\n    ') : ''}
  </entry>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(SITE.name)}</title>
  <link href="${BASE_URL}" />
  <link href="${BASE_URL}/atom.xml" rel="self" type="application/atom+xml"/>
  <id>${BASE_URL}</id>
  <updated>${updatedDate}</updated>
  <subtitle>${SITE.description}</subtitle>
  <author>
    <name>${SITE.author}</name>
    <uri>${BASE_URL}</uri>
  </author>
  ${atomEntries}
</feed>`
}
