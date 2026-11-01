# Bharat Sahayak — Production Deployment & Operations Guide

## 1. Architecture Overview
Bharat Sahayak is a full-stack civic technology platform engineered to bridge information asymmetries for Indian welfare schemes:
- **Frontend:** React 19 SPA running on Vite 6 with Tailwind CSS v4, bilingual (English/Hindi) interface, and dark/light system theme support.
- **Backend API:** Node.js Express server running on port 3000 (`server.ts`), serving client static assets in production (`dist/index.html`) and mounting Vite middlewares in development.
- **AI Guidance Engine:** Google Gemini (`gemini-2.5-flash`) securely called **server-side only** via `/api/chat`. The Gemini API key is never exposed to browser bundles. When the API key is not configured, the assistant provides deterministic, safe civic guidance.
- **Database & Security:** Supabase PostgreSQL with strict Row-Level Security (RLS) guaranteeing per-user isolation (`auth.uid() = user_id`).

---

## 2. Environment Variables Configuration

Create a `.env` file based on `.env.example`:

```bash
# Server-side Gemini API key (never prefix with VITE_)
GEMINI_API_KEY="AIzaSy..."

# Supabase PostgreSQL Configuration
VITE_SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOi..."

# Application Host URL & Port
PORT=3000
APP_URL="https://bharatsahayak.in"
```

### Supabase Phone OTP Authentication (SMS Gateway) Setup
To enable live SMS OTP authentication on mobile devices:
1. Navigate to your Supabase Project Dashboard $\rightarrow$ **Authentication** $\rightarrow$ **Providers** $\rightarrow$ **Phone**.
2. Toggle **Enable Phone Provider** to `ON`.
3. Select an SMS Provider:
   - **Twilio**: Provide `Twilio Account SID`, `Auth Token`, and `Message Service SID` or Twilio Phone Number.
   - **MessageBird**: Provide `Access Key` and `Originator`.
   - **Custom SMS Hook**: Configure your endpoint for Indian SMS gateways (Fast2SMS, Textlocal, etc.).
4. When SMS providers are not configured, the application displays a clear informational banner explaining that external SMS gateway setup is required, and directs citizens to use Email authentication or the instant One-Click Demo Profile.

---

## 3. Database Schema & RLS Setup

Execute the following SQL migrations in your Supabase SQL Editor:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  age INTEGER,
  gender TEXT DEFAULT 'all',
  state TEXT DEFAULT '',
  district TEXT DEFAULT '',
  rural_urban TEXT DEFAULT 'rural',
  occupation TEXT DEFAULT '',
  annual_income NUMERIC,
  education TEXT DEFAULT '',
  caste_category TEXT DEFAULT 'General',
  marital_status TEXT DEFAULT 'single',
  is_differently_abled BOOLEAN DEFAULT false,
  has_bpl_card BOOLEAN DEFAULT false,
  land_ownership_acres NUMERIC,
  has_girl_child BOOLEAN DEFAULT false,
  is_street_vendor BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own profile"
  ON public.profiles FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 2. User Documents (Readiness Checklist)
CREATE TABLE IF NOT EXISTS public.user_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  document_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'missing',
  file_ref TEXT,
  notes TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.user_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own documents"
  ON public.user_documents FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 3. Applications Table (Citizen Self-Reported Tracker)
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scheme_id TEXT NOT NULL,
  reference_number TEXT NOT NULL,
  applied_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'submitted',
  portal_url TEXT NOT NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own applications"
  ON public.applications FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4. Action Plan Items Table
CREATE TABLE IF NOT EXISTS public.action_plan_items (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scheme_id TEXT NOT NULL,
  step_number INTEGER NOT NULL,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_hi TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  action_type TEXT NOT NULL,
  completed_at TIMESTAMPTZ
);

ALTER TABLE public.action_plan_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own action plans"
  ON public.action_plan_items FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 5. Notifications Table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  message_en TEXT NOT NULL,
  message_hi TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  is_read BOOLEAN NOT NULL DEFAULT false,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- 6. Scheme Inaccuracy Reports Table (Citizen Feedback & Civic Auditing)
CREATE TABLE IF NOT EXISTS public.scheme_inaccuracy_reports (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  scheme_id TEXT NOT NULL,
  scheme_code TEXT NOT NULL,
  issue_type TEXT NOT NULL,
  details TEXT NOT NULL,
  reporter_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending_review',
  admin_response TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.scheme_inaccuracy_reports ENABLE ROW LEVEL SECURITY;

-- Citizens can create reports freely
CREATE POLICY "Authenticated users can submit reports"
  ON public.scheme_inaccuracy_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Citizens can only inspect their own submitted reports (preventing PII leakage)
CREATE POLICY "Citizens can only view own reports"
  ON public.scheme_inaccuracy_reports FOR SELECT
  USING (auth.uid() = user_id);

-- Only administrators can update report status or resolve tickets
CREATE POLICY "Admins can manage all reports"
  ON public.scheme_inaccuracy_reports FOR ALL
  USING (auth.jwt() ->> 'role' = 'admin');
```

---

## 4. Production Build & Deployment Commands

```bash
# 1. Install dependencies
npm ci

# 2. Run unit and integration tests (40 automated tests)
npm test

# 3. Verify TypeScript types
npm run lint

# 4. Compile frontend and backend bundle
npm run build

# 5. Start production server
npm start
```

---

## 5. Health Check & Monitoring

The Express server exposes a health check endpoint:

```bash
GET /api/health
```

**Response Example:**
```json
{
  "status": "healthy",
  "app": "Bharat Sahayak",
  "version": "1.0.0",
  "uptimeSeconds": 3600,
  "geminiConfigured": true,
  "timestamp": "2026-03-01T12:00:00.000Z"
}
```

---

## 6. Security Guarantees & Non-Government Disclaimers

1. **Zero Fake Submissions:** The application clearly informs citizens that Bharat Sahayak does not disburse funds or directly submit to government servers. Final submissions occur on official `.gov.in` portals or CSCs.
2. **Deterministic Rules:** Statutorily defined rules (age, land limits, BPL requirements) are computed by mathematical TypeScript algorithms (`src/lib/eligibility.ts`). AI never decides or overrides statutory eligibility.
3. **No Biometric Data Collection:** No biometric Aadhaar fingerprints or banking passwords are ever requested or stored. Document readiness is tracked as self-reported verification checkboxes.
