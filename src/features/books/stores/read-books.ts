'use client'

import { createReadItemsStore } from '@/lib/read-items'

const { markAsRead, useReadKeys } = createReadItemsStore('gana-blog:read-books')

export const markBookAsRead = markAsRead
export const useReadBookKeys = useReadKeys
