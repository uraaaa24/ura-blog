import path from 'node:path'

/** baseDir配下に収まる場合だけ、解決した絶対パスを返す（`..` による抜け出しを防ぐ）。 */
export const resolveInside = (baseDir: string, ...segments: string[]): string | undefined => {
  const filePath = path.resolve(baseDir, ...segments)
  const relative = path.relative(baseDir, filePath)
  return relative.startsWith('..') || path.isAbsolute(relative) ? undefined : filePath
}
