import type { MetadataRoute } from 'next'

import { STATIC_PAGES } from '@/constants/static-pages'
import { getLocalPosts } from '@/features/posts/server/posts'
import { BASE_URL } from '@/lib/envs'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const defaultPages: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: page === '/' ? BASE_URL : `${BASE_URL}${page}`
  }))

  const localPosts = await getLocalPosts()
  const postPages: MetadataRoute.Sitemap = localPosts
    .filter((post) => !post.isDraft)
    .map((post) => ({
      url: new URL(post.href, BASE_URL).toString(),
      ...(post.updatedAt ? { lastModified: new Date(post.updatedAt) } : {})
    }))

  return [...defaultPages, ...postPages]
}
