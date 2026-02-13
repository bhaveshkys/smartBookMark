import { createClient } from '@/lib/supabase/server'
import Header from '@/components/auth/Header'
import AddBookmark from '@/components/bookmarks/AddBookmark'
import BookmarkList from '@/components/bookmarks/BookmarkList'
import AddFolder from '@/components/folders/AddFolder'
import FolderTree from '@/components/folders/FolderTree'
import RealtimeProvider from '@/components/RealtimeProvider'
import { redirect } from 'next/navigation'
import type { FolderWithChildren } from '@/lib/types'

export default async function BookmarksPage({
  searchParams,
}: {
  searchParams: Promise<{ folder?: string }>
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const params = await searchParams
  const currentFolderId = params.folder || null

  // Fetch folders
  const { data: folders } = await supabase
    .from('folders')
    .select('*')
    .eq('user_id', user.id)
    .order('name')

  // Build folder tree
  const buildTree = (parentId: string | null = null): FolderWithChildren[] => {
    return (folders || [])
      .filter((f) => f.parent_folder_id === parentId)
      .map((folder) => ({
        ...folder,
        children: buildTree(folder.id),
      }))
  }

  const folderTree = buildTree()

  // Fetch bookmarks (filtered by folder if selected)
  const bookmarksQuery = supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (currentFolderId) {
    // Show only bookmarks in this specific folder
    bookmarksQuery.eq('folder_id', currentFolderId)
  }

  const { data: bookmarks, error } = await bookmarksQuery

  if (error) {
    console.error('Error fetching bookmarks:', error)
  }

  return (
    <RealtimeProvider userId={user.id}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar with folders */}
            <div className="lg:col-span-1">
              <AddFolder folders={folders || []} currentFolderId={currentFolderId} />
              <FolderTree folders={folderTree} currentFolderId={currentFolderId} userId={user.id} />
            </div>

            {/* Main content area */}
            <div className="lg:col-span-3">
              <AddBookmark folders={folders || []} currentFolderId={currentFolderId} />
              <BookmarkList initialBookmarks={bookmarks || []} userId={user.id} />
            </div>
          </div>
        </main>
      </div>
    </RealtimeProvider>
  )
}
