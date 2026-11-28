'use client'

import { createReadItemsStore } from '@/lib/read-items'

export const { markAsRead: markPostAsRead, useReadKeys: useReadPostKeys } =
  createReadItemsStore('ura-notes:read-posts')
