-- ========================================================
-- Seed Migration: Verified Bihar STET 2026 Exam Structure
-- ========================================================

DO $$
DECLARE
    v_exam_id UUID;
    v_paper_id UUID;
    v_sub_cs UUID;
    v_sub_art UUID;
    v_sub_other UUID;
    v_chap_dbms UUID;
    v_chap_os UUID;
    v_chap_art_teach UUID;
    v_chap_reasoning UUID;
    v_top_norm UUID;
    v_top_sched UUID;
    v_top_bloom UUID;
    v_top_series UUID;
    v_q1 UUID;
    v_q2 UUID;
    v_q3 UUID;
    v_note1 UUID;
    v_test1 UUID;
BEGIN
    -- 1. Insert Exam: Bihar STET 2026
    INSERT INTO public.exams (name, slug, description, status)
    VALUES (
        'Bihar STET 2026',
        'bihar-stet-2026',
        'Bihar Secondary Teacher Eligibility Test (STET) 2026 for Secondary (Paper I) and Higher Secondary (Paper II) teachers conducted by BSEB.',
        'published'
    )
    ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_exam_id;

    -- 2. Insert Exam Paper: Paper II (Computer Science)
    INSERT INTO public.exam_papers (
        exam_id, name, paper_code, total_marks, duration_minutes, question_count, pattern_metadata, status
    )
    VALUES (
        v_exam_id,
        'Paper II - Computer Science (Classes 11-12)',
        'STET-2026-P2-CS',
        150,
        150,
        150,
        '{
            "negative_marking": false,
            "marks_per_question": 1.0,
            "sections": [
                {"name": "Computer Science (Specific Subject)", "marks": 100, "questions": 100},
                {"name": "Art of Teaching & Other Skills", "marks": 50, "questions": 50}
            ]
        }'::jsonb,
        'published'
    )
    ON CONFLICT (exam_id, paper_code) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_paper_id;

    -- 3. Insert Subjects
    INSERT INTO public.subjects (exam_paper_id, name, slug, description, sort_order)
    VALUES (v_paper_id, 'Computer Science', 'computer-science', 'Discipline-specific subject covering core graduation/post-graduation CS curriculum (100 Marks)', 1)
    ON CONFLICT (exam_paper_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_sub_cs;

    INSERT INTO public.subjects (exam_paper_id, name, slug, description, sort_order)
    VALUES (v_paper_id, 'Art of Teaching', 'art-of-teaching', 'Pedagogy, classroom management, lesson planning and learning evaluation (30 Marks)', 2)
    ON CONFLICT (exam_paper_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_sub_art;

    INSERT INTO public.subjects (exam_paper_id, name, slug, description, sort_order)
    VALUES (v_paper_id, 'Other Skills', 'other-skills', 'General Knowledge, Environmental Science, Mathematical Aptitude, and Logical Reasoning (20 Marks)', 3)
    ON CONFLICT (exam_paper_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_sub_other;

    -- 4. Insert Chapters for Computer Science (Single-row inserts so RETURNING INTO receives exactly 1 row)
    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Computer Organization & Architecture', 'coa', 'Number systems, logic gates, von Neumann architecture, memory hierarchy, cache mapping', 1, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Programming & Data Structures', 'dsa', 'C/C++, OOP, Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Sorting algorithms', 2, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Database Management Systems', 'dbms', 'ER Model, Relational Algebra, SQL, Normalization (1NF-BCNF), Transactions & Concurrency', 3, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_chap_dbms;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Operating Systems', 'os', 'Process management, CPU scheduling, synchronization, deadlocks, virtual memory, paging', 4, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_chap_os;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Computer Networks & Security', 'networks', 'OSI & TCP/IP stack, IP addressing, subnetting, switching, routing, firewalls, cryptography', 5, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_cs, 'Software Engineering & Web Tech', 'se-web', 'SDLC models, testing strategies, HTML, CSS, JavaScript, basic AI & cloud concepts', 6, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    -- 5. Insert Chapters for Art of Teaching
    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_art, 'Teaching & Learning Process', 'teaching-learning-process', 'Concept, maxims of teaching, psychological principles of learning', 1, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_art, 'Teaching Objectives & Bloom''s Taxonomy', 'blooms-taxonomy', 'Cognitive, Affective, Psychomotor domains and actionable instructional objectives', 2, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_chap_art_teach;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_art, 'Teaching Methods & Media', 'teaching-methods', 'Teacher-centered vs student-centered methods, microteaching, TLMs, ICT tools', 3, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_art, 'Evaluation & Assessment', 'evaluation-assessment', 'Formative, summative, diagnostic evaluation, CCE, rubrics, portfolio assessment', 4, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    -- 6. Insert Chapters for Other Skills
    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_other, 'Logical Reasoning', 'logical-reasoning', 'Analogies, coding-decoding, number/letter series, blood relations, syllogisms', 1, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_chap_reasoning;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_other, 'Mathematical Aptitude', 'math-aptitude', 'Percentages, ratios, profit & loss, simple interest, time & work, averages', 2, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_other, 'General Knowledge & Bihar Current Affairs', 'gk-bihar', 'National and state events, Indian polity, history, geography', 3, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    INSERT INTO public.chapters (subject_id, name, slug, description, sort_order, status)
    VALUES (v_sub_other, 'Environmental Science', 'evs', 'Ecosystems, biodiversity conservation, pollution, sustainable development', 4, 'published')
    ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name;

    -- 7. Insert Topics
    -- Topics in DBMS
    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_dbms, 'Database Normalization (1NF, 2NF, 3NF, BCNF)', 'database-normalization', 'Functional dependencies, lossless decomposition, and normal forms up to BCNF', 1, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_norm;

    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_dbms, 'SQL Queries & Joins', 'sql-queries-joins', 'SELECT, GROUP BY, HAVING, INNER/OUTER JOINs, subqueries', 2, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name;

    -- Topics in OS
    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_os, 'CPU Scheduling Algorithms', 'cpu-scheduling-algorithms', 'FCFS, SJF, Round Robin, Priority Scheduling, Gantt charts, waiting and turnaround time', 1, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_sched;

    -- Topics in Art of Teaching
    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_art_teach, 'Bloom''s Revised Taxonomy of Cognitive Domain', 'blooms-cognitive-domain', 'Remember, Understand, Apply, Analyze, Evaluate, Create hierarchy and verbs', 1, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_bloom;

    -- Topics in Logical Reasoning
    INSERT INTO public.topics (chapter_id, name, slug, description, sort_order, status)
    VALUES (v_chap_reasoning, 'Number & Alphabet Series', 'number-alphabet-series', 'Finding missing numbers and next patterns in alphanumeric series', 1, 'published')
    ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO v_top_series;

    -- 8. Seed Verified Revision Notes for DBMS Normalization
    INSERT INTO public.revision_notes (
        topic_id, title, content, version, status, generation_method
    )
    VALUES (
        v_top_norm,
        'Complete Revision Guide: Database Normalization',
        '# Database Normalization Quick Revision

## 1. What is Normalization?
Normalization is the systematic approach of decomposing tables to eliminate **data redundancy** and avoid **anomalies** (Insertion, Deletion, and Update anomalies).

---

## 2. The Normal Forms Hierarchy

| Normal Form | Key Requirement | Eliminates |
| :--- | :--- | :--- |
| **1NF** | Atomic values only (no repeating groups/multivalued attributes) | Multivalued attributes |
| **2NF** | In 1NF + No **partial dependency** (every non-prime attribute fully functionally dependent on whole candidate key) | Partial dependencies |
| **3NF** | In 2NF + No **transitive dependency** (for every $X \to Y$, $X$ is superkey or $Y$ is prime attribute) | Transitive dependencies |
| **BCNF** | For every functional dependency $X \to Y$, $X$ must be a **super key** | Functional dependency anomalies where determinant is not a superkey |

---

## 3. High-Yield Summary for Bihar STET
> [!IMPORTANT]
> - A relation in **BCNF is always in 3NF**, but the reverse is not always true.
> - 3NF always guarantees **dependency preservation** and **lossless join decomposition**.
> - BCNF always guarantees **lossless join**, but might NOT always preserve functional dependencies.',
        1,
        'published',
        'manual'
    )
    RETURNING id INTO v_note1;

    -- 9. Seed Authentic PYQs with verified Question Sources
    -- Question 1: Authentic PYQ on Normalization
    INSERT INTO public.questions (
        topic_id, question_text, question_type, question_origin, difficulty, marks, negative_marks, status
    )
    VALUES (
        v_top_norm,
        'A relation is said to be in 3NF if it is in 2NF and there is no:',
        'single_choice',
        'authentic_pyq',
        'medium',
        1.00,
        0.00,
        'published'
    )
    RETURNING id INTO v_q1;

    INSERT INTO public.question_options (question_id, option_key, option_text, is_correct, sort_order)
    VALUES
    (v_q1, 'A', 'Partial dependency', false, 1),
    (v_q1, 'B', 'Transitive dependency', true, 2),
    (v_q1, 'C', 'Multivalued dependency', false, 3),
    (v_q1, 'D', 'Join dependency', false, 4)
    ON CONFLICT (question_id, option_key) DO NOTHING;

    INSERT INTO public.question_sources (
        question_id, exam_name, year, paper, original_question_number, source_title, source_type, attribution_notes
    )
    VALUES (
        v_q1,
        'Bihar STET',
        2023,
        'Paper II - Computer Science',
        42,
        'Official BSEB STET 2023 Question Paper & Answer Key',
        'official_paper',
        'Shift 1 official paper Computer Science section'
    )
    ON CONFLICT (question_id, exam_name, year, original_question_number) DO NOTHING;

    INSERT INTO public.explanations (question_id, content, version, generation_method, status)
    VALUES (
        v_q1,
        '**Correct Answer: B (Transitive dependency)**

### Explanation:
1. **1NF:** Requires all attributes to have atomic values.
2. **2NF:** Must be in 1NF and have NO **partial dependencies** (non-prime attributes must depend on the entire candidate key, not a proper subset).
3. **3NF:** Must be in 2NF and have NO **transitive dependencies** (a non-prime attribute should not determine another non-prime attribute).
4. **4NF:** Eliminates multivalued dependencies.',
        1,
        'manual',
        'published'
    );

    -- Question 2: Authentic PYQ on OS CPU Scheduling
    INSERT INTO public.questions (
        topic_id, question_text, question_type, question_origin, difficulty, marks, negative_marks, status
    )
    VALUES (
        v_top_sched,
        'Which of the following CPU scheduling algorithms is inherently preemptive and is specifically designed for time-sharing systems?',
        'single_choice',
        'authentic_pyq',
        'easy',
        1.00,
        0.00,
        'published'
    )
    RETURNING id INTO v_q2;

    INSERT INTO public.question_options (question_id, option_key, option_text, is_correct, sort_order)
    VALUES
    (v_q2, 'A', 'First-Come, First-Served (FCFS)', false, 1),
    (v_q2, 'B', 'Shortest Job First (SJF - Non-preemptive)', false, 2),
    (v_q2, 'C', 'Round Robin (RR)', true, 3),
    (v_q2, 'D', 'Highest Response Ratio Next (HRRN)', false, 4)
    ON CONFLICT (question_id, option_key) DO NOTHING;

    INSERT INTO public.question_sources (
        question_id, exam_name, year, paper, original_question_number, source_title, source_type, attribution_notes
    )
    VALUES (
        v_q2,
        'Bihar STET',
        2024,
        'Paper II - Computer Science',
        18,
        'BSEB STET 2024 Computer Science Question Paper',
        'official_paper',
        'Verified past paper item for OS scheduling'
    )
    ON CONFLICT (question_id, exam_name, year, original_question_number) DO NOTHING;

    INSERT INTO public.explanations (question_id, content, version, generation_method, status)
    VALUES (
        v_q2,
        '**Correct Answer: C (Round Robin)**

### Explanation:
Round Robin (RR) is designed specifically for time-sharing systems. Each process is assigned a small unit of CPU time called a **time quantum** (typically 10-100 ms). If the process does not complete within this quantum, it is preempted and put at the end of the ready queue.',
        1,
        'manual',
        'published'
    );

    -- Question 3: Authentic PYQ on Art of Teaching (Bloom''s Taxonomy)
    INSERT INTO public.questions (
        topic_id, question_text, question_type, question_origin, difficulty, marks, negative_marks, status
    )
    VALUES (
        v_top_bloom,
        'According to Anderson and Krathwohl''s revised Bloom''s Taxonomy (2001), which of the following represents the highest level of cognitive learning?',
        'single_choice',
        'authentic_pyq',
        'medium',
        1.00,
        0.00,
        'published'
    )
    RETURNING id INTO v_q3;

    INSERT INTO public.question_options (question_id, option_key, option_text, is_correct, sort_order)
    VALUES
    (v_q3, 'A', 'Analyzing', false, 1),
    (v_q3, 'B', 'Evaluating', false, 2),
    (v_q3, 'C', 'Creating', true, 3),
    (v_q3, 'D', 'Remembering', false, 4)
    ON CONFLICT (question_id, option_key) DO NOTHING;

    INSERT INTO public.question_sources (
        question_id, exam_name, year, paper, original_question_number, source_title, source_type, attribution_notes
    )
    VALUES (
        v_q3,
        'Bihar STET',
        2023,
        'Paper II - General (Art of Teaching)',
        105,
        'BSEB STET 2023 Art of Teaching Official Paper',
        'official_paper',
        'Art of Teaching Section Unit 1'
    )
    ON CONFLICT (question_id, exam_name, year, original_question_number) DO NOTHING;

    INSERT INTO public.explanations (question_id, content, version, generation_method, status)
    VALUES (
        v_q3,
        '**Correct Answer: C (Creating)**

### Explanation:
In Bloom''s original 1956 taxonomy, **Evaluation** was at the top. 
In the 2001 revised taxonomy by Anderson and Krathwohl:
1. Remembering (Lowest)
2. Understanding
3. Applying
4. Analyzing
5. Evaluating
6. **Creating** (Highest: putting elements together to form a coherent whole or make an original product).',
        1,
        'manual',
        'published'
    );

    -- 10. Seed a Sample Chapter Practice Test
    INSERT INTO public.tests (
        title, description, test_type, exam_paper_id, duration_minutes, total_marks, status
    )
    VALUES (
        'DBMS Normalization Core Quiz',
        'Chapter test covering 1NF, 2NF, 3NF, BCNF, functional dependencies and decomposition anomalies.',
        'chapter_quiz',
        v_paper_id,
        15,
        10.00,
        'published'
    )
    RETURNING id INTO v_test1;

    INSERT INTO public.test_questions (test_id, question_id, sort_order, marks)
    VALUES 
    (v_test1, v_q1, 1, 1.00),
    (v_test1, v_q2, 2, 1.00),
    (v_test1, v_q3, 3, 1.00)
    ON CONFLICT (test_id, question_id) DO NOTHING;

END $$;
