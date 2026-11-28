import fs from 'node:fs'
import path from 'node:path'

import { resolveInside } from '@/lib/safe-path'

const isExternalOrPublicPath = (src: string) =>
  src.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(src)

/**
 * 記事ディレクトリ内の画像への相対リンクを、配信用のパスに書き換える
 * ![alt](./image.png) → ![alt](/contents/slug/image.png)
 */
export const processContentImages = (slug: string, content: string, sourceDir: string): string =>
  content.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt: string, src: string) => {
    if (isExternalOrPublicPath(src)) return match

    const [, pathname = src, suffix = ''] = src.match(/^([^?#]*)([?#].*)?$/) ?? []
    const absolutePath = resolveInside(sourceDir, pathname)
    if (!absolutePath || !fs.existsSync(absolutePath)) return match

    const relativePath = path.relative(sourceDir, absolutePath).split(path.sep).join('/')
    return `![${alt}](/contents/${slug}/${relativePath}${suffix})`
  })

/**
 * タイトルの正規化
 */
export const normalizeTitle = (title: unknown, slug: string): string => {
  const safe = String(title ?? '').trim()
  return safe.length > 0 ? safe : slug
}
