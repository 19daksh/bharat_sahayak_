-- ==============================================================================
-- BHARAT SAHAYAK - INITIAL DATABASE SCHEMA MIGRATION
-- Supports full RLS, ownership enforcement, role-based controls & timestamps
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL DEFAULT '',
    age INTEGER CHECK (age >= 0 AND age <= 130),
    gender TEXT CHECK (gender IN ('male', 'female', 'other', 'all')) DEFAULT 'all',
    state TEXT NOT NULL DEFAULT '',
    district TEXT NOT NULL DEFAULT '',
    rural_urban TEXT CHECK (rural_urban IN ('rural', 'urban')) DEFAULT 'rural',
    occupation TEXT NOT NULL DEFAULT '',
    annual_income NUMERIC(12, 2) CHECK (annual_income >= 0),
    education TEXT NOT NULL DEFAULT '',
    caste_category TEXT CHECK (caste_category IN ('General', 'OBC', 'SC', 'ST', 'EWS')) DEFAULT 'General',
    marital_status TEXT CHECK (marital_status IN ('single', 'married', 'widowed', 'divorced')) DEFAULT 'single',
    is_differently_abled BOOLEAN NOT NULL DEFAULT false,
    has_bpl_card BOOLEAN NOT NULL DEFAULT false,
    land_ownership_acres NUMERIC(6, 2) DEFAULT 0,
    has_girl_child BOOLEAN NOT NULL DEFAULT false,
    is_street_vendor BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_profile_user_id UNIQUE (user_id)
);

CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_state ON public.profiles(state);
CREATE INDEX IF NOT EXISTS idx_profiles_occupation ON public.profiles(occupation);

-- 2. USER ROLES TABLE
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('citizen', 'sahayak_agent', 'admin')) DEFAULT 'citizen',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_role UNIQUE (user_id, role)
);

CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles(user_id);

-- 3. SCHEMES TABLE (Public Read)
CREATE TABLE IF NOT EXISTS public.schemes (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL UNIQUE,
    name_en TEXT NOT NULL,
    name_hi TEXT NOT NULL,
    ministry_en TEXT NOT NULL,
    ministry_hi TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('agriculture', 'health', 'education', 'social_welfare', 'housing', 'business_msme', 'pension')),
    tagline_en TEXT NOT NULL,
    tagline_hi TEXT NOT NULL,
    summary_en TEXT NOT NULL,
    summary_hi TEXT NOT NULL,
    benefits_en TEXT[] NOT NULL DEFAULT '{}',
    benefits_hi TEXT[] NOT NULL DEFAULT '{}',
    financial_benefit_amount TEXT,
    structured_rules JSONB NOT NULL DEFAULT '{}'::jsonb,
    official_portal_url TEXT NOT NULL,
    application_mode TEXT NOT NULL CHECK (application_mode IN ('online', 'offline', 'both')),
    application_steps_en TEXT[] NOT NULL DEFAULT '{}',
    application_steps_hi TEXT[] NOT NULL DEFAULT '{}',
    tags TEXT[] NOT NULL DEFAULT '{}',
    last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_schemes_category ON public.schemes(category);
CREATE INDEX IF NOT EXISTS idx_schemes_slug ON public.schemes(slug);

-- 4. SCHEME DOCUMENTS (Public Read)
CREATE TABLE IF NOT EXISTS public.scheme_documents (
    id TEXT PRIMARY KEY,
    scheme_id TEXT NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    document_name_en TEXT NOT NULL,
    document_name_hi TEXT NOT NULL,
    is_mandatory BOOLEAN NOT NULL DEFAULT true,
    description_en TEXT NOT NULL,
    description_hi TEXT NOT NULL,
    how_to_procure_en TEXT,
    how_to_procure_hi TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scheme_documents_scheme_id ON public.scheme_documents(scheme_id);

-- 5. USER DOCUMENTS TABLE (User Private)
CREATE TABLE IF NOT EXISTS public.user_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    document_name TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('ready', 'missing')) DEFAULT 'missing',
    file_ref TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_document_name UNIQUE (user_id, document_name)
);

CREATE INDEX IF NOT EXISTS idx_user_documents_user_id ON public.user_documents(user_id);
CREATE INDEX IF NOT EXISTS idx_user_documents_status ON public.user_documents(status);

