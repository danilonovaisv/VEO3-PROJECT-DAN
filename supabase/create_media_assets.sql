-- SQL Migration: Create public.media_assets table
CREATE TABLE IF NOT EXISTS public.media_assets (
  id BIGSERIAL PRIMARY KEY,
  filename TEXT NOT NULL,
  storage_url TEXT NOT NULL,
  local_path TEXT NOT NULL,
  synced_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public select on media_assets" ON public.media_assets;
DROP POLICY IF EXISTS "Allow public insert on media_assets" ON public.media_assets;

-- Create RLS policies to allow anyone to read and insert generated media asset logs
CREATE POLICY "Allow public select on media_assets" ON public.media_assets
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert on media_assets" ON public.media_assets
  FOR INSERT WITH CHECK (true);
