import { markPostAsRead } from '../stores/read-posts'
import type { PostSummary } from '../types'
import DraftBadge from './draft-badge'
import ListItem from '@/components/ui/list-item'

type PostItemProps = {
  /** 記事の情報 */
  post: PostSummary
  /** 記事の一意なキー */
  postKey: string
  /** 記事が既読かどうか */
  isRead: boolean
  /** 見出しのレベル */
  headingLevel?: 'h2' | 'h3'
}

const PostItem = ({ post, postKey, isRead, headingLevel }: PostItemProps) => {
  const parsedDate = new Date(post.publishedAt)
  const dateTime = Number.isNaN(parsedDate.getTime()) ? undefined : parsedDate.toISOString()

  return (
    <ListItem
      href={post.href}
      title={post.title}
      description={post.excerpt || undefined}
      headingLevel={headingLevel}
      thumbnail={post.thumbnail}
      isExternal={post.source === 'zenn'}
      isRead={isRead}
      onClick={() => markPostAsRead(postKey)}
      meta={
        <>
          <time dateTime={dateTime}>{post.formattedDate}</time>
          {post.source === 'local' && post.isDraft && <DraftBadge />}
        </>
      }
    />
  )
}

export default PostItem
