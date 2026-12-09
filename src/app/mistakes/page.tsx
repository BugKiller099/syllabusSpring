import React from 'react';
import { cookies } from 'next/headers';
import { ContentService } from '@/lib/services/contentService';
import { MistakeNotebookClient, type MistakeItem } from './MistakeNotebookClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { createClient } from '@/lib/supabase/server';
import {
  UGC_NET_CHAPTERS,
  UGC_NET_NOTES,
  UGC_NET_SUBJECTS,
  UGC_NET_TOPICS,
} from '@/lib/services/ugcNetData';
import type { ErrorCategory } from '@/types/database';

interface StoredMistakeState {
  id: string;
  questionId: string;
  errorCategory: ErrorCategory;
  personalNote: string;
  isReviewed: boolean;
}

export default async function MistakesPage() {
  const cookieStore = await cookies();
  const allQuestions = await ContentService.getQuestions();
  const questionById = new Map(allQuestions.map((q) => [q.id, q]));

  // Map every UGC NET topic -> parent Subject -> Layer-1 remediation note
  const chapToSub = new Map(UGC_NET_CHAPTERS.map((c) => [c.id, c.subject_id]));
  const topicToSub = new Map(UGC_NET_TOPICS.map((t) => [t.id, chapToSub.get(t.chapter_id) || '']));
  const subNameById = new Map(UGC_NET_SUBJECTS.map((s) => [s.id, s.name]));
  const noteByTopic = new Map(UGC_NET_NOTES.map((n) => [n.topic_id, n]));
  const layer1NoteBySub = new Map<string, (typeof UGC_NET_NOTES)[number]>();
  for (const n of UGC_NET_NOTES) {
    const subId = topicToSub.get(n.topic_id);
    if (subId && !layer1NoteBySub.has(subId)) {
      layer1NoteBySub.set(subId, n);
    }
  }

  const getRemediationInfo = (topicId: string) => {
    const subId = topicToSub.get(topicId) || '';
    const matchedNote = noteByTopic.get(topicId) || layer1NoteBySub.get(subId);
    return {
      remediationNoteId: matchedNote?.id,
      remediationNoteTitle: matchedNote?.title,
      unitName: subId ? subNameById.get(subId) : undefined,
    };
  };

  // Load persisted review states from cookie + optional Supabase mistake_notebook
  const savedByQuestionId = new Map<string, StoredMistakeState>();
  const cookieMistakesRaw = cookieStore.get('paper1_mistakes')?.value;
  if (cookieMistakesRaw) {
    try {
      const parsed = JSON.parse(cookieMistakesRaw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item?.questionId) {
            savedByQuestionId.set(item.questionId, item);
          }
        }
      }
    } catch {
      // Ignore malformed cookie
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supabaseUrl && anonKey && !supabaseUrl.includes('placeholder') && !anonKey.includes('placeholder')) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      if (user) {
        const { data: rows } = await supabase
          .from('mistake_notebook')
          .select('id, question_id, error_category, personal_note, is_reviewed')
          .eq('user_id', user.id)
          .limit(30);
        for (const row of rows || []) {
          savedByQuestionId.set(row.question_id, {
            id: row.id,
            questionId: row.question_id,
            errorCategory: (row.error_category || 'conceptual') as ErrorCategory,
            personalNote: row.personal_note || '',
            isReviewed: Boolean(row.is_reviewed),
          });
        }
      }
    } catch {
      // Fall back to cookie/local data
    }
  }

  // Extract live wrong responses from latest test telemetry
  const liveMistakes: MistakeItem[] = [];
  const seenQuestionIds = new Set<string>();
  const telemetryRaw = cookieStore.get('paper1_recent_telemetry')?.value;
  if (telemetryRaw) {
    try {
      const telemetry = JSON.parse(telemetryRaw);
      const responses = Array.isArray(telemetry?.responses) ? telemetry.responses : [];
      for (const r of responses) {
        if (r && r.isCorrect === false && r.questionId && !seenQuestionIds.has(r.questionId)) {
          const q = questionById.get(r.questionId);
          if (!q) continue;
          seenQuestionIds.add(q.id);
          const saved = savedByQuestionId.get(q.id);
          const remediation = getRemediationInfo(q.topic_id);
          const inferredCat: ErrorCategory =
            r.topicId === 'ugc-top-5' || r.topicId === 'ugc-top-7'
              ? 'calculation'
              : Number(r.timeSpentSec) < 25
                ? 'misread'
                : 'conceptual';
          liveMistakes.push({
            id: saved?.id || `live-${q.id}`,
            question: q,
            errorCategory: saved?.errorCategory || inferredCat,
            personalNote:
              saved?.personalNote ||
              `Logged from ${telemetry.testId || 'Practice Test'} (${r.timeSpentSec || 0}s spent). Revisit Layer-1 card before re-attempting.`,
            isReviewed: saved?.isReviewed ?? false,
            isLiveTelemetry: true,
            ...remediation,
          });
        }
      }
    } catch {
      // Ignore malformed telemetry cookie
    }
  }

  // Build fallback sample cards only if user has no live wrong test responses yet
  const fallbackQuestions = [
    questionById.get('ugc-q-10'), // ICT Binary / Hex
    questionById.get('ugc-q-6'),  // Teaching plateau / SWAYAM
  ].filter((q): q is NonNullable<typeof q> => Boolean(q));

  const fallbackMistakes: MistakeItem[] =
    liveMistakes.length > 0
      ? []
      : (fallbackQuestions.length > 0 ? fallbackQuestions : allQuestions.slice(0, 2)).map((q, idx) => {
          const saved = savedByQuestionId.get(q.id);
          const remediation = getRemediationInfo(q.topic_id);
          return {
            id: saved?.id || `sample-${idx + 1}`,
            question: q,
            errorCategory: saved?.errorCategory || (idx === 0 ? 'calculation' : 'conceptual'),
            personalNote:
              saved?.personalNote ||
              (idx === 0
                ? 'Sample Error Log: Group binary digits in 4s from the right for Hexadecimal conversion. Complete any Paper 1 test to populate your live mistakes here.'
                : 'Sample Error Log: Distinguish Learning Plateau (temporary flat phase) from fatigue/burnout.'),
            isReviewed: saved?.isReviewed ?? false,
            ...remediation,
          };
        });

  const initialMistakes = [...liveMistakes, ...fallbackMistakes];

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
        <MistakeNotebookClient initialMistakes={initialMistakes} />
      </main>
    </div>
  );
}
