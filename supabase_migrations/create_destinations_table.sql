-- =====================================================
-- Supabase Migration: Create Destinations Table
-- Run this in your Supabase SQL Editor
-- =====================================================

-- Create destinations table
CREATE TABLE IF NOT EXISTS destinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    region TEXT NOT NULL CHECK (region IN ('Northern', 'Southern', 'Eastern', 'Central', 'Western')),
    category TEXT NOT NULL CHECK (category IN ('Heritage', 'Nature', 'Culture', 'City', 'Adventure', 'Wildlife')),
    description TEXT NOT NULL,
    full_description TEXT,
    highlights TEXT[] DEFAULT '{}',
    duration TEXT NOT NULL,
    price TEXT NOT NULL,
    rating NUMERIC(2,1) DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
    reviews INTEGER DEFAULT 0,
    image TEXT NOT NULL,
    tag TEXT,
    tag_color TEXT DEFAULT 'bg-green-600',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

-- Drop existing indexes if they exist (for clean migration)
DROP INDEX IF EXISTS idx_destinations_region;
DROP INDEX IF EXISTS idx_destinations_category;
DROP INDEX IF EXISTS idx_destinations_created_at;

-- Create indexes for better query performance
CREATE INDEX idx_destinations_region ON destinations(region);
CREATE INDEX idx_destinations_category ON destinations(category);
CREATE INDEX idx_destinations_created_at ON destinations(created_at);

-- RLS Policy: Allow anyone to read destinations (public access)
CREATE POLICY "Allow public read access" ON destinations
    FOR SELECT
    USING (true);

-- RLS Policy: Only authenticated users can create destinations
-- Note: In production, you'd want to add an admin check
CREATE POLICY "Allow authenticated insert" ON destinations
    FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- RLS Policy: Only authenticated users can update destinations
CREATE POLICY "Allow authenticated update" ON destinations
    FOR UPDATE
    USING (auth.role() = 'authenticated');

-- RLS Policy: Only authenticated users can delete destinations
CREATE POLICY "Allow authenticated delete" ON destinations
    FOR DELETE
    USING (auth.role() = 'authenticated');

-- Function to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update the updated_at column
CREATE TRIGGER update_destinations_updated_at
    BEFORE UPDATE ON destinations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Sample Data (Optional - uncomment to insert sample destinations)
-- =====================================================

/*
INSERT INTO destinations (name, location, region, category, description, full_description, highlights, duration, price, rating, reviews, image, tag, tag_color) VALUES
('Lalibela', 'Amhara Region', 'Northern', 'Heritage', 
 'A holy city renowned for its 11 monolithic rock-hewn churches carved in the 12th century — a UNESCO World Heritage marvel.',
 'Lalibela is one of Ethiopias holiest cities and a center of pilgrimage. The 11 medieval monolithic cave churches of this 13th-century New Jerusalem are situated in a mountainous region in the heart of Ethiopia near a traditional village with circular-shaped dwellings.',
 ARRAY['Rock-Hewn Churches', 'Bete Giyorgis', 'Pilgrimage Site', 'UNESCO Heritage'],
 '2-3 days', '$299', 4.9, 2841, '/lalibela.jpg', 'Most Visited', 'bg-green-600'),

('Simien Mountains', 'Gondar, Amhara', 'Northern', 'Nature',
 'Dramatic highland plateaus cut by vast valleys and sharp peaks, home to the Gelada baboon and Ethiopian wolf.',
 'The Simien Mountains National Park is a UNESCO World Heritage Site that offers some of the most dramatic scenery in Africa. The park features massive erosion-formed plateaus, deep valleys, and jagged peaks.',
 ARRAY['Ras Dashen Peak', 'Gelada Baboons', 'Scenic Trekking', 'UNESCO Park'],
 '3-5 days', '$349', 4.8, 1932, 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg', 'Trekkers Pick', 'bg-blue-600');
*/

-- =====================================================
-- Verification Query (run after migration)
-- =====================================================
-- SELECT * FROM destinations;
