import { BASE_URL } from './envs'
import { getPostDescription, SITE } from '@/constants/site'
import { SOCIAL_LINKS } from '@/constants/sns'

const ICON_URL = `${BASE_URL}${SITE.icon}`
const SAME_AS = [SOCIAL_LINKS.github.href, SOCIAL_LINKS.zenn.href, SOCIAL_LINKS.x.href]

const author = {
  '@type': 'Person',
  name: SITE.author,
  url: BASE_URL,
  image: ICON_URL,
  sameAs: SAME_AS
}

const publisher = {
  '@type': 'Organization',
  name: SITE.name,
  logo: { '@type': 'ImageObject', url: ICON_URL }
}

type ArticleStructuredData = {
  href: string
  title: string
  publishedAt: string
  updatedAt?: string
  excerpt?: string
  thumbnail: string | null
  tags?: string[]
}

/**
 * 記事用の構造化データ (Article) を生成
 */
export function generateArticleStructuredData(post: ArticleStructuredData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: getPostDescription(post),
    image: post.thumbnail || ICON_URL,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author,
    publisher,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': new URL(post.href, BASE_URL).toString()
    },
    keywords: post.tags?.join(', '),
    inLanguage: SITE.language,
    articleSection: post.tags?.[0] || 'プログラミング'
  }
}

/**
 * ブログサイト用の構造化データ (WebSite) を生成
 */
export function generateWebSiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    description: SITE.description,
    url: BASE_URL,
    author: {
      ...author,
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'フロントエンド開発',
        'Web開発',
        'JavaScript',
        'TailwindCSS'
      ]
    },
    publisher,
    image: `${BASE_URL}/opengraph-image`,
    sameAs: SAME_AS,
    inLanguage: SITE.language,
    keywords: 'React, Next.js, TypeScript, フロントエンド開発, Web開発, プログラミング'
  }
}

/**
 * パンくずリストの構造化データ (BreadcrumbList) を生成
 */
export function generateBreadcrumbStructuredData(items: { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? `${BASE_URL}${item.href}` : undefined
    }))
  }
}
