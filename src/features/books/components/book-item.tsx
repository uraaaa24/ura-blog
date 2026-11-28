import { markBookAsRead } from '../stores/read-books'
import type { Book } from '../types'
import ListItem from '@/components/ui/list-item'

type BookItemProps = {
  /** 本の情報 */
  book: Book
  /** 本のリンクを開いたことがあるかどうか */
  isRead: boolean
}

const BookItem = ({ book, isRead }: BookItemProps) => {
  const parsedDate = new Date(book.completedDate)
  const dateTime = Number.isNaN(parsedDate.getTime()) ? undefined : parsedDate.toISOString()

  return (
    <ListItem
      href={book.url}
      title={book.title}
      showThumbnail={false}
      isExternal
      isRead={isRead}
      onClick={() => markBookAsRead(book.id)}
      meta={<time dateTime={dateTime}>{book.formattedDate}</time>}
    />
  )
}

export default BookItem
