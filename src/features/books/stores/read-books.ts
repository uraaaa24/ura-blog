'use client'

import { createReadItemsStore } from '@/lib/read-items'

export const { markAsRead: markBookAsRead, useReadKeys: useReadBookKeys } =
  createReadItemsStore('ura-notes:read-books')
