import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { markdownRewritePath, prefersMarkdown } from '@/lib/agent-discovery'

export function proxy(request: NextRequest) {
  const rewritePath = prefersMarkdown(request.headers.get('accept') ?? '')
    ? markdownRewritePath(request.nextUrl.pathname)
    : undefined
  if (rewritePath) {
    const destination = request.nextUrl.clone()
    destination.pathname = rewritePath
    destination.search = ''
    const response = NextResponse.rewrite(destination)
    response.headers.set('Vary', 'Accept')
    return response
  }
  const response = NextResponse.next()
  response.headers.set('Vary', 'Accept')
  return response
}

// Every page path; skips Next internals, route handlers with their own formats, and files with an extension.
export const config = {
  matcher: [
    '/((?!_next/|api/|api$|agent-markdown|contents/|\\.well-known/|.*opengraph-image|.*\\.).*)'
  ]
}
