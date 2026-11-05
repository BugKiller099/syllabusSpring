-- ========================================================
-- SyllabusSpring: Initial PostgreSQL Relational Schema
-- Covers all core entities, audit trails, and RLS policies
-- ========================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Custom Types & Enums
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('student', 'editor', 'reviewer', 'admin');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE entity_status AS ENUM ('draft', 'pending_review', 'approved', 'published', 'archived');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE question_origin_type AS ENUM ('authentic_pyq', 'pyq_style', 'original_practice');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE question_format AS ENUM ('single_choice', 'multiple_choice');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE difficulty_level AS ENUM ('easy', 'medium', 'hard');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE error_category_type AS ENUM ('conceptual', 'application', 'calculation', 'misread', 'guessing', 'other');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE test_type_enum AS ENUM ('topic_quiz', 'chapter_quiz', 'full_length', 'custom_practice');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE attempt_status_enum AS ENUM ('in_progress', 'submitted', 'abandoned');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE syllabus_status_enum AS ENUM ('not_started', 'in_progress', 'completed');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE review_decision_enum AS ENUM ('approved', 'rejected', 'revision_requested');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 1. Profiles Table (Linked to Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL DEFAULT '',
    role user_role NOT NULL DEFAULT 'student',
    preferred_language TEXT NOT NULL DEFAULT 'en',
    daily_goal INTEGER NOT NULL DEFAULT 30, -- target minutes per day
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Exams Table
CREATE TABLE IF NOT EXISTS public.exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    status entity_status NOT NULL DEFAULT 'published',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Exam Papers Table
CREATE TABLE IF NOT EXISTS public.exam_papers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    paper_code TEXT NOT NULL,
    total_marks INTEGER NOT NULL DEFAULT 150,
    duration_minutes INTEGER NOT NULL DEFAULT 150,
    question_count INTEGER NOT NULL DEFAULT 150,
    pattern_metadata JSONB DEFAULT '{}'::jsonb,
    status entity_status NOT NULL DEFAULT 'published',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_paper_exam_code UNIQUE (exam_id, paper_code)
);

-- 4. Subjects Table
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_paper_id UUID NOT NULL REFERENCES public.exam_papers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_subject_paper_slug UNIQUE (exam_paper_id, slug)
);

-- 5. Chapters Table
CREATE TABLE IF NOT EXISTS public.chapters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    status entity_status NOT NULL DEFAULT 'published',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_chapter_subject_slug UNIQUE (subject_id, slug)
);

-- 6. Topics Table
CREATE TABLE IF NOT EXISTS public.topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    status entity_status NOT NULL DEFAULT 'published',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_topic_chapter_slug UNIQUE (chapter_id, slug)
);

-- 7. Revision Notes Table
CREATE TABLE IF NOT EXISTS public.revision_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL, -- structured markdown
    version INTEGER NOT NULL DEFAULT 1,
    status entity_status NOT NULL DEFAULT 'draft',
    generation_method TEXT NOT NULL DEFAULT 'manual', -- 'manual', 'ai_gemini', etc.
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 8. Questions Table
CREATE TABLE IF NOT EXISTS public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE RESTRICT,
    question_text TEXT NOT NULL,
    question_type question_format NOT NULL DEFAULT 'single_choice',
    question_origin question_origin_type NOT NULL DEFAULT 'original_practice',
    difficulty difficulty_level NOT NULL DEFAULT 'medium',
    marks NUMERIC(4,2) NOT NULL DEFAULT 1.00,
    negative_marks NUMERIC(4,2) NOT NULL DEFAULT 0.00,
    status entity_status NOT NULL DEFAULT 'draft',
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 9. Question Options Table
CREATE TABLE IF NOT EXISTS public.question_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    option_text TEXT NOT NULL,
    option_key TEXT NOT NULL, -- 'A', 'B', 'C', 'D'
    is_correct BOOLEAN NOT NULL DEFAULT false,
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT uq_question_option_key UNIQUE (question_id, option_key)
);

