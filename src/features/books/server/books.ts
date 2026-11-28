import fs from 'node:fs'
import path from 'node:path'
import { cache } from 'react'

import type { Book } from '../types'
import { formatDate, toValidDate } from '@/lib/date-utils'

type BookRecord = Omit<Book, 'formattedDate'>

const booksDataPath = path.join(process.cwd(), 'data', 'books.json')

/** 読了日の新しい順に読んだ本を返す。 */
export const getBooks = cache(async (): Promise<Book[]> => {
  const records = JSON.parse(fs.readFileSync(booksDataPath, 'utf8')) as BookRecord[]

  const books = records.map((record) => {
    const parsedDate = toValidDate(record.completedDate)

    return {
      ...record,
      completedDate: parsedDate ? parsedDate.toISOString() : record.completedDate,
      formattedDate: parsedDate
        ? formatDate(parsedDate, { year: 'numeric', month: 'short', day: 'numeric' })
        : record.completedDate
    }
  })

  return books.sort(
    (a, b) => new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime()
  )
})
