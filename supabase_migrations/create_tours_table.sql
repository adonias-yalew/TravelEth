-- =====================================================
-- Supabase Migration: Create Tours Table
-- Run this in your Supabase SQL Editor
-- =====================================================

-- Create tours table
CREATE TABLE IF NOT EXISTS tours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    full_description TEXT,
    price NUMERIC(10,2) NOT NULL,
    duration TEXT NOT NULL,
    days INTEGER DEFAULT 1,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Moderate', 'Challenging')),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('active', 'draft', 'archived')),
    category TEXT NOT NULL CHECK (category IN ('Heritage', 'Nature', 'Culture', 'City', 'Adventure', 'Wildlife')),
    image TEXT NOT NULL,
    destination_id UUID REFERENCES destinations(id) ON DELETE SET NULL,
    max_group_size INTEGER DEFAULT 12,
    min_group_size INTEGER DEFAULT 2,
    inclusions TEXT[] DEFAULT '{}',
    exclusions TEXT[] DEFAULT '{}',
    itinerary JSONB DEFAULT '[]',
    highlights TEXT[] DEFAULT '{}',
    bookings INTEGER DEFAULT 0,
    rating NUMERIC(2,1) DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
    reviews INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE tours ENABLE ROW LEVEL SECURITY;

-- Drop existing indexes if they exist (for clean migration)
DROP INDEX IF EXISTS idx_tours_status;
DROP INDEX IF EXISTS idx_tours_category;
DROP INDEX IF EXISTS idx_tours_destination_id;
DROP INDEX IF EXISTS idx_tours_created_at;

-- Create indexes for better query performance
CREATE INDEX idx_tours_status ON tours(status);
CREATE INDEX idx_tours_category ON tours(category);
CREATE INDEX idx_tours_destination_id ON tours(destination_id);
CREATE INDEX idx_tours_created_at ON tours(created_at);

-- RLS Policy: Allow anyone to read tours (public access)
CREATE POLICY "Allow public read access on tours" ON tours
    FOR SELECT
    USING (true);

-- RLS Policy: Only authenticated users can create tours
CREATE POLICY "Allow authenticated insert on tours" ON tours
    FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- RLS Policy: Only authenticated users can update tours
CREATE POLICY "Allow authenticated update on tours" ON tours
    FOR UPDATE
    USING (auth.role() = 'authenticated');

-- RLS Policy: Only authenticated users can delete tours
CREATE POLICY "Allow authenticated delete on tours" ON tours
    FOR DELETE
    USING (auth.role() = 'authenticated');

-- Function to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_tours_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update the updated_at column
DROP TRIGGER IF EXISTS update_tours_updated_at ON tours;
CREATE TRIGGER update_tours_updated_at
    BEFORE UPDATE ON tours
    FOR EACH ROW
    EXECUTE FUNCTION update_tours_updated_at_column();

-- =====================================================
-- Sample Data (Optional - uncomment to insert sample tours)
-- =====================================================

/*
INSERT INTO tours (title, description, full_description, price, duration, days, difficulty, status, category, image, max_group_size, inclusions, highlights, bookings, rating, reviews) VALUES
('Historic Northern Circuit', 
 'The classic Ethiopian journey tracing the ancient kingdoms of the north. Visit Lalibela, Gondar, and Axum.',
 'Explore the historic route through Ethiopia''s ancient northern highlands. This comprehensive tour takes you to the rock-hewn churches of Lalibela, the castles of Gondar, the stelae of Axum, and the island monasteries of Lake Tana.',
 1299, '7 Days', 7, 'Easy', 'active', 'Heritage', '/lalibela.jpg', 12,
 ARRAY['Hotel accommodation', 'All meals', 'Expert guide', 'Transportation', 'Entrance fees'],
 ARRAY['Lalibela rock churches', 'Gondar castles', 'Axum stelae', 'Lake Tana monasteries'],
 24, 4.8, 156),

('Simien Mountains Trek', 
 'Trek across the dramatic rooftop of Africa. Experience breathtaking views and unique wildlife.',
 'Trek through the dramatic highland plateaus of the Simien Mountains, a UNESCO World Heritage site. Encounter Gelada baboons, Ethiopian wolves, and breathtaking escarpment views.',
 899, '5 Days', 5, 'Moderate', 'active', 'Adventure', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg', 8,
 ARRAY['Camping equipment', 'All meals', 'Expert guide', 'Park fees', 'Mule support'],
 ARRAY['Ras Dashen peak', 'Gelada baboons', 'Scenic trekking', 'UNESCO Park'],
 18, 4.7, 89),

('Danakil Extreme Expedition', 
 'Descend into the hottest place on Earth. An extreme adventure for experienced travelers.',
 'Experience one of the most extreme landscapes on Earth. Visit the active volcano Erta Ale, the colorful sulfur springs of Dallol, and the salt flats of the Danakil Depression.',
 1499, '4 Days', 4, 'Challenging', 'draft', 'Adventure', 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=700&q=80', 6,
 ARRAY['Camping gear', 'All meals', 'Security escort', '4WD transport', 'Guide'],
 ARRAY['Erta Ale volcano', 'Dallol sulfur springs', 'Salt flats', 'Camel caravans'],
 0, 4.5, 0),

('Omo Valley Tribal Journey', 
 'Immerse in the living cultures of the Omo Valley. Meet indigenous tribes and learn their traditions.',
 'Journey to the Omo Valley, home to some of Africa''s most diverse indigenous cultures. Meet the Hamar, Mursi, Karo, and other tribes, learning about their unique traditions and way of life.',
 2299, '10 Days', 10, 'Easy', 'active', 'Culture', 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=700&q=80', 12,
 ARRAY['Lodge accommodation', 'All meals', 'Local guide', '4WD transport', 'Village visits'],
 ARRAY['Hamar tribe', 'Mursi lip plates', 'Karo body painting', 'Traditional ceremonies'],
 12, 4.9, 67),

('Ethiopian Coffee Trail', 
 'Trace coffee from its birthplace in the Kaffa highlands. Experience traditional coffee ceremonies.',
 'Follow the path of coffee from its birthplace in the Kaffa highlands to your cup. Visit coffee forests, meet farmers, and participate in traditional Ethiopian coffee ceremonies.',
 799, '5 Days', 5, 'Easy', 'active', 'Culture', '/bunacermony.jpg', 10,
 ARRAY['Hotel accommodation', 'All meals', 'Coffee expert guide', 'Transport', 'Coffee tastings'],
 ARRAY['Kaffa coffee forests', 'Coffee ceremony', 'Meet farmers', 'Wild coffee tasting'],
 31, 4.8, 234);
*/

-- =====================================================
-- Verification Query (run after migration)
-- =====================================================
-- SELECT * FROM tours;

