import { BASE_URL } from './envs'
import { SITE } from '@/constants/site'

/** エージェント向けに、次に読むべき場所を示すリンク */
const recoveryLinks = [
  `- Home: ${BASE_URL}/`,
  `- All posts: ${BASE_URL}/posts`,
  `- Site overview for agents: ${BASE_URL}/llms.txt`,
  `- Sitemap: ${BASE_URL}/sitemap.xml`
].join('\n')

/** Accept: text/markdown のリクエストに返す404 */
export function markdownNotFound(pathname: string): Response {
  const body = `# 404 Not Found

The page \`${pathname}\` does not exist on ${SITE.name}. It may have been moved, unpublished, or never existed.

${recoveryLinks}
`
  return new Response(body, {
    status: 404,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'private, no-store'
    }
  })
}

type Problem = {
  status: number
  title: string
  code: string
  detail: string
  instance: string
}

/** RFC 9457 Problem Details 形式のJSONエラー */
export function problemResponse({ status, title, code, detail, instance }: Problem): Response {
  return Response.json(
    {
      type: `${BASE_URL}/docs/api.md#errors`,
      title,
      status,
      detail,
      instance,
      code,
      hint: `See ${BASE_URL}/openapi.json for the available read-only endpoints.`
    },
    {
      status,
      headers: { 'Content-Type': 'application/problem+json', 'Cache-Control': 'no-store' }
    }
  )
}
