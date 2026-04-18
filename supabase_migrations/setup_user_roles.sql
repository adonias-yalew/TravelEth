-- =====================================================
-- Supabase Migration: Setup User Roles
-- Run this in your Supabase SQL Editor
-- =====================================================

-- =====================================================
-- OPTION 1: Make an existing user an admin
-- Replace 'user@example.com' with the actual email
-- =====================================================

-- Update raw_user_meta_data to add role: admin
UPDATE auth.users 
SET raw_user_meta_data = raw_user_meta_data || '{"role": "admin"}'::jsonb
WHERE email = 'admin@example.com';  -- CHANGE THIS EMAIL

-- =====================================================
-- OPTION 2: Create a new admin user (if you know the UID)
-- This is useful when you want to programmatically set roles
-- =====================================================

-- -- Uncomment and modify the UUID below:
-- UPDATE auth.users 
-- SET raw_user_meta_data = raw_user_meta_data || '{"role": "admin"}'::jsonb
-- WHERE id = '00000000-0000-0000-0000-000000000000';  -- REPLACE WITH ACTUAL USER UUID

-- =====================================================
-- OPTION 3: Set all users to 'user' role if they don't have one
-- Run this to ensure all existing users have a role
-- =====================================================

UPDATE auth.users 
SET raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb) || '{"role": "user"}'::jsonb
WHERE raw_user_meta_data IS NULL 
   OR raw_user_meta_data->>'role' IS NULL;

-- =====================================================
-- Verification Queries
-- =====================================================

-- Check all users and their roles
SELECT 
    id,
    email,
    raw_user_meta_data->>'role' as role,
    raw_user_meta_data->>'full_name' as full_name,
    created_at
FROM auth.users
ORDER BY created_at DESC;

-- Count users by role
SELECT 
    raw_user_meta_data->>'role' as role,
    COUNT(*) as count
FROM auth.users
GROUP BY raw_user_meta_data->>'role';

-- =====================================================
-- Helper: Create a function to easily set user role
-- This can be called from Supabase dashboard or your app
-- =====================================================

CREATE OR REPLACE FUNCTION set_user_role(user_email TEXT, new_role TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE auth.users 
    SET raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('role', new_role)
    WHERE email = user_email;
END;
$$;

-- Example usage of the function:
-- SELECT set_user_role('admin@example.com', 'admin');
-- SELECT set_user_role('user@example.com', 'user');

-- =====================================================
-- RLS Policy for user_roles (optional - if you create a separate table)
-- =====================================================

-- If you prefer a separate table for roles instead of metadata:
/*
CREATE TABLE IF NOT EXISTS public.user_roles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own role" ON public.user_roles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Only admins can insert roles" ON public.user_roles
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE id = auth.uid() 
            AND raw_user_meta_data->>'role' = 'admin'
        )
    );

CREATE POLICY "Only admins can update roles" ON public.user_roles
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE id = auth.uid() 
            AND raw_user_meta_data->>'role' = 'admin'
        )
    );
*/
