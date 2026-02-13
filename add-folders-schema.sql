-- Add Folder Organization Feature
-- Run this SQL in your Supabase SQL Editor

-- Create folders table
CREATE TABLE folders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  parent_folder_id UUID REFERENCES folders(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT no_self_reference CHECK (id != parent_folder_id)
);

-- Add folder_id to bookmarks table
ALTER TABLE bookmarks 
ADD COLUMN folder_id UUID REFERENCES folders(id) ON DELETE SET NULL;

-- Enable RLS on folders
ALTER TABLE folders ENABLE ROW LEVEL SECURITY;

-- Folders policies
CREATE POLICY "Users can view own folders"
  ON folders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own folders"
  ON folders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own folders"
  ON folders FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own folders"
  ON folders FOR DELETE
  USING (auth.uid() = user_id);

-- Enable Realtime for folders
ALTER PUBLICATION supabase_realtime ADD TABLE folders;

-- Indexes for performance
CREATE INDEX folders_user_id_idx ON folders(user_id);
CREATE INDEX folders_parent_folder_id_idx ON folders(parent_folder_id);
CREATE INDEX bookmarks_folder_id_idx ON bookmarks(folder_id);
