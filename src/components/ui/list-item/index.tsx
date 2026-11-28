import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import ReadDogEar from './read-dog-ear'

type ListItemProps = {
  /** リンク先 */
  href: string
  /** 見出しに表示するタイトル */
  title: string
  /** タイトルの下に表示する日付や説明 */
  meta: ReactNode
  /** metaの下に1行で表示する概要 */
  description?: string
  /** 見出しのレベル。ページ見出し(h1)の直下に並べる場合はh2にする */
  headingLevel?: 'h2' | 'h3'
  /** サムネイル画像。無い場合はタイトルの頭文字を表示する */
  thumbnail?: string | null
  /** サムネイル枠を表示するかどうか */
  showThumbnail?: boolean
  /** containは絵文字などを小さく中央に、coverは枠いっぱいに表示する */
  thumbnailFit?: 'contain' | 'cover'
  /** 外部サイトへのリンクかどうか */
  isExternal?: boolean
  /** 既読かどうか */
  isRead?: boolean
  onClick?: () => void
}

const ListItem = ({
  href,
  title,
  meta,
  description,
  headingLevel: Heading = 'h3',
  thumbnail,
  showThumbnail = true,
  thumbnailFit = 'contain',
  isExternal = false,
  isRead = false,
  onClick
}: ListItemProps) => {
  const fallbackLetter = title.trim().charAt(0) || '?'

  const externalProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <article>
      <Link
        href={href}
        {...externalProps}
        className="group/list-item relative block py-4 focus-visible:z-30 focus-visible:outline-none"
        onClick={onClick}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 z-10 rounded-sm border-[1.5px] border-transparent group-focus-visible/list-item:border-gray-400"
        />
        <span
          aria-hidden="true"
          className={`absolute top-0 left-0 h-px bg-gray-300 dark:bg-gray-600 ${isRead ? 'right-4.5' : 'right-0'}`}
        />
        {isRead && <ReadDogEar />}
        <div className="flex items-center gap-4 px-2">
          {showThumbnail && (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700">
              {thumbnail ? (
                thumbnailFit === 'cover' ? (
                  <Image
                    src={thumbnail}
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image src={thumbnail} alt="" width={40} height={40} unoptimized />
                )
              ) : (
                <span className="text-lg font-semibold text-gray-600 uppercase dark:text-gray-200">
                  {fallbackLetter}
                </span>
              )}
            </div>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Heading className="text-lg leading-7 font-bold text-gray-900 transition-colors group-hover/list-item:text-gray-600 dark:text-gray-100 dark:group-hover/list-item:text-gray-300">
              {title}
            </Heading>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
              {meta}
            </div>
            {description && (
              <p className="line-clamp-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
            {isRead && <span className="sr-only">Read</span>}
          </div>
        </div>
      </Link>
    </article>
  )
}

export default ListItem
