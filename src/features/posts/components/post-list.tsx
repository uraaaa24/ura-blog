'use client'

import { useReadPostKeys } from '../stores/read-posts'
import type { PostSummary } from '../types'
import { createPostReadKey } from '../utils/post-read-key'
import PostItem from './post-item'
import List from '@/components/ui/list'

type PostListProps = {
  posts: PostSummary[]
  /** 各記事の見出しレベル。ページ見出し(h1)の直下ならh2 */
  headingLevel?: 'h2' | 'h3'
}

const PostList = ({ posts, headingLevel }: PostListProps) => {
  const readPostKeys = useReadPostKeys()

  return (
    <List>
      {posts.map((post) => {
        const postKey = createPostReadKey(post)

        return (
          <li key={postKey}>
            <PostItem
              post={post}
              postKey={postKey}
              isRead={readPostKeys.has(postKey)}
              headingLevel={headingLevel}
            />
          </li>
        )
      })}
    </List>
  )
}

export default PostList
