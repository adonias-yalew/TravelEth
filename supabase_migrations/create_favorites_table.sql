-- =====================================================
-- Supabase Migration: Create Favorites Table
-- Run this in your Supabase SQL Editor
-- =====================================================

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    destination_id UUID NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- Prevent duplicate favorites
    UNIQUE(user_id, destination_id)
);

-- Enable RLS (Row Level Security)
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Create index for faster lookups
DROP INDEX IF EXISTS idx_favorites_user_id;
DROP INDEX IF EXISTS idx_favorites_destination_id;

CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_destination_id ON favorites(destination_id);

-- RLS Policy: Users can only see their own favorites
CREATE POLICY "Users can view own favorites" ON favorites
    FOR SELECT
    USING (auth.uid() = user_id);

-- RLS Policy: Users can only add their own favorites
CREATE POLICY "Users can add own favorites" ON favorites
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- RLS Policy: Users can only delete their own favorites
CREATE POLICY "Users can delete own favorites" ON favorites
    FOR DELETE
    USING (auth.uid() = user_id);

-- =====================================================
-- Verification Query (run after migration)
-- =====================================================
-- SELECT * FROM favorites;
