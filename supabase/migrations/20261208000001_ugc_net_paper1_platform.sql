-- ============================================================================
-- Migration: UGC NET Paper 1 Adaptive Platform, Bilingual Notes,
--            Multi-Student Cohorts & Razorpay Subscriptions Layer
-- Backward compatible with Bihar STET 2026 & BPSC TRE 4.0 schemas.
-- ============================================================================

-- 1. Extend Role & Domain Enums
DO $$ BEGIN
    ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'mentor';
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE paper1_archetype_enum AS ENUM (
        'direct_mcq',
        'match_list',
        'assertion_reason',
        'statement_pair',
        'sequence',
        'di_caselet',
        'rc_passage'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE note_layer_enum AS ENUM (
        'layer1_foundation',
        'layer2_worked_example',
        'layer3_rapid_fire'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE background_track_enum AS ENUM (
        'language',
        'polity',
        'tech',
        'commerce',
        'other'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE pace_tier_enum AS ENUM (
        'foundation',
        'steady',
        'sprint'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE quadrant_enum AS ENUM (
        'fast_accurate',
        'slow_accurate',
        'fast_wrong',
        'slow_wrong'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE plan_tier_enum AS ENUM (
        'free',
        'pro_cycle',
        'jrf_cohort',
        'institute_batch'
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 2. Extend Existing Core Tables Additively
ALTER TABLE public.profiles
    ADD COLUMN IF NOT EXISTS active_exam_id UUID REFERENCES public.exams(id) ON DELETE SET NULL;

ALTER TABLE public.questions
    ADD COLUMN IF NOT EXISTS format_archetype paper1_archetype_enum NOT NULL DEFAULT 'direct_mcq',
    ADD COLUMN IF NOT EXISTS passage_group_id UUID,
    ADD COLUMN IF NOT EXISTS stimulus_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    ADD COLUMN IF NOT EXISTS question_text_hi TEXT,
    ADD COLUMN IF NOT EXISTS trap_type TEXT,
    ADD COLUMN IF NOT EXISTS verified_official_key BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS related_topic_ids UUID[] NOT NULL DEFAULT '{}'::uuid[],
    ADD COLUMN IF NOT EXISTS is_free_preview BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.question_options
    ADD COLUMN IF NOT EXISTS option_text_hi TEXT;

ALTER TABLE public.explanations
    ADD COLUMN IF NOT EXISTS content_hi TEXT,
    ADD COLUMN IF NOT EXISTS structured_payload JSONB NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.revision_notes
    ADD COLUMN IF NOT EXISTS note_layer note_layer_enum NOT NULL DEFAULT 'layer1_foundation',
    ADD COLUMN IF NOT EXISTS content_hi TEXT,
    ADD COLUMN IF NOT EXISTS diagram_component TEXT,
    ADD COLUMN IF NOT EXISTS is_free_preview BOOLEAN NOT NULL DEFAULT false;

-- 3. Learner Profiles (Diagnostic, Background Archetype, Curated Order)
CREATE TABLE IF NOT EXISTS public.learner_profiles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    background_track background_track_enum NOT NULL DEFAULT 'other',
    pace_tier pace_tier_enum NOT NULL DEFAULT 'foundation',
    daily_minutes INTEGER NOT NULL DEFAULT 60,
    study_medium TEXT NOT NULL DEFAULT 'both', -- 'en' | 'hi' | 'both'
    diagnostic_completed_at TIMESTAMPTZ,
    diagnostic_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
    curated_unit_order UUID[] NOT NULL DEFAULT '{}'::uuid[],
    weekly_digest JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Per-Student Topic Mastery & Spaced Repetition State
CREATE TABLE IF NOT EXISTS public.user_topic_mastery (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
    attempts_count INTEGER NOT NULL DEFAULT 0,
    correct_count INTEGER NOT NULL DEFAULT 0,
    avg_time_seconds NUMERIC(6,2) NOT NULL DEFAULT 0.00,
    mastery_score NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    quadrant quadrant_enum NOT NULL DEFAULT 'slow_wrong',
    remediation_required BOOLEAN NOT NULL DEFAULT false,
    remediation_note_id UUID REFERENCES public.revision_notes(id) ON DELETE SET NULL,
    last_practiced_at TIMESTAMPTZ,
    next_review_at TIMESTAMPTZ,
    CONSTRAINT uq_user_topic_mastery UNIQUE (user_id, topic_id)
);

-- 5. Coaching / University Multi-Student Cohorts
CREATE TABLE IF NOT EXISTS public.cohorts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mentor_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    invite_code TEXT NOT NULL UNIQUE,
    max_seats INTEGER NOT NULL DEFAULT 50,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.cohort_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cohort_id UUID NOT NULL REFERENCES public.cohorts(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    assigned_rescue_note_id UUID REFERENCES public.revision_notes(id) ON DELETE SET NULL,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_cohort_student UNIQUE (cohort_id, student_id)
);

-- 6. Razorpay Subscriptions & SaaS Entitlements
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan_tier plan_tier_enum NOT NULL DEFAULT 'free',
    provider TEXT NOT NULL DEFAULT 'razorpay',
    provider_order_id TEXT,
    provider_payment_id TEXT UNIQUE,
    amount_inr INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'active', -- 'created' | 'active' | 'expired' | 'cancelled'
    starts_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    expires_at TIMESTAMPTZ,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_questions_passage_group ON public.questions(passage_group_id);
CREATE INDEX IF NOT EXISTS idx_questions_archetype ON public.questions(format_archetype);
CREATE INDEX IF NOT EXISTS idx_questions_verified_key ON public.questions(verified_official_key);
CREATE INDEX IF NOT EXISTS idx_notes_layer ON public.revision_notes(note_layer);
CREATE INDEX IF NOT EXISTS idx_mastery_user_review ON public.user_topic_mastery(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_cohorts_mentor ON public.cohorts(mentor_id);
CREATE INDEX IF NOT EXISTS idx_cohort_members_student ON public.cohort_members(student_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_status ON public.subscriptions(user_id, status);

-- 8. Row Level Security (RLS) Policies
ALTER TABLE public.learner_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_topic_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cohort_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Learner Profiles: Self-manage; Mentor can view cohort students; Admin sees all
CREATE POLICY "Users manage own learner profile" ON public.learner_profiles
    FOR ALL TO authenticated
    USING (
        auth.uid() = user_id
        OR public.get_current_user_role() = 'admin'
        OR EXISTS (
            SELECT 1 FROM public.cohort_members cm
            JOIN public.cohorts c ON c.id = cm.cohort_id
            WHERE cm.student_id = learner_profiles.user_id AND c.mentor_id = auth.uid()
        )
    )
    WITH CHECK (auth.uid() = user_id);

-- Topic Mastery: Student owns; Mentor reads cohort students; Admin reads all
CREATE POLICY "Users manage own topic mastery" ON public.user_topic_mastery
    FOR ALL TO authenticated
    USING (
        auth.uid() = user_id
        OR public.get_current_user_role() = 'admin'
        OR EXISTS (
            SELECT 1 FROM public.cohort_members cm
            JOIN public.cohorts c ON c.id = cm.cohort_id
            WHERE cm.student_id = user_topic_mastery.user_id AND c.mentor_id = auth.uid()
        )
    )
    WITH CHECK (auth.uid() = user_id);

-- Cohorts: Mentor manages own cohorts; Enrolled students can view metadata
CREATE POLICY "Mentors manage own cohorts" ON public.cohorts
    FOR ALL TO authenticated
    USING (
        mentor_id = auth.uid()
        OR public.get_current_user_role() = 'admin'
        OR EXISTS (
            SELECT 1 FROM public.cohort_members cm
            WHERE cm.cohort_id = cohorts.id AND cm.student_id = auth.uid()
        )
    )
    WITH CHECK (
        mentor_id = auth.uid() AND public.get_current_user_role() IN ('mentor', 'admin')
    );

-- Cohort Members: Mentor manages; Students view own membership or join
CREATE POLICY "Mentors and students access cohort members" ON public.cohort_members
    FOR ALL TO authenticated
    USING (
        student_id = auth.uid()
        OR public.get_current_user_role() = 'admin'
        OR EXISTS (
            SELECT 1 FROM public.cohorts c WHERE c.id = cohort_id AND c.mentor_id = auth.uid()
        )
    )
    WITH CHECK (
        student_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM public.cohorts c WHERE c.id = cohort_id AND c.mentor_id = auth.uid()
        )
    );

-- Subscriptions: Users read own; Service/Admin manages writes
CREATE POLICY "Users view own subscriptions" ON public.subscriptions
    FOR SELECT TO authenticated
    USING (auth.uid() = user_id OR public.get_current_user_role() = 'admin');

CREATE POLICY "Admin manages subscriptions" ON public.subscriptions
    FOR ALL TO authenticated
    USING (public.get_current_user_role() = 'admin');

-- 9. Seed Official NTA UGC NET Paper 1 Hierarchy (All 10 Units)
DO $$
DECLARE
    v_exam_id UUID;
    v_paper_id UUID;
BEGIN
    INSERT INTO public.exams (name, slug, description, status)
    VALUES (
        'UGC NET Paper 1',
        'ugc-net',
        'NTA UGC NET/JRF General Paper on Teaching & Research Aptitude (Subject Code 00) — Adaptive Bilingual Preparation.',
        'published'
    )
    ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description
    RETURNING id INTO v_exam_id;

    INSERT INTO public.exam_papers (
        exam_id, name, paper_code, total_marks, duration_minutes, question_count, pattern_metadata, status
    )
    VALUES (
        v_exam_id,
        'Paper 1 (Code 00) - Teaching & Research Aptitude',
        'UGC-NET-P1',
        100,
        60,
        50,
        '{
            "negative_marking": false,
            "marks_per_question": 2.0,
            "exam_window_note": "Combined 180-minute CBT with Paper 2 (no break); recommended 60 mins for Paper 1",
            "qualifying_categories": [
                "Category 1: JRF + Assistant Professor + PhD",
                "Category 2: Assistant Professor + PhD",
                "Category 3: Admission to PhD Only"
            ],
            "units_count": 10
        }'::jsonb,
        'published'
    )
    ON CONFLICT (exam_id, paper_code) DO UPDATE SET name = EXCLUDED.name, pattern_metadata = EXCLUDED.pattern_metadata
    RETURNING id INTO v_paper_id;

    -- 10 Official NTA Paper 1 Units as Subjects
    INSERT INTO public.subjects (exam_paper_id, name, slug, description, sort_order) VALUES
        (v_paper_id, 'Unit I: Teaching Aptitude', 'ugc-unit-1-teaching', 'Teaching levels, learner characteristics, methods, TSS, evaluation & SWAYAM/PRABHA.', 1),
        (v_paper_id, 'Unit II: Research Aptitude', 'ugc-unit-2-research', 'Research methods, positivism/post-positivism, sampling, statistics, thesis styles & UGC plagiarism norms.', 2),
        (v_paper_id, 'Unit III: Comprehension', 'ugc-unit-3-comprehension', 'Timed reading passages testing inference, tone, vocabulary in context, and central argument.', 3),
        (v_paper_id, 'Unit IV: Communication', 'ugc-unit-4-communication', 'Types, semiotics, classroom barriers, classical & modern communication models, mass media & society.', 4),
        (v_paper_id, 'Unit V: Mathematical Reasoning & Aptitude', 'ugc-unit-5-math', 'Number/letter series, coding, fractions, time-distance-work, ratio, percentage, profit-loss & SI/CI.', 5),
        (v_paper_id, 'Unit VI: Logical Reasoning', 'ugc-unit-6-logic', 'Categorical propositions, Square of Opposition, mood/figure, Western fallacies & Indian Logic (Pramana/Anumana/Hetvabhasa).', 6),
        (v_paper_id, 'Unit VII: Data Interpretation', 'ugc-unit-7-di', 'Missing-data tables, bar/pie/line charts, percentage change, ratio growth & speed-approximation.', 7),
        (v_paper_id, 'Unit VIII: ICT', 'ugc-unit-8-ict', 'Memory hierarchy, number base conversions, networking, email protocols, security, digital initiatives & e-Governance.', 8),
        (v_paper_id, 'Unit IX: People, Development & Environment', 'ugc-unit-9-environment', 'MDGs/SDGs, CPCB NAQI pollutants, water/noise/waste, Kyoto/Paris/Montreal/CBD, NAPCC & Indian environmental laws.', 9),
        (v_paper_id, 'Unit X: Higher Education System', 'ugc-unit-10-higher-ed', 'Ancient Indian learning, pre/post-independence commissions, regulatory bodies (UGC/NAAC/NMC/AICTE), NEP 2020 & NIRF.', 10)
    ON CONFLICT (exam_paper_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, sort_order = EXCLUDED.sort_order;
END $$;
