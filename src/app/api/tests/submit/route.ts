import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { computeUpdatedTopicMastery } from '@/lib/services/adaptiveSequencerCore.mjs';

interface SubmittedResponse {
  questionId: string;
  topicId: string;
  isCorrect: boolean;
  marksAwarded: number;
  timeSpentSec: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const testId = String(body.testId || '');
    const score = Number(body.score || 0);
    const totalTimeSec = Number(body.totalTimeSec || 0);
    const responses = (Array.isArray(body.responses) ? body.responses : []) as SubmittedResponse[];

    let persisted = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder')
    ) {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      if (user && /^[0-9a-f-]{36}$/i.test(testId)) {
        const admin = createAdminClient();
        const nowIso = new Date().toISOString();
        const { data: attempt } = await admin
          .from('test_attempts')
          .insert({
            test_id: testId,
            user_id: user.id,
            submitted_at: nowIso,
            score,
            status: 'submitted',
            time_taken_seconds: totalTimeSec,
          })
          .select('id')
          .single();

        if (attempt?.id) {
          for (const r of responses) {
            if (/^[0-9a-f-]{36}$/i.test(r.questionId)) {
              await admin.from('test_responses').insert({
                attempt_id: attempt.id,
                question_id: r.questionId,
                is_correct: r.isCorrect,
                marks_awarded: r.marksAwarded,
                time_spent_seconds: r.timeSpentSec,
              });
            }
            if (/^[0-9a-f-]{36}$/i.test(r.topicId)) {
              const { data: prev } = await admin
                .from('user_topic_mastery')
                .select('*')
                .eq('user_id', user.id)
                .eq('topic_id', r.topicId)
                .single();
              const nextMastery = computeUpdatedTopicMastery(prev || undefined, r.isCorrect, r.timeSpentSec);
              await admin.from('user_topic_mastery').upsert(
                { user_id: user.id, topic_id: r.topicId, ...nextMastery },
                { onConflict: 'user_id,topic_id' }
              );
            }
          }
          persisted = true;
        }
      }
    }

    const res = NextResponse.json({ success: true, persisted });
    // Store recent session summary in cookie so analytics reflects user's live tests even in demo mode
    const summary = {
      testId,
      score,
      totalTimeSec,
      submittedAt: new Date().toISOString(),
      responses: responses.slice(0, 30),
    };
    res.cookies.set('paper1_recent_telemetry', JSON.stringify(summary), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 14,
    });
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to record submission';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
