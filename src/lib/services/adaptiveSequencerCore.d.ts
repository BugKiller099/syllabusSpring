import {
  BackgroundTrack,
  LearningQuadrant,
  PaceTier,
  Question,
  RevisionNote,
  UserTopicMastery,
} from '@/types/database';

export declare const BACKGROUND_UNIT_ORDERS: Record<BackgroundTrack, string[]>;
export declare const PACE_DAILY_CAPS: Record<PaceTier, number>;

export declare function classifyLearningQuadrant(
  accuracyPct: number,
  avgTimeSec: number
): LearningQuadrant;

export declare function buildCuratedUnitOrder(
  backgroundTrack: BackgroundTrack,
  diagnosticScores?: Record<string, { correct: number; total: number; avgTimeSec: number }>
): string[];

export interface DailyQueueResult {
  curatedUnitOrder: string[];
  dailyCap: number;
  blockedTopicIds: string[];
  remedialCards: Array<{ topicId: string; reason: string; note: RevisionNote }>;
  queuedQuestions: Question[];
  prescriptions: Array<{ type: string; title: string; detail: string }>;
}

export declare function generateDailyPracticeQueue(input: {
  backgroundTrack?: BackgroundTrack;
  paceTier?: PaceTier;
  masteryRows?: UserTopicMastery[];
  candidateQuestions?: Question[];
  candidateNotes?: RevisionNote[];
  curatedUnitOrder?: string[];
  isPro?: boolean;
  topicToSubjectMap?: Record<string, string>;
  nowIso?: string;
}): DailyQueueResult;

export declare function computeUpdatedTopicMastery(
  prevRow: Partial<UserTopicMastery> | undefined,
  isCorrect: boolean,
  timeSpentSec: number,
  now?: Date
): Omit<UserTopicMastery, 'id' | 'user_id' | 'topic_id' | 'remediation_note_id'>;
