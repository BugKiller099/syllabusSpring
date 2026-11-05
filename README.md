# SyllabusSpring — Free, Chapter-Wise Exam Preparation Platform

SyllabusSpring is a responsive, chapter-first exam preparation web application built initially for **Bihar STET 2026 (Paper II: Computer Science & Art of Teaching / Other Skills)** and architected for extensibility to other teacher eligibility and competitive examinations without rewriting application code.

The platform is **100% free** with zero paywalls, subscriptions, or payment gateways.

---

## 🌟 Key Architecture & Highlights

1. **Chapter-First Study Workflow:**
   $$\text{Exam} \longrightarrow \text{Paper} \longrightarrow \text{Subject} \longrightarrow \text{Chapter} \longrightarrow \text{Topic} \longrightarrow \text{Notes} \longrightarrow \text{PYQs} \longrightarrow \text{Practice} \longrightarrow \text{Mistakes} \longrightarrow \text{Progress}$$
2. **Strict Question Provenance:**
   - **Authentic PYQs:** Official past BSEB questions tagged with year, paper, question number, and verified source notes.
   - **PYQ-Style Practice:** Practice problems styled after official past patterns, clearly distinguished from authentic items.
   - **Original Practice:** Newly created practice questions.
   - *Never labels AI-generated questions as authentic past questions.*
3. **Human-in-the-Loop Content Governance:**
   - AI drafts revision notes and explanations using the Gemini API abstraction.
   - Every AI draft is staged into the **Human Review Queue** (`status: pending_review`).
   - Zero AI-generated items reach students without explicit human reviewer approval.
4. **CBT Practice & Test Engine:**
   - Simulated Computer-Based Test (CBT) matching the Bihar STET marking scheme (+1.00 for correct, 0.00 negative).
   - Question palette (Answered, Not Answered, Marked for Review, Not Visited), countdown timer, response clearing, and post-submission detailed review.
5. **Mistake Notebook:**
   - 6-category error tagging: *Conceptual*, *Application*, *Calculation*, *Misread*, *Guessing*, *Other*.
   - Personal student notes and targeted re-attempt queue.
6. **Real Database-Driven Analytics:**
   - Objective accuracy calculations, time tracking, topic checklist completion, and explainable weak-topic suggestions.

---

## 🛠️ Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript with strict type checking
- **Styling:** Tailwind CSS & shadcn/ui design system
- **Database & Auth:** Supabase (PostgreSQL with Row Level Security & Storage)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Validation:** Zod & React Hook Form
- **AI Engine:** Google Gemini API (Server-Side Provider Abstraction)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js $\ge 20$ (Recommended: Node 22 or 24)
- npm $\ge 10$

### 2. Installation
```bash
# Clone the repository
git clone <repo-url>
cd Private_Quiz

# Install dependencies
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env.local` and add your credentials:
```bash
cp .env.example .env.local
```

Required environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key
GEMINI_API_KEY=your-gemini-api-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
*(Note: SyllabusSpring includes a built-in verified mock provider so that all pages and tests work out of the box even before connecting your Supabase instance).*

### 4. Database Migrations (PostgreSQL / Supabase)
Apply the migration files in `supabase/migrations/` in order:
1. `20261103000001_initial_schema.sql` (Creates all 20 tables, enums, indexes, and RLS security policies)
2. `20261103000002_seed_bihar_stet.sql` (Seeds verified Bihar STET 2026 Paper II structure, chapters, notes, and authentic PYQs)

You can run them directly in the Supabase SQL Editor or using the Supabase CLI:
```bash
npx supabase db push
```

### 5. Run the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Run Automated Tests
```bash
node --test tests/core-functionality.test.mjs
```

---

## 📂 Project Structure

```
├── supabase/
│   └── migrations/
│       ├── 20261103000001_initial_schema.sql    # Relational schema & RLS policies
│       └── 20261103000002_seed_bihar_stet.sql    # Seed data for Bihar STET 2026
├── src/
│   ├── app/
│   │   ├── page.tsx                             # Landing page
│   │   ├── dashboard/page.tsx                   # Student dashboard
│   │   ├── exams/page.tsx                       # Exam catalog
│   │   ├── exams/[examSlug]/                    # Syllabus Explorer
│   │   ├── chapters/[chapterSlug]/              # 5-Tab Chapter Workspace
│   │   ├── pyq-explorer/page.tsx                # Filterable PYQ explorer
│   │   ├── practice/page.tsx                    # Practice & Test series
│   │   ├── tests/[testId]/                      # Full CBT test runner & review
│   │   ├── mistakes/page.tsx                    # Mistake notebook
│   │   ├── bookmarks/page.tsx                   # Saved questions
│   │   ├── analytics/page.tsx                   # Analytics with Recharts
│   │   ├── admin/                               # Admin CMS
│   │   │   ├── page.tsx                         # Admin overview
│   │   │   ├── review-queue/                    # Human-in-the-loop review
│   │   │   ├── questions/                       # Question bank & AI generator
│   │   │   ├── imports/                         # CSV/Excel bulk ingestion
│   │   │   └── users/                           # User roles & permissions
│   ├── components/
│   │   ├── navigation/                          # Navbar, StudentSidebar, AdminSidebar
│   │   ├── questions/                           # QuestionCard
│   │   └── ui/                                  # Button, Card, Badge, Progress
│   ├── lib/
│   │   ├── ai/aiService.ts                      # AI generation abstraction
│   │   ├── services/contentService.ts           # Unified data service
│   │   ├── services/mockData.ts                 # Verified Bihar STET dataset
│   │   └── supabase/                            # Client, server, admin clients
│   └── types/database.ts                        # TypeScript schema interfaces
└── tests/
    └── core-functionality.test.mjs              # Test suite for scoring & governance
```

---

## 🔒 Security & Access Control

- **Row Level Security (RLS):** All student test attempts, mistakes, bookmarks, and sessions are strictly scoped to `auth.uid() = user_id`.
- **Role Isolation:** `editor`, `reviewer`, and `admin` roles control access to draft generation and review workflows.
- **Answer Masking:** In CBT exam mode, answer keys and explanations are masked until the student completes and submits the test.