-- 10. Question Sources Table (for authentic PYQs provenance)
CREATE TABLE IF NOT EXISTS public.question_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    exam_name TEXT NOT NULL,
    year INTEGER NOT NULL,
    paper TEXT,
    original_question_number INTEGER,
    page_number INTEGER,
    source_title TEXT,
    source_url TEXT,
    source_type TEXT DEFAULT 'official_paper', -- 'official_paper', 'answer_key', etc.
    attribution_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_question_source UNIQUE (question_id, exam_name, year, original_question_number)
);

-- 11. Explanations Table
CREATE TABLE IF NOT EXISTS public.explanations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    version INTEGER NOT NULL DEFAULT 1,
    generation_method TEXT NOT NULL DEFAULT 'manual',
    status entity_status NOT NULL DEFAULT 'draft',
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 12. Tests Table
CREATE TABLE IF NOT EXISTS public.tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    test_type test_type_enum NOT NULL DEFAULT 'chapter_quiz',
    exam_paper_id UUID NOT NULL REFERENCES public.exam_papers(id) ON DELETE CASCADE,
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    total_marks NUMERIC(6,2) NOT NULL DEFAULT 30.00,
    status entity_status NOT NULL DEFAULT 'published',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 13. Test Questions Mapping Table
CREATE TABLE IF NOT EXISTS public.test_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE RESTRICT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    marks NUMERIC(4,2) NOT NULL DEFAULT 1.00,
    CONSTRAINT uq_test_question UNIQUE (test_id, question_id)
);

-- 14. Test Attempts Table
CREATE TABLE IF NOT EXISTS public.test_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES public.tests(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    submitted_at TIMESTAMPTZ,
    score NUMERIC(6,2) DEFAULT 0.00,
    status attempt_status_enum NOT NULL DEFAULT 'in_progress',
    time_taken_seconds INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 15. Test Responses Table
CREATE TABLE IF NOT EXISTS public.test_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    attempt_id UUID NOT NULL REFERENCES public.test_attempts(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE RESTRICT,
    selected_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
    is_correct BOOLEAN DEFAULT false,
    marks_awarded NUMERIC(4,2) DEFAULT 0.00,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT uq_attempt_question_response UNIQUE (attempt_id, question_id)
);

-- 16. Bookmarks Table
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_user_question_bookmark UNIQUE (user_id, question_id)
);

-- 17. Mistake Notebook Table
CREATE TABLE IF NOT EXISTS public.mistake_notebook (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    error_category error_category_type NOT NULL DEFAULT 'conceptual',
    personal_note TEXT,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_user_question_mistake UNIQUE (user_id, question_id)
);

-- 18. Syllabus Progress Table
CREATE TABLE IF NOT EXISTS public.syllabus_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
    status syllabus_status_enum NOT NULL DEFAULT 'not_started',
    completed_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_user_topic_progress UNIQUE (user_id, topic_id)
);

-- 19. Study Sessions Table
CREATE TABLE IF NOT EXISTS public.study_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
    started_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    ended_at TIMESTAMPTZ,
    duration_seconds INTEGER NOT NULL DEFAULT 0
);

-- 20. Content Reviews Table (Audit Trail)
CREATE TABLE IF NOT EXISTS public.content_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_type TEXT NOT NULL, -- 'revision_note', 'explanation', 'question'
    content_id UUID NOT NULL,
    reviewer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    decision review_decision_enum NOT NULL,
    comments TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 21. Content Imports Table
CREATE TABLE IF NOT EXISTS public.content_imports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    import_type TEXT NOT NULL DEFAULT 'csv',
    status TEXT NOT NULL DEFAULT 'pending',
    uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    summary JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ========================================================
