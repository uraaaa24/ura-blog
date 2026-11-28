import type { Metadata } from 'next'

import { SITE } from '@/constants/site'
import BooksPageContent from '@/features/books/components/books-page-content'
import { getBooks } from '@/features/books/server/books'

export const metadata: Metadata = {
  title: 'Books',
  description: 'Uraが読んだ本の記録。技術書やビジネス書など、読み終えた本を公開しています。',
  alternates: { canonical: '/books' },
  openGraph: {
    title: `Books | ${SITE.name}`,
    description: 'Uraが読んだ本の記録。技術書やビジネス書など、読み終えた本を公開しています。',
    url: '/books',
    images: ['/opengraph-image'],
    type: 'website'
  }
}

const BooksPage = async () => {
  const books = await getBooks()

  return <BooksPageContent books={books} />
}

export default BooksPage
