import type { ReactNode } from 'react'

/** ListItemを並べるリスト。各項目の上線と合わせて、末尾に下線を引く。 */
const List = ({ children }: { children: ReactNode }) => (
  <ul className="isolate border-b border-gray-300 dark:border-gray-600">{children}</ul>
)

export default List
