'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface RealtimeProviderProps {
  userId: string
  children: React.ReactNode
}

export default function RealtimeProvider({ userId, children }: RealtimeProviderProps) {
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    // Single channel for both bookmarks and folders
    const channel = supabase
      .channel('db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('Bookmark change:', payload.eventType)
          router.refresh()
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'folders',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('Folder change:', payload.eventType)
          router.refresh()
        }
      )
      .subscribe((status) => {
        console.log('Realtime status:', status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId, supabase, router])

  return <>{children}</>
}