-- 6. ACTION PLAN ITEMS TABLE (User Private)
CREATE TABLE IF NOT EXISTS public.action_plan_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheme_id TEXT NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL CHECK (step_number BETWEEN 1 AND 5),
    title_en TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_hi TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'in_progress', 'completed')) DEFAULT 'pending',
    action_type TEXT NOT NULL CHECK (action_type IN ('check_eligibility', 'prepare_documents', 'review_instructions', 'open_portal', 'track_application')),
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_user_scheme_step UNIQUE (user_id, scheme_id, step_number)
);

CREATE INDEX IF NOT EXISTS idx_action_plans_user_id ON public.action_plan_items(user_id);
CREATE INDEX IF NOT EXISTS idx_action_plans_scheme_id ON public.action_plan_items(scheme_id);

-- 7. APPLICATIONS TABLE (User Private)
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    scheme_id TEXT NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    reference_number TEXT NOT NULL,
    applied_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT NOT NULL CHECK (status IN ('draft', 'submitted', 'under_review', 'approved', 'rejected', 'disbursed')) DEFAULT 'submitted',
    portal_url TEXT NOT NULL DEFAULT '',
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_applications_user_id ON public.applications(user_id);
CREATE INDEX IF NOT EXISTS idx_applications_scheme_id ON public.applications(scheme_id);

-- 8. CHAT HISTORY TABLE (User Private)
CREATE TABLE IF NOT EXISTS public.chat_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    context_scheme_id TEXT REFERENCES public.schemes(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_history_user_id ON public.chat_history(user_id);

-- 9. NOTIFICATIONS TABLE (User Private)
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title_en TEXT NOT NULL,
    title_hi TEXT NOT NULL,
    message_en TEXT NOT NULL,
    message_hi TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('info', 'success', 'warning', 'reminder')) DEFAULT 'info',
    is_read BOOLEAN NOT NULL DEFAULT false,
    link TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.action_plan_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- SCHEMES: Anyone can read active schemes
CREATE POLICY "Public schemes viewable by anyone" 
    ON public.schemes FOR SELECT USING (true);

-- SCHEME DOCUMENTS: Anyone can read scheme documents
CREATE POLICY "Public scheme documents viewable by anyone" 
    ON public.scheme_documents FOR SELECT USING (true);

-- PROFILES: Users can view, insert and update ONLY their own profile
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- USER ROLES: Users can view their own role
CREATE POLICY "Users can view own role" 
    ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

-- USER DOCUMENTS: Users can manage their own documents
CREATE POLICY "Users can view own documents" 
    ON public.user_documents FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own documents" 
    ON public.user_documents FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own documents" 
    ON public.user_documents FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own documents" 
    ON public.user_documents FOR DELETE USING (auth.uid() = user_id);

-- ACTION PLAN ITEMS: Users can manage their own action plans
CREATE POLICY "Users can view own action plan" 
    ON public.action_plan_items FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own action plan items" 
    ON public.action_plan_items FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own action plan items" 
    ON public.action_plan_items FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own action plan items" 
    ON public.action_plan_items FOR DELETE USING (auth.uid() = user_id);

-- APPLICATIONS: Users can manage their own applications
CREATE POLICY "Users can view own applications" 
    ON public.applications FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own applications" 
    ON public.applications FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own applications" 
    ON public.applications FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own applications" 
    ON public.applications FOR DELETE USING (auth.uid() = user_id);

-- CHAT HISTORY: Users can view and add to their own chat history
CREATE POLICY "Users can view own chat history" 
    ON public.chat_history FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages" 
    ON public.chat_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- NOTIFICATIONS: Users can view and manage their own notifications
CREATE POLICY "Users can view own notifications" 
    ON public.notifications FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" 
    ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- ==============================================================================
-- AUTOMATIC PROFILE CREATION TRIGGER
-- When a user signs up via Supabase Auth, a profile row is automatically created
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id, full_name, created_at, updated_at)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        NOW(),
        NOW()
    );

    INSERT INTO public.user_roles (user_id, role, created_at)
    VALUES (NEW.id, 'citizen', NOW());

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
