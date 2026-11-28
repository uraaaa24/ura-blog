import { describe, expect, it } from 'vitest'

import { generateAtomFeed, generateRSSFeed } from './feed'

const post = {
  href: '/posts/escape',
  title: 'A & B <C>',
  publishedAt: '2026-01-02T00:00:00.000Z',
  excerpt: 'x ]]> y',
  tags: ['"quoted"']
}

describe.each([
  ['RSS', generateRSSFeed],
  ['Atom', generateAtomFeed]
])('%s feed', (_name, generate) => {
  it('escapes XML special characters in post fields', () => {
    const xml = generate([post])

    expect(xml).toContain('<title>A &amp; B &lt;C&gt;</title>')
    expect(xml).toContain('x ]]&gt; y')
    expect(xml).toContain('&quot;quoted&quot;')
    expect(xml).not.toContain('A & B')
  })
})
