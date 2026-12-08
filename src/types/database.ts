export type UserRole = 'student' | 'mentor' | 'editor' | 'reviewer' | 'admin';
export type EntityStatus = 'draft' | 'pending_review' | 'approved' | 'published' | 'archived';
export type QuestionOrigin = 'authentic_pyq' | 'pyq_style' | 'original_practice';
export type QuestionFormat = 'single_choice' | 'multiple_choice';
export type Paper1Archetype =
  | 'direct_mcq'
  | 'match_list'
  | 'assertion_reason'
  | 'statement_pair'
  | 'sequence'
  | 'di_caselet'
  | 'rc_passage';
export type NoteLayer = 'layer1_foundation' | 'layer2_worked_example' | 'layer3_rapid_fire';
export type BackgroundTrack = 'language' | 'polity' | 'tech' | 'commerce' | 'other';
export type PaceTier = 'foundation' | 'steady' | 'sprint';
export type LearningQuadrant = 'fast_accurate' | 'slow_accurate' | 'fast_wrong' | 'slow_wrong';
export type PlanTier = 'free' | 'pro_cycle' | 'jrf_cohort' | 'institute_batch';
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
  active_exam_id?: string | null;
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
  content_hi?: string | null;
  note_layer?: NoteLayer;
  diagram_component?: string | null;
  is_free_preview?: boolean;
  version: number;
  status: EntityStatus;
  generation_method: string;
  created_by: string | null;
  reviewed_by: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DiChartSeries {
  key: string;
  label: string;
  color?: string;
}

export interface StimulusPayload {
  kind?: 'rc_passage' | 'di_table' | 'di_bar' | 'di_pie' | 'di_line';
  title?: string;
  passage_text?: string;
  passage_text_hi?: string;
  columns?: string[];
  rows?: Array<Record<string, string | number>>;
  xKey?: string;
  series?: DiChartSeries[];
  unit_note?: string;
}

export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  question_text_hi?: string | null;
  question_type: QuestionFormat;
  format_archetype?: Paper1Archetype;
  passage_group_id?: string | null;
  stimulus_payload?: StimulusPayload | null;
  trap_type?: string | null;
  verified_official_key?: boolean;
  related_topic_ids?: string[];
  is_free_preview?: boolean;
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
  option_text_hi?: string | null;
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
  content_hi?: string | null;
  structured_payload?: {
    core_concept?: string;
    shortcut?: string;
    distractor_rejections?: string[];
    memory_hook?: string;
  } | null;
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

export interface LearnerProfile {
  user_id: string;
  exam_id: string;
  background_track: BackgroundTrack;
  pace_tier: PaceTier;
  daily_minutes: number;
  study_medium: 'en' | 'hi' | 'both';
  diagnostic_completed_at: string | null;
  diagnostic_scores: Record<string, { correct: number; total: number; avgTimeSec: number }>;
  curated_unit_order: string[];
  weekly_digest: {
    generated_at?: string;
    projected_score_100?: number;
    prescriptions?: Array<{ title: string; action: string; unitSlug?: string; noteId?: string }>;
  };
  updated_at: string;
}

export interface UserTopicMastery {
  id: string;
  user_id: string;
  topic_id: string;
  attempts_count: number;
  correct_count: number;
  avg_time_seconds: number;
  mastery_score: number;
  quadrant: LearningQuadrant;
  remediation_required: boolean;
  remediation_note_id: string | null;
  last_practiced_at: string | null;
  next_review_at: string | null;
}

export interface Cohort {
  id: string;
  mentor_id: string;
  exam_id: string;
  name: string;
  invite_code: string;
  max_seats: number;
  created_at: string;
}

export interface CohortMember {
  id: string;
  cohort_id: string;
  student_id: string;
  assigned_rescue_note_id: string | null;
  joined_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_tier: PlanTier;
  provider: string;
  provider_order_id: string | null;
  provider_payment_id: string | null;
  amount_inr: number;
  status: 'created' | 'active' | 'expired' | 'cancelled';
  starts_at: string;
  expires_at: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Entitlements {
  planTier: PlanTier;
  isPro: boolean;
  canAccessFullPyqBank: boolean;
  canAccessFullAdaptiveQueue: boolean;
  canAccessAllBilingualNotes: boolean;
  canAccessCohortDashboard: boolean;
  dailyQuestionCap: number | null;
  expiresAt: string | null;
}

