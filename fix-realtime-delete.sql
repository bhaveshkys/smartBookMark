-- Fix Realtime DELETE events
-- Run this in Supabase SQL Editor

-- Set REPLICA IDENTITY to FULL so DELETE events include old row data
ALTER TABLE bookmarks REPLICA IDENTITY FULL;
ALTER TABLE folders REPLICA IDENTITY FULL;

-- Ensure tables are in the Realtime publication
-- Note: DROP TABLE will error if table not in publication - this is safe to ignore
DO $$ 
BEGIN
    -- Try to drop tables from publication (will fail silently if not present)
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE bookmarks;
    EXCEPTION WHEN OTHERS THEN
        NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE folders;
    EXCEPTION WHEN OTHERS THEN
        NULL;
    END;
END $$;

-- Add tables to publication
ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;
ALTER PUBLICATION supabase_realtime ADD TABLE folders;

-- Verify Realtime is enabled (should show both tables)
SELECT schemaname, tablename 
FROM pg_publication_tables 
WHERE pubname = 'supabase_realtime';

-- Expected output:
-- schemaname | tablename
-- -----------+----------
-- public     | bookmarks
-- public     | folders
