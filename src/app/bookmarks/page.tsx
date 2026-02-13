import { createClient } from '@/lib/supabase/server'
import Header from '@/components/auth/Header'
import AddBookmark from '@/components/bookmarks/AddBookmark'
import BookmarkList from '@/components/bookmarks/BookmarkList'
import { redirect } from 'next/navigation'

export default async function BookmarksPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch user's bookmarks
  const { data: bookmarks, error } = await supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching bookmarks:', error)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AddBookmark />
        <BookmarkList
          initialBookmarks={bookmarks || []}
          userId={user.id}
        />
      </main>
    </div>
  )
}
