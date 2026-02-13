'use client'

import { createClient } from '@/lib/supabase/client'
import type { Bookmark } from '@/lib/types'
import { useEffect, useState } from 'react'
import BookmarkItem from './BookmarkItem'

interface BookmarkListProps {
  initialBookmarks: Bookmark[]
  userId: string
}

export default function BookmarkList({
  initialBookmarks,
  userId,
}: BookmarkListProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
  const supabase = createClient()

  const handleLocalDelete = (bookmarkId: string) => {
    // Immediately update local state
    setBookmarks((current) =>
      current.filter((bookmark) => bookmark.id !== bookmarkId)
    )
  }

  useEffect(() => {
    // Set initial bookmarks when they change
    setBookmarks(initialBookmarks)
  }, [initialBookmarks])

  if (bookmarks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
        <svg
          className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No bookmarks yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Add your first bookmark using the form above
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Bookmarks
        </h2>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {bookmarks.length} {bookmarks.length === 1 ? 'bookmark' : 'bookmarks'}
        </span>
      </div>

      <div className="space-y-4">
        {bookmarks.map((bookmark) => (
          <BookmarkItem key={bookmark.id} bookmark={bookmark} onDelete={handleLocalDelete} />
        ))}
      </div>
    </div>
  )
}
