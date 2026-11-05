-- ========================================================
-- Migration: Add Paper I and Structure
-- ========================================================

DO $$
DECLARE
    v_exam_id UUID;
    v_paper1_id UUID;
    v_paper2_id UUID;
    v_sub_p1_math UUID;
    v_chap_p1_math UUID;
    v_top_p1_quad UUID;
    v_top_p1_sim UUID;
BEGIN
    -- 1. Get Exam ID
    SELECT id INTO v_exam_id FROM public.exams WHERE slug = 'bihar-stet-2026' LIMIT 1;

    -- 2. Add Paper I
    INSERT INTO public.exam_papers (
        exam_id, name, paper_code, total_marks, duration_minutes, question_count, pattern_metadata, status
    )
    VALUES (
        v_exam_id,
        'Paper I - Secondary (Classes 9-10)',
        'STET-2026-P1-GEN',
        150,
        150,
        150,
        '{
            "negative_marking": false,
            "marks_per_question": 1.0,
            "sections": [
                {"name": "Discipline Subject (Mathematics & Science)", "marks": 100, "questions": 100},
                {"name": "Art of Teaching & Other Skills", "marks": 50, "questions": 50}
            ]
        }'::jsonb,
        'published'
    )
    ON CONFLICT (exam_id, paper_code) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_paper1_id;

    -- 3. Paper I Subject & Chapter
    INSERT INTO public.subjects (exam_paper_id, name, slug, description, sort_order)
    VALUES (v_paper1_id, 'Secondary Mathematics', 'secondary-math', 'Secondary school mathematics curriculum for Classes 9-10 (100 Marks)', 1)
    ON CONFLICT (exam_paper_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_sub_p1_math;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_p1_math, 'Algebra & Geometry (Secondary)', 'secondary-algebra-geometry', 'Quadratic equations, polynomials, triangles, similarity, and coordinate geometry', 1, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_chap_p1_math;

    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_p1_math, 'Quadratic Equations & Polynomials', 'algebra-quadratic-equations', 'Roots of quadratic equations, discriminants, and factor theorem', 1, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_p1_quad;

    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_p1_math, 'Similarity of Triangles & Geometry', 'similarity-geometry-triangles', 'Thales theorem, criteria of similarity, ratio of areas of similar triangles', 2, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_p1_sim;

END $$;
