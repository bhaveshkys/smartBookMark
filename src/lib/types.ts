export interface Bookmark {
  id: string
  user_id: string
  title: string
  url: string
  folder_id: string | null
  created_at: string
}

export interface Folder {
  id: string
  user_id: string
  name: string
  parent_folder_id: string | null
  created_at: string
}

export interface FolderWithChildren extends Folder {
  children: FolderWithChildren[]
  bookmarks?: Bookmark[]
}
