import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing Supabase URL or key');
  process.exit(1);
}

const supabase = createClient(url, key);

async function sync() {
  console.log('Fetching live database data to sync mockData.ts...');

  const { data: exams } = await supabase.from('exams').select('*').order('created_at');
  const { data: papers } = await supabase.from('exam_papers').select('*').order('created_at');
  const { data: subjects } = await supabase.from('subjects').select('*').order('sort_order');
  const { data: chapters } = await supabase.from('chapters').select('*').order('sort_order');
  const { data: topics } = await supabase.from('topics').select('*').order('sort_order');
  const { data: notes } = await supabase.from('revision_notes').select('*').order('created_at');

  const { data: questionsRaw } = await supabase
    .from('questions')
    .select(`
      *,
      question_options(*),
      question_sources(*),
      explanations(*)
    `)
    .range(0, 3000)
    .order('created_at');

  const questions = questionsRaw.map((q) => {
    const opts = (q.question_options || [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((o) => ({
        id: o.id,
        question_id: o.question_id,
        option_key: o.option_key,
        option_text: o.option_text,
        is_correct: o.is_correct,
        sort_order: o.sort_order,
      }));

    const src = q.question_sources?.[0]
      ? {
          id: q.question_sources[0].id,
          question_id: q.id,
          exam_name: q.question_sources[0].exam_name,
          year: q.question_sources[0].year,
          paper: q.question_sources[0].paper,
          original_question_number: q.question_sources[0].original_question_number,
          page_number: q.question_sources[0].page_number,
          source_title: q.question_sources[0].source_title,
          source_url: q.question_sources[0].source_url,
          source_type: q.question_sources[0].source_type,
          attribution_notes: q.question_sources[0].attribution_notes,
          created_at: q.question_sources[0].created_at,
        }
      : null;

    const exp = q.explanations?.[0]
      ? {
          id: q.explanations[0].id,
          question_id: q.id,
          content: q.explanations[0].content,
          version: q.explanations[0].version,
          generation_method: q.explanations[0].generation_method,
          status: q.explanations[0].status,
          created_by: q.explanations[0].created_by,
          reviewed_by: q.explanations[0].reviewed_by,
          approved_at: q.explanations[0].approved_at,
          created_at: q.explanations[0].created_at,
          updated_at: q.explanations[0].updated_at,
        }
      : null;

    return {
      id: q.id,
      topic_id: q.topic_id,
      question_text: q.question_text,
      question_type: q.question_type,
      question_origin: q.question_origin,
      difficulty: q.difficulty,
      marks: Number(q.marks),
      negative_marks: Number(q.negative_marks),
      status: q.status,
      created_by: q.created_by,
      reviewed_by: q.reviewed_by,
      created_at: q.created_at,
      updated_at: q.updated_at,
      options: opts,
      source: src,
      explanation: exp,
    };
  });

  const { data: testsRaw } = await supabase
    .from('tests')
    .select(`*, test_questions(*)`)
    .order('created_at');

  const tests = (testsRaw || []).map((t) => ({
    id: t.id,
    title: t.title,
    description: t.description,
    test_type: t.test_type,
    exam_paper_id: t.exam_paper_id,
    duration_minutes: t.duration_minutes,
    total_marks: Number(t.total_marks),
    status: t.status,
    created_at: t.created_at,
    updated_at: t.updated_at,
    question_count: (t.test_questions || []).length,
  }));

  const fileContent = `// Auto-synchronized with live Supabase Database
import {
  Exam,
  ExamPaper,
  Subject,
  Chapter,
  Topic,
  Question,
  RevisionNote,
  Test,
} from '@/types/database';

export const INITIAL_EXAMS: Exam[] = ${JSON.stringify(exams, null, 2)};

export const INITIAL_PAPERS: ExamPaper[] = ${JSON.stringify(papers, null, 2)};

export const INITIAL_SUBJECTS: Subject[] = ${JSON.stringify(subjects, null, 2)};

export const INITIAL_CHAPTERS: Chapter[] = ${JSON.stringify(chapters, null, 2)};

export const INITIAL_TOPICS: Topic[] = ${JSON.stringify(topics, null, 2)};

export const INITIAL_NOTES: RevisionNote[] = ${JSON.stringify(notes, null, 2)};

export const INITIAL_QUESTIONS: Question[] = ${JSON.stringify(questions, null, 2)};

export const INITIAL_TESTS: Test[] = ${JSON.stringify(tests, null, 2)};
`;

  fs.writeFileSync('src/lib/services/mockData.ts', fileContent, 'utf-8');
  console.log(`Synced ${exams.length} exams, ${papers.length} papers, ${subjects.length} subjects, ${chapters.length} chapters, ${topics.length} topics, ${questions.length} questions into mockData.ts!`);
}

sync().catch(console.error);
