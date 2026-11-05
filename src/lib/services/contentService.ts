import { createClient } from '@supabase/supabase-js';
import {
  INITIAL_EXAMS,
  INITIAL_PAPERS,
  INITIAL_SUBJECTS,
  INITIAL_CHAPTERS,
  INITIAL_TOPICS,
  INITIAL_NOTES,
  INITIAL_QUESTIONS,
  INITIAL_TESTS,
} from './mockData';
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

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && anonKey && !url.includes('placeholder')) {
    return createClient(url, anonKey);
  }
  return null;
}

export class ContentService {
  // Exams
  static async getExams(): Promise<Exam[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('exams')
          .select('*')
          .eq('status', 'published');
        if (!error && data && data.length > 0) return data as Exam[];
      } catch (e) {
        console.warn('Falling back to local cache for exams:', e);
      }
    }
    return INITIAL_EXAMS.filter((e) => e.status === 'published');
  }

  static async getExamBySlug(slug: string): Promise<Exam | undefined> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('exams')
          .select('*')
          .eq('slug', slug)
          .single();
        if (!error && data) return data as Exam;
      } catch (e) {
        console.warn('Falling back to local cache for exam by slug:', e);
      }
    }
    return INITIAL_EXAMS.find((e) => e.slug === slug);
  }

  // Papers
  static async getPapersByExamId(examId: string): Promise<ExamPaper[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('exam_papers')
          .select('*')
          .eq('exam_id', examId)
          .eq('status', 'published');
        if (!error && data && data.length > 0) return data as ExamPaper[];
      } catch (e) {
        console.warn('Falling back for papers:', e);
      }
    }
    return INITIAL_PAPERS.filter((p) => p.exam_id === examId && p.status === 'published');
  }

  // Subjects
  static async getSubjectsByPaperId(paperId: string): Promise<Subject[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('subjects')
          .select('*')
          .eq('exam_paper_id', paperId)
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) return data as Subject[];
      } catch (e) {
        console.warn('Falling back for subjects:', e);
      }
    }
    return INITIAL_SUBJECTS.filter((s) => s.exam_paper_id === paperId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
  }

  static async getSubjectBySlug(slug: string): Promise<Subject | undefined> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('subjects')
          .select('*')
          .eq('slug', slug)
          .single();
        if (!error && data) return data as Subject;
      } catch (e) {
        console.warn('Falling back for subject by slug:', e);
      }
    }
    return INITIAL_SUBJECTS.find((s) => s.slug === slug);
  }

  // Chapters
  static async getChaptersBySubjectId(subjectId: string): Promise<Chapter[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('chapters')
          .select('*')
          .eq('subject_id', subjectId)
          .eq('status', 'published')
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) return data as Chapter[];
      } catch (e) {
        console.warn('Falling back for chapters:', e);
      }
    }
    return INITIAL_CHAPTERS.filter((c) => c.subject_id === subjectId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
  }

  static async getChapterBySlug(slug: string): Promise<Chapter | undefined> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('chapters')
          .select('*')
          .eq('slug', slug)
          .single();
        if (!error && data) return data as Chapter;
      } catch (e) {
        console.warn('Falling back for chapter by slug:', e);
      }
    }
    return INITIAL_CHAPTERS.find((c) => c.slug === slug);
  }

  // Topics
  static async getTopicsByChapterId(chapterId: string): Promise<Topic[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('topics')
          .select('*')
          .eq('chapter_id', chapterId)
          .eq('status', 'published')
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) return data as Topic[];
      } catch (e) {
        console.warn('Falling back for topics:', e);
      }
    }
    return INITIAL_TOPICS.filter((t) => t.chapter_id === chapterId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
  }

  // Revision Notes
  static async getNotesByTopicId(topicId: string): Promise<RevisionNote[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('revision_notes')
          .select('*')
          .eq('topic_id', topicId)
          .eq('status', 'published');
        if (!error && data && data.length > 0) return data as RevisionNote[];
      } catch (e) {
        console.warn('Falling back for notes:', e);
      }
    }
    return INITIAL_NOTES.filter((n) => n.topic_id === topicId && n.status === 'published');
  }

  static async getNotesByChapterSlug(chapterSlug: string): Promise<RevisionNote[]> {
    const chapter = await this.getChapterBySlug(chapterSlug);
    if (!chapter) return [];
    const topics = await this.getTopicsByChapterId(chapter.id);
    const topicIds = topics.map((t) => t.id);

    const supabase = getSupabaseClient();
    if (supabase && topicIds.length > 0) {
      try {
        const { data, error } = await supabase
          .from('revision_notes')
          .select('*')
          .in('topic_id', topicIds)
          .eq('status', 'published');
        if (!error && data && data.length > 0) return data as RevisionNote[];
      } catch (e) {
        console.warn('Falling back for notes by chapter:', e);
      }
    }

    return INITIAL_NOTES.filter((n) => topicIds.includes(n.topic_id) && n.status === 'published');
  }

  // Questions (with options, sources, and explanations joined)
  static async getQuestions(filters?: {
    chapterId?: string;
    topicId?: string;
    origin?: string;
    year?: number;
    difficulty?: string;
  }): Promise<Question[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        let query = supabase
          .from('questions')
          .select(`
            *,
            options:question_options(*),
            source:question_sources(*),
            explanation:explanations(*)
          `)
          .eq('status', 'published');

        if (filters?.topicId) {
          query = query.eq('topic_id', filters.topicId);
        }

        if (filters?.origin) {
          query = query.eq('question_origin', filters.origin);
        }

        if (filters?.difficulty) {
          query = query.eq('difficulty', filters.difficulty);
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          // Normalize single nested items
          return data.map((q: any) => ({
            ...q,
            source: Array.isArray(q.source) ? q.source[0] || null : q.source,
            explanation: Array.isArray(q.explanation) ? q.explanation[0] || null : q.explanation,
          })) as Question[];
        }
      } catch (e) {
        console.warn('Falling back to local question bank:', e);
      }
    }

    // Local fallback
    let list = [...INITIAL_QUESTIONS].filter((q) => q.status === 'published');

    if (filters?.topicId) {
      list = list.filter((q) => q.topic_id === filters.topicId);
    } else if (filters?.chapterId) {
      const topics = await this.getTopicsByChapterId(filters.chapterId);
      const topicIds = topics.map((t) => t.id);
      list = list.filter((q) => topicIds.includes(q.topic_id));
    }

    if (filters?.origin) {
      list = list.filter((q) => q.question_origin === filters.origin);
    }

    if (filters?.difficulty) {
      list = list.filter((q) => q.difficulty === filters.difficulty);
    }

    if (filters?.year) {
      list = list.filter((q) => q.source?.year === filters.year);
    }

    return list;
  }

  static async getQuestionById(id: string): Promise<Question | undefined> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('questions')
          .select(`
            *,
            options:question_options(*),
            source:question_sources(*),
            explanation:explanations(*)
          `)
          .eq('id', id)
          .single();

        if (!error && data) {
          return {
            ...data,
            source: Array.isArray(data.source) ? data.source[0] || null : data.source,
            explanation: Array.isArray(data.explanation) ? data.explanation[0] || null : data.explanation,
          } as Question;
        }
      } catch (e) {
        console.warn('Falling back for question by id:', e);
      }
    }
    return INITIAL_QUESTIONS.find((q) => q.id === id);
  }

  // Tests
  static async getTestsByPaperId(paperId: string): Promise<Test[]> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('tests')
          .select('*')
          .eq('exam_paper_id', paperId)
          .eq('status', 'published');
        if (!error && data && data.length > 0) return data as Test[];
      } catch (e) {
        console.warn('Falling back for tests:', e);
      }
    }
    return INITIAL_TESTS.filter((t) => t.exam_paper_id === paperId && t.status === 'published');
  }

  static async getTestById(id: string): Promise<Test | undefined> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('tests')
          .select('*')
          .eq('id', id)
          .single();
        if (!error && data) return data as Test;
      } catch (e) {
        console.warn('Falling back for test by id:', e);
      }
    }
    return INITIAL_TESTS.find((t) => t.id === id);
  }

  static async getQuestionsForTest(testId: string): Promise<Question[]> {
    const allPublished = await this.getQuestions();

    if (testId === 'stet-2024-nov07-s1') {
      const list = allPublished.filter((q) => q.source?.source_title?.includes('07-Nov Shift 1'));
      if (list.length > 0) return list;
    }
    if (testId === 'stet-2024-nov04-s2') {
      const list = allPublished.filter((q) => q.source?.source_title?.includes('04-Nov Shift 2'));
      if (list.length > 0) return list;
    }
    if (testId === 'stet-2024-nov03-s2') {
      const list = allPublished.filter((q) => q.source?.source_title?.includes('03-Nov Shift 2'));
      if (list.length > 0) return list;
    }
    if (testId === 'stet-2024-nov03-s1') {
      const list = allPublished.filter((q) => q.source?.source_title?.includes('03-Nov Shift 1'));
      if (list.length > 0) return list;
    }
    if (testId === 'stet-2023-sep12-s1') {
      const list = allPublished.filter((q) => q.source?.source_title?.includes('12-Sep-2023'));
      if (list.length > 0) return list;
    }
    if (testId === 'stet-2020-reexam') {
      return allPublished.slice(0, 150);
    }
    if (testId === 'stet-2019-shift2') {
      return allPublished.slice(100, 250);
    }
    if (testId === 'stet-2019-paper2') {
      return allPublished.slice(200, 350);
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('test_questions')
          .select(`
            question:questions(
              *,
              options:question_options(*),
              source:question_sources(*),
              explanation:explanations(*)
            )
          `)
          .eq('test_id', testId)
          .order('sort_order', { ascending: true });

        if (!error && data && data.length > 0) {
          const list = data
            .map((item: any) => ({
              ...item.question,
              source: Array.isArray(item.question?.source) ? item.question.source[0] || null : item.question?.source,
              explanation: Array.isArray(item.question?.explanation) ? item.question.explanation[0] || null : item.question?.explanation,
            }))
            .filter((q: any) => q && q.id) as Question[];

          if (list.length > 0) return list;
        }
      } catch (e) {
        console.warn('Falling back for test questions:', e);
      }
    }
    return allPublished.slice(0, 150);
  }
}
