export type UserRole = 'student' | 'editor' | 'reviewer' | 'admin';
export type EntityStatus = 'draft' | 'pending_review' | 'approved' | 'published' | 'archived';
export type QuestionOrigin = 'authentic_pyq' | 'pyq_style' | 'original_practice';
export type QuestionFormat = 'single_choice' | 'multiple_choice';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type ErrorCategory = 'conceptual' | 'application' | 'calculation' | 'misread' | 'guessing' | 'other';
export type TestType = 'topic_quiz' | 'chapter_quiz' | 'full_length' | 'custom_practice';
export type AttemptStatus = 'in_progress' | 'submitted' | 'abandoned';
export type SyllabusStatus = 'not_started' | 'in_progress' | 'completed';
export type ReviewDecision = 'approved' | 'rejected' | 'revision_requested';

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  preferred_language: string;
  daily_goal: number;
  created_at: string;
  updated_at: string;
}

export interface Exam {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: EntityStatus;
  created_at: string;
  updated_at: string;
}

export interface ExamPaper {
  id: string;
  exam_id: string;
  name: string;
  paper_code: string;
  total_marks: number;
  duration_minutes: number;
  question_count: number;
  pattern_metadata: {
    negative_marking?: boolean;
    marks_per_question?: number;
    sections?: Array<{ name: string; marks: number; questions: number }>;
  };
  status: EntityStatus;
  created_at: string;
  updated_at: string;
}

export interface Subject {
  id: string;
  exam_paper_id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Chapter {
  id: string;
  subject_id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  status: EntityStatus;
  created_at: string;
  updated_at: string;
}

export interface Topic {
  id: string;
  chapter_id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  status: EntityStatus;
  created_at: string;
  updated_at: string;
}

export interface RevisionNote {
  id: string;
  topic_id: string;
  title: string;
  content: string;
  version: number;
  status: EntityStatus;
  generation_method: string;
  created_by: string | null;
  reviewed_by: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  question_type: QuestionFormat;
  question_origin: QuestionOrigin;
  difficulty: DifficultyLevel;
  marks: number;
  negative_marks: number;
  status: EntityStatus;
  created_by: string | null;
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
  options?: QuestionOption[];
  source?: QuestionSource | null;
  explanation?: Explanation | null;
}

export interface QuestionOption {
  id: string;
  question_id: string;
  option_text: string;
  option_key: string; // 'A', 'B', 'C', 'D'
  is_correct: boolean;
  sort_order: number;
}

export interface QuestionSource {
  id: string;
  question_id: string;
  exam_name: string;
  year: number;
  paper: string | null;
  original_question_number: number | null;
  page_number: number | null;
  source_title: string | null;
  source_url: string | null;
  source_type: string | null;
  attribution_notes: string | null;
  created_at: string;
}

export interface Explanation {
  id: string;
  question_id: string;
  content: string;
  version: number;
  generation_method: string;
  status: EntityStatus;
  created_by: string | null;
  reviewed_by: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Test {
  id: string;
  title: string;
  description: string | null;
  test_type: TestType;
  exam_paper_id: string;
  duration_minutes: number;
  total_marks: number;
  status: EntityStatus;
  created_at: string;
  updated_at: string;
  question_count?: number;
}

export interface TestAttempt {
  id: string;
  test_id: string;
  user_id: string;
  started_at: string;
  submitted_at: string | null;
  score: number;
  status: AttemptStatus;
  time_taken_seconds: number;
  created_at: string;
}

export interface TestResponse {
  id: string;
  attempt_id: string;
  question_id: string;
  selected_option_id: string | null;
  is_correct: boolean;
  marks_awarded: number;
  time_spent_seconds: number;
}

export interface Bookmark {
  id: string;
  user_id: string;
  question_id: string;
  created_at: string;
  question?: Question;
}

export interface MistakeNotebookItem {
  id: string;
  user_id: string;
  question_id: string;
  error_category: ErrorCategory;
  personal_note: string | null;
  reviewed_at: string | null;
  created_at: string;
  question?: Question;
}

export interface SyllabusProgress {
  id: string;
  user_id: string;
  topic_id: string;
  status: SyllabusStatus;
  completed_at: string | null;
  updated_at: string;
}

