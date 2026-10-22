# 🇮🇳 Bharat Sahayak — Civic-Tech Welfare Delivery Companion

> "Don't just find a scheme. Know what to do next."

Bharat Sahayak is a production-grade, citizen-centric action platform designed to guide Indian citizens from discovering government schemes to verifying eligibility, preparing required documents, following a 5-step action plan, and tracking their applications.

---

## 🌟 Core Value Proposition & Principles

1. **Deterministic Eligibility Engine**: Real-time programmatic rule evaluation. Missing profile parameters yield `potentially_eligible` rather than false negative rejections.
2. **5-Step Action Journey**:
   - Step 1: Check Eligibility
   - Step 2: Prepare Documents
   - Step 3: Review Application Instructions
   - Step 4: Open Official Application Portal
   - Step 5: Update Application Tracker
3. **Citizen-Controlled Application Tracker**: No automatic phantom applications. Applications are explicitly created, updated, and tracked by the citizen.
4. **AI Sahayak (Gemini Powered)**: Grounded guidance assistant with deterministic fallback. AI is strictly informative and never overrides the deterministic eligibility engine or invents schemes/deadlines.
5. **Full Privacy & Security**: User data, documents, action plans, and tracker records are strictly protected with PostgreSQL Row Level Security (RLS) policies.
6. **Bilingual & Accessible**: Full English & Hindi (हिंदी) support, responsive across mobile (375px), tablet, and desktop viewports, with persistent Light & Dark mode.

---

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite
- **Backend**: Node.js, Express, tsx
- **Database & Auth**: Supabase (PostgreSQL 15 with Row Level Security and Auth triggers)
- **AI Intelligence**: Google Gemini API (`gemini-3.1-flash-lite`, with fallback to `gemini-3.8-flash` and deterministic context grounding)
- **State Management & i18n**: Custom reactive contexts for theme, language, and user sessions

---

## 🏛 Supported Government Schemes (Seed Data)

1. **PM-KISAN** — Pradhan Mantri Kisan Samman Nidhi (Ministry of Agriculture & Farmers Welfare)
2. **PM-JAY** — Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (Ministry of Health & Family Welfare)
3. **CSSS** — Central Sector Scheme of Scholarship for College and University Students (Ministry of Education)
4. **PM-SVANidhi** — PM Street Vendor's AtmaNirbhar Nidhi (Ministry of Housing & Urban Affairs)
5. **PMUY** — Pradhan Mantri Ujjwala Yojana 2.0 (Ministry of Petroleum & Natural Gas)
6. **SSA** — Sukanya Samriddhi Account / Beti Bachao Beti Padhao (Ministry of Finance / Dept. of Posts)
7. **PMAY-G** — Pradhan Mantri Awaas Yojana - Gramin (Ministry of Rural Development)
8. **APY** — Atal Pension Yojana (Ministry of Finance / PFRDA)
9. **PMMY** — Pradhan Mantri MUDRA Yojana (Ministry of Finance / DFS)

All 9 schemes include 31 linked mandatory and supporting scheme documents with procurement guidance.

---

## 🔐 Environment Variables Setup

Configure the following variables in your environment or `.env.local`:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key

# Server-side Gemini API Key (never exposed to client)
GEMINI_API_KEY=your-gemini-api-key
PORT=3000
```

---

## 🗄 Database Migration & Seed

The database schema and seed data are located in `supabase/`:

- `supabase/migrations/20260920000000_bharat_sahayak_schema.sql` (Creates tables: `profiles`, `user_roles`, `schemes`, `scheme_documents`, `user_documents`, `action_plan_items`, `applications`, `chat_history`, `notifications`, sets up RLS policies and auth trigger `handle_new_user()`)
- `supabase/seed.sql` (Seeds all 9 schemes and 31 scheme documents with bilingual descriptions and structured eligibility JSON rules)

---

## 🚀 Development & Build Commands

```bash
# Install dependencies
npm install

# Start development server (serves frontend + Express API proxy on port 3000)
npm run dev

# Run type check and linting
npm run lint

# Run automated tests (deterministic eligibility test suite)
npm test

# Build for production
npm run build
```

---

## 🛡 Security & Privacy Architecture

- **Row Level Security (RLS)**: Public tables (`schemes`, `scheme_documents`) are readable by anyone. User data tables (`profiles`, `user_documents`, `action_plan_items`, `applications`, `chat_history`, `notifications`) are restricted strictly to `auth.uid() = user_id`.
- **Server-Side API Keys**: Gemini API requests are proxied via server endpoint `/api/chat`. No AI keys or service-role keys are bundled in client assets.
- **Statutory Non-Government Civic Notice**: Bharat Sahayak is an autonomous citizen-assistance utility. It does not issue government identity cards, collect application processing fees, or submit applications on behalf of ministries. Official portals remain the sole final authority.
