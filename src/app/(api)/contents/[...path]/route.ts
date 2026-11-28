import fs from 'node:fs/promises'
import path from 'node:path'

import { postsDirectory } from '@/features/posts/server/local-post-files'
import { resolveInside } from '@/lib/safe-path'

const contentTypes: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
}

const resolveContentPath = (segments: string[]) => {
  const filePath = resolveInside(postsDirectory, ...segments)
  return filePath && path.extname(filePath).toLowerCase() !== '.md' ? filePath : undefined
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await params
  const filePath = resolveContentPath(segments)

  if (!filePath) {
    return new Response('Not Found', { status: 404 })
  }

  try {
    const file = await fs.readFile(filePath)
    const contentType =
      contentTypes[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream'

    return new Response(new Uint8Array(file), {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    })
  } catch {
    return new Response('Not Found', { status: 404 })
  }
}
