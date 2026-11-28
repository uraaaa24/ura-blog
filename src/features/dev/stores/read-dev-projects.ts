'use client'

import { createReadItemsStore } from '@/lib/read-items'

export const { markAsRead: markDevProjectAsRead, useReadKeys: useReadDevProjectKeys } =
  createReadItemsStore('ura-notes:read-dev-projects')
