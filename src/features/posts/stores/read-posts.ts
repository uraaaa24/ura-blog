'use client'

import { createReadItemsStore } from '@/lib/read-items'

const { markAsRead, useReadKeys } = createReadItemsStore('gana-blog:read-posts')

export const markPostAsRead = markAsRead
export const useReadPostKeys = useReadKeys
