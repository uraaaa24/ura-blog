'use client'

import { useReadPostKeys } from '../stores/read-posts'
import type { PostSummary } from '../types'
import { createPostReadKey } from '../utils/post-read-key'
import PostItem from './post-item'
import List from '@/components/ui/list'

type PostListProps = {
  posts: PostSummary[]
}

const PostList = ({ posts }: PostListProps) => {
  const readPostKeys = useReadPostKeys()

  return (
    <List>
      {posts.map((post) => {
        const postKey = createPostReadKey(post)

        return (
          <li key={postKey}>
            <PostItem post={post} postKey={postKey} isRead={readPostKeys.has(postKey)} />
          </li>
        )
      })}
    </List>
  )
}

export default PostList
