---
name: supabase-media-storage-sync
description: |
  Upload, catalog, and synchronize local media assets with Supabase Storage buckets.
  Use when: "sync assets", "upload image/video to supabase", "save job results to database", "audit media links".
---

# Supabase Media Storage Sync

This skill allows agents to synchronize local assets inside the `image/` and `music/` directories with Supabase Storage buckets, and update relevant relational tables.

## Steps for Synchronizing Local Media
1.  **Read Local Files:** Check the `image/` and `music/` directories to identify assets.
2.  **Verify Supabase Connection:** Ensure that the Supabase CLI is authenticated or the MCP server is operational.
3.  **Upload to Bucket:** Upload the files to the designated bucket (e.g., `vine-assets`).
    *   Command example: `supabase storage upload vine-assets ./image/vina.png`
4.  **Fetch Public URL:** Retrieve the public URL for the newly uploaded asset.
5.  **Persist Metadata:** Insert or update a record in the database tracking the sync event:
    ```sql
    INSERT INTO media_assets (filename, storage_url, local_path, synced_at)
    VALUES ('vina.png', 'https://[project].supabase.co/storage/v1/object/public/vine-assets/vina.png', 'image/vina.png', NOW());
    ```

## UX Constraints & Rules
*   Never output raw database connection credentials or secret keys.
*   Log the sync status cleanly: "Uploaded [filename] to bucket [bucket-name]".
*   Handle duplicate file paths by versioning them (e.g., appending a timestamp or hash to the file name).
