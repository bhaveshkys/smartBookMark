-- Check if Realtime is enabled for bookmarks table
-- Run this in Supabase SQL Editor to verify

SELECT schemaname, tablename 
FROM pg_publication_tables 
WHERE pubname = 'supabase_realtime';

-- If bookmarks is NOT in the list above, run this:
-- ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;

-- You should see:
-- schemaname | tablename
-- -----------+----------
-- public     | bookmarks
