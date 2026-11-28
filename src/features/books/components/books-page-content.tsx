'use client'

import { useMemo } from 'react'

import { useReadBookKeys } from '../stores/read-books'
import type { Book } from '../types'
import BookItem from './book-item'
import PageHeader from '@/components/layouts/page-header'
import List from '@/components/ui/list'
import SearchInput from '@/components/ui/search-input'
import { useSearch } from '@/hooks/useSearch'

type BooksPageContentProps = {
  books: Book[]
}

type MonthGroup = {
  month: number
  books: Book[]
}

type YearGroup = {
  year: number
  months: MonthGroup[]
}

/** 読了日の降順に並んだ本を、年・月ごとにまとめる。 */
const groupByYearMonth = (books: Book[]): YearGroup[] =>
  books.reduce<YearGroup[]>((groups, book) => {
    const date = new Date(book.completedDate)
    // サーバーとクライアントで結果がずれないようにUTCで扱う
    const year = date.getUTCFullYear()
    const month = date.getUTCMonth()

    const lastYear = groups.at(-1)
    if (lastYear?.year !== year) {
      return [...groups, { year, months: [{ month, books: [book] }] }]
    }

    const lastMonth = lastYear.months.at(-1)
    const months =
      lastMonth?.month === month
        ? [...lastYear.months.slice(0, -1), { month, books: [...lastMonth.books, book] }]
        : [...lastYear.months, { month, books: [book] }]

    return [...groups.slice(0, -1), { year, months }]
  }, [])

const getMonthName = (monthIndex: number) =>
  new Date(Date.UTC(2000, monthIndex)).toLocaleString('en-US', {
    month: 'long',
    timeZone: 'UTC'
  })

const BooksPageContent = ({ books }: BooksPageContentProps) => {
  const {
    searchQuery,
    setSearchQuery,
    filteredItems: filteredBooks
  } = useSearch({
    items: books,
    searchKey: 'title'
  })

  const readBookKeys = useReadBookKeys()
  const groupedBooks = useMemo(() => groupByYearMonth(filteredBooks), [filteredBooks])

  return (
    <>
      <PageHeader
        title="Books"
        action={
          <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder="Search books" />
        }
      />
      {filteredBooks.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
          No books found.
        </p>
      ) : (
        <div className="space-y-12">
          {groupedBooks.map(({ year, months }) => (
            <section key={year}>
              <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">{year}</h2>
              <div className="space-y-10">
                {months.map(({ month, books: monthBooks }) => (
                  <div key={month}>
                    <h3 className="mb-4 text-base font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                      {getMonthName(month)}
                    </h3>
                    <List>
                      {monthBooks.map((book) => (
                        <li key={book.id}>
                          <BookItem book={book} isRead={readBookKeys.has(book.id)} />
                        </li>
                      ))}
                    </List>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  )
}

export default BooksPageContent
