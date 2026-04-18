-- =====================================================
-- Check & Set User Roles (Using JSONB metadata)
-- Supabase stores user metadata in raw_user_meta_data (JSONB)
-- =====================================================

-- 1. FIRST: Check your current users and their metadata
SELECT 
    id,
    email,
    raw_user_meta_data,
    raw_user_meta_data->>'role' as role,
    raw_user_meta_data->>'full_name' as full_name
FROM auth.users
LIMIT 10;

-- 2. Check if raw_user_meta_data column exists and its type
SELECT 
    column_name, 
    data_type, 
    udt_name
FROM information_schema.columns 
WHERE table_schema = 'auth' 
AND table_name = 'users' 
AND column_name = 'raw_user_meta_data';

-- =====================================================
-- SET USER ROLES (run one of these)
-- =====================================================

-- OPTION A: Make a specific user an admin (change the email)
UPDATE auth.users 
SET raw_user_meta_data = 
    CASE 
        WHEN raw_user_meta_data IS NULL THEN '{"role": "admin"}'::jsonb
        ELSE raw_user_meta_data || '{"role": "admin"}'::jsonb
    END
WHERE email = 'admin@example.com';  -- <-- CHANGE THIS EMAIL

-- OPTION B: Set all users without a role to 'user'
UPDATE auth.users 
SET raw_user_meta_data = 
    CASE 
        WHEN raw_user_meta_data IS NULL THEN '{"role": "user"}'::jsonb
        ELSE raw_user_meta_data || '{"role": "user"}'::jsonb
    END
WHERE raw_user_meta_data IS NULL 
   OR raw_user_meta_data->>'role' IS NULL;

-- OPTION C: Create a simple function to set any user's role
CREATE OR REPLACE FUNCTION public.set_user_role(user_email TEXT, new_role TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE auth.users 
    SET raw_user_meta_data = 
        CASE 
            WHEN raw_user_meta_data IS NULL THEN jsonb_build_object('role', new_role)
            ELSE raw_user_meta_data || jsonb_build_object('role', new_role)
        END
    WHERE email = user_email;
END;
$$;

-- Use the function like this:
-- SELECT public.set_user_role('your-email@example.com', 'admin');
-- SELECT public.set_user_role('your-email@example.com', 'user');

-- =====================================================
-- VERIFICATION: Check if roles were set correctly
-- =====================================================

-- View all users with their roles
SELECT 
    email,
    raw_user_meta_data->>'role' as role,
    raw_user_meta_data->>'full_name' as name
FROM auth.users;

-- Count by role
SELECT 
    COALESCE(raw_user_meta_data->>'role', 'NO ROLE') as role,
    COUNT(*) as user_count
FROM auth.users
GROUP BY raw_user_meta_data->>'role';
