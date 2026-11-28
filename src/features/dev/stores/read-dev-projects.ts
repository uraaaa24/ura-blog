'use client'

import { createReadItemsStore } from '@/lib/read-items'

export const { markAsRead: markDevProjectAsRead, useReadKeys: useReadDevProjectKeys } =
  createReadItemsStore('gana-blog:read-dev-projects')
