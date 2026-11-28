import { describe, expect, it } from 'vitest'

import { DELETE, GET, POST } from './route'

describe('/api catch-all', () => {
  it.each([
    ['GET', GET],
    ['POST', POST],
    ['DELETE', DELETE]
  ])('%s returns an RFC 9457 problem document', async (method, handler) => {
    const response = await handler(new Request('https://urarara.me/api/v1/posts', { method }))
    expect(response.status).toBe(404)
    expect(response.headers.get('content-type')).toBe('application/problem+json')
    const body = await response.json()
    expect(body).toMatchObject({
      title: 'Not Found',
      status: 404,
      code: 'endpoint_not_found',
      instance: '/api/v1/posts',
      detail: 'No API endpoint exists at /api/v1/posts.'
    })
    expect(body.type).toMatch(/\/docs\/api\.md#errors$/)
    expect(body.hint).toContain('/openapi.json')
  })
})
