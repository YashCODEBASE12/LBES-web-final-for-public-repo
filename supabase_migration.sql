-- ==============================================================================
-- LBES SECURE SUPABASE MIGRATION
-- Run this in your Supabase SQL Editor to enforce the verified schema.
-- ==============================================================================

-- 1. Create missing 'profiles' table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Create missing 'preferences' table (Fallback for 'user_preferences')
CREATE TABLE IF NOT EXISTS public.preferences (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    theme TEXT DEFAULT 'dark',
    notifications BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own preferences" ON public.preferences FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own preferences" ON public.preferences FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own preferences" ON public.preferences FOR INSERT WITH CHECK (auth.uid() = id);

-- 3. Patch 'subscriptions' table with missing Razorpay columns
DO $$ 
BEGIN
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN plan TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN status TEXT DEFAULT 'active'; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN order_id TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN razorpay_order_id TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN razorpay_payment_id TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN current_period_start TIMESTAMPTZ; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.subscriptions ADD COLUMN tier TEXT; EXCEPTION WHEN duplicate_column THEN END;
END $$;

-- 4. Patch 'payment_events' table with missing tracking columns
DO $$ 
BEGIN
    BEGIN ALTER TABLE public.payment_events ADD COLUMN status TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.payment_events ADD COLUMN tier TEXT; EXCEPTION WHEN duplicate_column THEN END;
    BEGIN ALTER TABLE public.payment_events ADD COLUMN plan TEXT; EXCEPTION WHEN duplicate_column THEN END;
END $$;

-- Enforce strict RLS on payment_events and subscriptions
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only view own payments" ON public.payment_events FOR SELECT USING (auth.uid() = user_id);
-- IMPORTANT: No INSERT/UPDATE policy for users! Only Server Role (bypasses RLS) can create payment events.

ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only view own subscriptions" ON public.subscriptions FOR SELECT USING (auth.uid() = user_id);
-- IMPORTANT: No INSERT/UPDATE policy for users! Only Server Role (bypasses RLS) can update subscriptions.

-- ==============================================================================
-- 5. STORAGE POLICIES (Avatars)
-- Secure user uploads, enforce max size (1MB) and restrict to images.
-- ==============================================================================

-- Create private avatars bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('avatars', 'avatars', false, 1048576, ARRAY['image/jpeg', 'image/png', 'image/webp']::text[])
ON CONFLICT (id) DO UPDATE SET 
  public = false, 
  file_size_limit = 1048576, 
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']::text[];

-- Policy: Users can only upload their own avatar file
CREATE POLICY "User can upload own avatar" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
    bucket_id = 'avatars' AND 
    (storage.foldername(name))[1] = auth.uid()::text
);

-- Policy: Users can only read their own avatar
CREATE POLICY "User can read own avatar" ON storage.objects FOR SELECT TO authenticated USING (
    bucket_id = 'avatars' AND 
    (storage.foldername(name))[1] = auth.uid()::text
);

-- Policy: Users can only update their own avatar
CREATE POLICY "User can update own avatar" ON storage.objects FOR UPDATE TO authenticated USING (
    bucket_id = 'avatars' AND 
    (storage.foldername(name))[1] = auth.uid()::text
);
