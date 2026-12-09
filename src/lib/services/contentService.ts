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
  BPSC_EXAM,
  BPSC_PAPERS,
  BPSC_SUBJECTS,
  BPSC_CHAPTERS,
  BPSC_TOPICS,
  BPSC_QUESTIONS,
  BPSC_TESTS,
  BPSC_NOTES,
} from './bpscTreData';
import {
  UGC_NET_EXAM,
  UGC_NET_PAPERS,
  UGC_NET_SUBJECTS,
  UGC_NET_CHAPTERS,
  UGC_NET_TOPICS,
  UGC_NET_QUESTIONS,
  UGC_NET_TESTS,
  UGC_NET_NOTES,
} from './ugcNetData';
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

// Combined registry: STET 2026 + BPSC TRE 4.0 + UGC NET Paper 1
const ALL_EXAMS: Exam[] = [...INITIAL_EXAMS, BPSC_EXAM, UGC_NET_EXAM];
const ALL_PAPERS: ExamPaper[] = [...INITIAL_PAPERS, ...BPSC_PAPERS, ...UGC_NET_PAPERS];
const ALL_SUBJECTS: Subject[] = [...INITIAL_SUBJECTS, ...BPSC_SUBJECTS, ...UGC_NET_SUBJECTS];
const ALL_CHAPTERS: Chapter[] = [...INITIAL_CHAPTERS, ...BPSC_CHAPTERS, ...UGC_NET_CHAPTERS];
const ALL_TOPICS: Topic[] = [...INITIAL_TOPICS, ...BPSC_TOPICS, ...UGC_NET_TOPICS];
const ALL_NOTES: RevisionNote[] = [...INITIAL_NOTES, ...BPSC_NOTES, ...UGC_NET_NOTES];
const ALL_QUESTIONS: Question[] = [...INITIAL_QUESTIONS, ...BPSC_QUESTIONS, ...UGC_NET_QUESTIONS];
const ALL_TESTS: Test[] = [...INITIAL_TESTS, ...BPSC_TESTS, ...UGC_NET_TESTS];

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
    let list = [...ALL_EXAMS.filter((e) => e.status === 'published')];
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('exams')
          .select('*')
          .eq('status', 'published');
        if (!error && data && data.length > 0) {
          for (const remoteExam of data as Exam[]) {
            const existingIdx = list.findIndex((e) => e.slug === remoteExam.slug);
            if (existingIdx !== -1) {
              list[existingIdx] = remoteExam;
            } else {
              list.push(remoteExam);
            }
          }
        }
      } catch (e) {
        console.warn('Falling back to local cache for exams:', e);
      }
    }
    return list;
  }

  static async getExamBySlug(slug: string): Promise<Exam | undefined> {
    const localExam = ALL_EXAMS.find((e) => e.slug === slug);
    if (localExam) return localExam;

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
    return undefined;
  }

  // Papers
  static async getPapersByExamId(examId: string): Promise<ExamPaper[]> {
    const localPapers = ALL_PAPERS.filter((p) => p.exam_id === examId && p.status === 'published');
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('exam_papers')
          .select('*')
          .eq('exam_id', examId)
          .eq('status', 'published');
        if (!error && data && data.length > 0) {
          const list = [...(data as ExamPaper[])];
          for (const lp of localPapers) {
            if (!list.some((rp) => rp.id === lp.id)) {
              list.push(lp);
            }
          }
          return list;
        }
      } catch (e) {
        console.warn('Falling back for papers:', e);
      }
    }
    return localPapers;
  }

  // Subjects
  static async getSubjectsByPaperId(paperId: string): Promise<Subject[]> {
    const localSubjects = ALL_SUBJECTS.filter((s) => s.exam_paper_id === paperId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('subjects')
          .select('*')
          .eq('exam_paper_id', paperId)
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) {
          const list = [...(data as Subject[])];
          for (const ls of localSubjects) {
            if (!list.some((rs) => rs.id === ls.id)) {
              list.push(ls);
            }
          }
          return list.sort((a, b) => a.sort_order - b.sort_order);
        }
      } catch (e) {
        console.warn('Falling back for subjects:', e);
      }
    }
    return localSubjects;
  }

  static async getSubjectBySlug(slug: string): Promise<Subject | undefined> {
    const localSub = ALL_SUBJECTS.find((s) => s.slug === slug);
    if (localSub) return localSub;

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
    return undefined;
  }

  // Chapters
  static async getChaptersBySubjectId(subjectId: string): Promise<Chapter[]> {
    const localChapters = ALL_CHAPTERS.filter((c) => c.subject_id === subjectId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('chapters')
          .select('*')
          .eq('subject_id', subjectId)
          .eq('status', 'published')
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) {
          const list = [...(data as Chapter[])];
          for (const lc of localChapters) {
            if (!list.some((rc) => rc.id === lc.id)) {
              list.push(lc);
            }
          }
          return list.sort((a, b) => a.sort_order - b.sort_order);
        }
      } catch (e) {
        console.warn('Falling back for chapters:', e);
      }
    }
    return localChapters;
  }

  static async getChapterBySlug(slug: string): Promise<Chapter | undefined> {
    const localChap = ALL_CHAPTERS.find((c) => c.slug === slug);
    if (localChap) return localChap;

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
    return undefined;
  }

  // Topics
  static async getTopicsByChapterId(chapterId: string): Promise<Topic[]> {
    const localTopics = ALL_TOPICS.filter((t) => t.chapter_id === chapterId).sort(
      (a, b) => a.sort_order - b.sort_order
    );
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('topics')
          .select('*')
          .eq('chapter_id', chapterId)
          .eq('status', 'published')
          .order('sort_order', { ascending: true });
        if (!error && data && data.length > 0) {
          const list = [...(data as Topic[])];
          for (const lt of localTopics) {
            if (!list.some((rt) => rt.id === lt.id)) {
              list.push(lt);
            }
          }
          return list.sort((a, b) => a.sort_order - b.sort_order);
        }
      } catch (e) {
        console.warn('Falling back for topics:', e);
      }
    }
    return localTopics;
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
    return ALL_NOTES.filter((n) => n.topic_id === topicId && n.status === 'published');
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

    return ALL_NOTES.filter((n) => topicIds.includes(n.topic_id) && n.status === 'published');
  }

  static async getNotesForExam(examSlug: string): Promise<RevisionNote[]> {
    if (examSlug === 'ugc-net') {
      return UGC_NET_NOTES.filter((n) => n.status === 'published');
    }
    const exam = await this.getExamBySlug(examSlug);
    if (!exam) return [];
    const papers = await this.getPapersByExamId(exam.id);
    const subjects = papers[0] ? await this.getSubjectsByPaperId(papers[0].id) : [];
    const chapterLists = await Promise.all(subjects.map((s) => this.getChaptersBySubjectId(s.id)));
    const topicLists = await Promise.all(chapterLists.flat().map((c) => this.getTopicsByChapterId(c.id)));
    const topicIds = new Set(topicLists.flat().map((t) => t.id));
    return ALL_NOTES.filter((n) => topicIds.has(n.topic_id) && n.status === 'published');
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
          const remoteList = data.map((q: any) => ({
            ...q,
            source: Array.isArray(q.source) ? q.source[0] || null : q.source,
            explanation: Array.isArray(q.explanation) ? q.explanation[0] || null : q.explanation,
          })) as Question[];

          // Merge with local questions to ensure BPSC items are always included
          let combined = [...remoteList];
          for (const localQ of ALL_QUESTIONS.filter((q) => q.status === 'published')) {
            if (!combined.some((rq) => rq.id === localQ.id)) {
              combined.push(localQ);
            }
          }

          if (filters?.topicId) {
            combined = combined.filter((q) => q.topic_id === filters.topicId);
          }
          if (filters?.origin) {
            combined = combined.filter((q) => q.question_origin === filters.origin);
          }
          if (filters?.difficulty) {
            combined = combined.filter((q) => q.difficulty === filters.difficulty);
          }
          if (filters?.year) {
            combined = combined.filter((q) => q.source?.year === filters.year);
          }

          return combined;
        }
      } catch (e) {
        console.warn('Falling back to local question bank:', e);
      }
    }

    // Local fallback
    let list = [...ALL_QUESTIONS].filter((q) => q.status === 'published');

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
    return ALL_QUESTIONS.find((q) => q.id === id);
  }

  // Tests
  static async getTestsByPaperId(paperId: string): Promise<Test[]> {
    const localTests = ALL_TESTS.filter((t) => t.exam_paper_id === paperId && t.status === 'published');
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('tests')
          .select('*')
          .eq('exam_paper_id', paperId)
          .eq('status', 'published');
        if (!error && data && data.length > 0) {
          const list = [...(data as Test[])];
          for (const lt of localTests) {
            if (!list.some((rt) => rt.id === lt.id)) list.push(lt);
          }
          return list;
        }
      } catch (e) {
        console.warn('Falling back for tests:', e);
      }
    }
    return localTests;
  }

  static async getTestById(id: string): Promise<Test | undefined> {
    const localTest = ALL_TESTS.find((t) => t.id === id);
    if (localTest) return localTest;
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
    return undefined;
  }

  static async getQuestionsForTest(testId: string): Promise<Question[]> {
    if (testId === 'ugc-net-p1-diagnostic-15') {
      return UGC_NET_QUESTIONS.filter((q) => q.is_free_preview);
    }
    if (testId === 'ugc-net-p1-di-rc-clinic') {
      return UGC_NET_QUESTIONS.filter((q) => q.format_archetype === 'rc_passage' || q.format_archetype === 'di_caselet');
    }
    if (testId === 'ugc-net-p1-full-starter') {
      return UGC_NET_QUESTIONS;
    }

    const allPublished = await this.getQuestions();

    // BPSC TRE Shift Tests (Strictly Class 11-12 PGT Computer Science — 80 Core CS Qs each)
    if (testId === 'bpsc-tre-3-full') {
      const list = allPublished.filter((q) => q.source?.exam_name?.includes('TRE 3.0'));
      if (list.length > 0) return list;
    }
    if (testId === 'bpsc-tre-2-full') {
      const list = allPublished.filter((q) => q.source?.exam_name?.includes('TRE 2.0'));
      if (list.length > 0) return list;
    }
    if (testId === 'bpsc-tre-1-full') {
      const list = allPublished.filter((q) => q.source?.exam_name?.includes('TRE 1.0'));
      if (list.length > 0) return list;
    }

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