-- INDEXES FOR PERFORMANCE
-- ========================================================
CREATE INDEX IF NOT EXISTS idx_papers_exam_id ON public.exam_papers(exam_id);
CREATE INDEX IF NOT EXISTS idx_subjects_paper_id ON public.subjects(exam_paper_id);
CREATE INDEX IF NOT EXISTS idx_chapters_subject_id ON public.chapters(subject_id);
CREATE INDEX IF NOT EXISTS idx_topics_chapter_id ON public.topics(chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON public.questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_origin ON public.questions(question_origin);
CREATE INDEX IF NOT EXISTS idx_questions_status ON public.questions(status);
CREATE INDEX IF NOT EXISTS idx_question_sources_year ON public.question_sources(year);
CREATE INDEX IF NOT EXISTS idx_question_options_qid ON public.question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_notes_topic_id ON public.revision_notes(topic_id);
CREATE INDEX IF NOT EXISTS idx_explanations_qid ON public.explanations(question_id);
CREATE INDEX IF NOT EXISTS idx_test_attempts_uid ON public.test_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_test_responses_attempt ON public.test_responses(attempt_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_mistakes_user ON public.mistake_notebook(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user ON public.syllabus_progress(user_id);

-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.revision_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mistake_notebook ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.syllabus_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_imports ENABLE ROW LEVEL SECURITY;

-- Helper function: Get Current User Role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS user_role AS $$
    SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Profiles: Anyone authenticated can read their own profile; admins can read all
CREATE POLICY "Users can read own profile" ON public.profiles
    FOR SELECT TO authenticated USING (auth.uid() = id OR public.get_current_user_role() = 'admin');

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE TO authenticated USING (auth.uid() = id);

-- Exams & Syllabus: Public/Students can read published content; Staff can read/write all
CREATE POLICY "Anyone can view published exams" ON public.exams
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff can manage exams" ON public.exams
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Anyone can view published papers" ON public.exam_papers
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff can manage papers" ON public.exam_papers
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Anyone can view subjects" ON public.subjects
    FOR SELECT USING (true);

CREATE POLICY "Staff can manage subjects" ON public.subjects
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Anyone can view published chapters" ON public.chapters
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff can manage chapters" ON public.chapters
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Anyone can view published topics" ON public.topics
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff can manage topics" ON public.topics
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

-- Revision Notes: Students only see published notes; staff see drafts and pending review
CREATE POLICY "Students view published notes" ON public.revision_notes
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Editors insert notes" ON public.revision_notes
    FOR INSERT TO authenticated WITH CHECK (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Staff update notes" ON public.revision_notes
    FOR UPDATE TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

-- Questions & Options: Published questions accessible to all; Staff manage
CREATE POLICY "Students view published questions" ON public.questions
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff manage questions" ON public.questions
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Students view question options" ON public.question_options
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.questions q WHERE q.id = question_id AND (q.status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'))
    ));

CREATE POLICY "Staff manage question options" ON public.question_options
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Students view question sources" ON public.question_sources
    FOR SELECT USING (true);

CREATE POLICY "Staff manage question sources" ON public.question_sources
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Students view published explanations" ON public.explanations
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff manage explanations" ON public.explanations
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

-- Tests & Attempts: Tests are viewable; Attempts are strictly user-scoped
CREATE POLICY "Students view published tests" ON public.tests
    FOR SELECT USING (status = 'published' OR public.get_current_user_role() IN ('admin', 'editor', 'reviewer'));

CREATE POLICY "Staff manage tests" ON public.tests
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Anyone view test questions" ON public.test_questions
    FOR SELECT USING (true);

CREATE POLICY "Staff manage test questions" ON public.test_questions
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

CREATE POLICY "Users manage own test attempts" ON public.test_attempts
    FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own test responses" ON public.test_responses
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.test_attempts a WHERE a.id = attempt_id AND a.user_id = auth.uid())
    ) WITH CHECK (
        EXISTS (SELECT 1 FROM public.test_attempts a WHERE a.id = attempt_id AND a.user_id = auth.uid())
    );

-- Student Personal Records: Bookmarks, Mistakes, Progress, Sessions
CREATE POLICY "Users manage own bookmarks" ON public.bookmarks
    FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own mistakes" ON public.mistake_notebook
    FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own progress" ON public.syllabus_progress
    FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own sessions" ON public.study_sessions
    FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Staff Reviews & Imports
CREATE POLICY "Reviewers manage content reviews" ON public.content_reviews
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'reviewer'));

CREATE POLICY "Staff manage content imports" ON public.content_imports
    FOR ALL TO authenticated USING (public.get_current_user_role() IN ('admin', 'editor'));

-- Trigger: Automatically create profile on new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, role)
    VALUES (new.id, COALESCE(new.raw_user_meta_data->>'full_name', ''), 'student');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

