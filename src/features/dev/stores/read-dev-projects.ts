'use client'

import { createReadItemsStore } from '@/lib/read-items'

const { markAsRead, useReadKeys } = createReadItemsStore('gana-blog:read-dev-projects')

export const markDevProjectAsRead = markAsRead
export const useReadDevProjectKeys = useReadKeys
