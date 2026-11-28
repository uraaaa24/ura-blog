import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'

import { proxy } from './proxy'

const run = (pathname: string, accept: string) =>
  proxy(new NextRequest(`https://urarara.me${pathname}`, { headers: { accept } }))

describe('proxy', () => {
  it('rewrites unknown paths to the Markdown 404 route for Markdown clients', () => {
    const response = run('/no-such-page', 'text/markdown')
    expect(response.headers.get('x-middleware-rewrite')).toBe(
      'https://urarara.me/agent-markdown/no-such-page'
    )
    expect(response.headers.get('vary')).toBe('Accept')
  })

  it('keeps HTML-only pages as HTML for Markdown clients', () => {
    expect(run('/about', 'text/markdown').headers.get('x-middleware-rewrite')).toBeNull()
  })

  it('does not rewrite browser requests', () => {
    expect(run('/no-such-page', 'text/html,*/*').headers.get('x-middleware-rewrite')).toBeNull()
  })
})
