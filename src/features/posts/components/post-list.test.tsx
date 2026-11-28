import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import type { LocalPostSummary } from '../types'
import PostList from './post-list'

const post: LocalPostSummary = {
  source: 'local',
  slug: 'testing',
  href: '/posts/testing',
  isDraft: false,
  title: 'Testing post',
  thumbnail: null,
  publishedAt: '2026-07-18',
  formattedDate: '2026.07.18',
  excerpt: '',
  tags: []
}

describe('PostList', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('shows the read dog-ear after the post is clicked', () => {
    render(<PostList posts={[post]} />)

    expect(screen.queryByText('Read')).not.toBeInTheDocument()

    const link = screen.getByRole('link', { name: /Testing post/ })
    link.addEventListener('click', (event) => event.preventDefault())
    fireEvent.click(link)

    expect(screen.getByRole('link', { name: /Testing post.*Read/ })).toBeInTheDocument()
  })

  it('shows the dog-ear for a previously read post', () => {
    window.localStorage.setItem('ura-notes:read-posts', JSON.stringify(['local:/posts/testing']))

    render(<PostList posts={[post]} />)

    expect(screen.getByRole('link', { name: /Testing post.*Read/ })).toBeInTheDocument()
  })

  it('shows the excerpt under the title when there is one', () => {
    render(<PostList posts={[{ ...post, excerpt: 'A short summary' }]} />)

    expect(screen.getByText('A short summary')).toBeInTheDocument()
  })

  it('renders titles as h3 by default and as h2 when requested', () => {
    const { rerender } = render(<PostList posts={[post]} />)
    expect(screen.getByRole('heading', { level: 3, name: 'Testing post' })).toBeInTheDocument()

    rerender(<PostList posts={[post]} headingLevel="h2" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Testing post' })).toBeInTheDocument()
  })
})
