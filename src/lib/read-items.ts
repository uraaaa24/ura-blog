'use client'

import { useMemo, useSyncExternalStore } from 'react'

const parseReadKeys = (storedValue: string): string[] => {
  try {
    const parsedValue: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsedValue)) return []

    return parsedValue.filter((value): value is string => typeof value === 'string')
  } catch {
    return []
  }
}

const getServerSnapshot = () => '[]'

/** 既読にした項目のキーをlocalStorageに保存するストアを作る。 */
export const createReadItemsStore = (storageKey: string) => {
  const updatedEvent = `${storageKey}-updated`

  const getStoredReadKeys = () => {
    if (typeof window === 'undefined') return '[]'

    try {
      return window.localStorage.getItem(storageKey) ?? '[]'
    } catch {
      return '[]'
    }
  }

  const markAsRead = (key: string) => {
    if (typeof window === 'undefined') return

    const readKeys = parseReadKeys(getStoredReadKeys())
    if (readKeys.includes(key)) return

    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...readKeys, key]))
      window.dispatchEvent(new Event(updatedEvent))
    } catch {
      // Opening an item should still work when storage is unavailable or full.
    }
  }

  const subscribe = (onStoreChange: () => void) => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) onStoreChange()
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener(updatedEvent, onStoreChange)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener(updatedEvent, onStoreChange)
    }
  }

  const useReadKeys = () => {
    const storedReadKeys = useSyncExternalStore(subscribe, getStoredReadKeys, getServerSnapshot)

    return useMemo<ReadonlySet<string>>(
      () => new Set(parseReadKeys(storedReadKeys)),
      [storedReadKeys]
    )
  }

  return { markAsRead, useReadKeys }
}
