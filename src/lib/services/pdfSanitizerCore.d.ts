import { Paper1Archetype } from '@/types/database';

export interface ParsedPyqOption {
  option_key: string;
  option_text: string;
  is_correct: boolean;
  sort_order: number;
}

export interface ParsedPyqCandidate {
  examName: string;
  year: number;
  originalQuestionNumber: number;
  unitSlug: string;
  archetype: Paper1Archetype;
  passageGroupKey: string | null;
  questionText: string;
  options: ParsedPyqOption[];
  explanation: string;
  flags: string[];
  needsManualMathCheck: boolean;
  status: 'pending_review';
}

export declare const WATERMARK_PATTERNS: RegExp[];
export declare const SELF_CORRECTION_PATTERNS: RegExp[];
export declare const KNOWN_CORRUPTION_FLAGS: Array<{ pattern: RegExp; reason: string }>;
export declare function stripCoachingArtifacts(rawText: string): string;
export declare function detectContentFlags(text: string): string[];
export declare function classifyPaper1Unit(text: string, fallbackUnitSlug?: string): string;
export declare function detectQuestionArchetype(stem: string): Paper1Archetype;
export declare function parseSanitizedPyqBlocks(
  rawText: string,
  opts?: { examName?: string; defaultYear?: number }
): ParsedPyqCandidate[];
