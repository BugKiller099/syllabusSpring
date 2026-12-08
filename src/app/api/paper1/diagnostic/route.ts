import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  buildCuratedUnitOrder,
  classifyLearningQuadrant,
} from '@/lib/services/adaptiveSequencerCore.mjs';
import {
  UGC_NET_CHAPTERS,
  UGC_NET_EXAM_ID,
  UGC_NET_QUESTIONS,
  UGC_NET_TOPICS,
} from '@/lib/services/ugcNetData';
import type { BackgroundTrack, PaceTier } from '@/types/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const backgroundTrack = (body.backgroundTrack || 'other') as BackgroundTrack;
    const paceTier = (body.paceTier || 'foundation') as PaceTier;
    const dailyMinutes = Number(body.dailyMinutes) || (paceTier === 'sprint' ? 180 : paceTier === 'steady' ? 90 : 45);
    const studyMedium = (body.studyMedium || 'both') as 'en' | 'hi' | 'both';
    const responses = Array.isArray(body.responses) ? body.responses : [];

    const chapToSub = new Map(UGC_NET_CHAPTERS.map((c) => [c.id, c.subject_id]));
    const topicToSub = new Map(UGC_NET_TOPICS.map((t) => [t.id, chapToSub.get(t.chapter_id) || 'ugc-sub-1']));
    const qMap = new Map(UGC_NET_QUESTIONS.map((q) => [q.id, q]));

    const unitScores: Record<string, { correct: number; total: number; avgTimeSec: number }> = {};
    const topicMasteryUpdates: Array<{
      topic_id: string;
      attempts_count: number;
      correct_count: number;
      avg_time_seconds: number;
      mastery_score: number;
      quadrant: string;
      remediation_required: boolean;
    }> = [];

    for (const r of responses) {
      const q = qMap.get(String(r.questionId));
      if (!q) continue;
      const correctOpt = q.options?.find((o) => o.is_correct)?.option_key;
      const isCorrect = correctOpt === r.selectedKey;
      const timeSec = Math.max(3, Number(r.timeSpentSec) || 40);
      const subId = topicToSub.get(q.topic_id) || 'ugc-sub-1';

      if (!unitScores[subId]) unitScores[subId] = { correct: 0, total: 0, avgTimeSec: 0 };
      const prevTimeTotal = unitScores[subId].avgTimeSec * unitScores[subId].total;
      unitScores[subId].total += 1;
      if (isCorrect) unitScores[subId].correct += 1;
      unitScores[subId].avgTimeSec = Number(((prevTimeTotal + timeSec) / unitScores[subId].total).toFixed(1));

      const accPct = isCorrect ? 100 : 0;
      const quadrant = classifyLearningQuadrant(accPct, timeSec);
      topicMasteryUpdates.push({
        topic_id: q.topic_id,
        attempts_count: 1,
        correct_count: isCorrect ? 1 : 0,
        avg_time_seconds: timeSec,
        mastery_score: accPct,
        quadrant,
        remediation_required: quadrant === 'slow_wrong' || !isCorrect,
      });
    }

    const curatedUnitOrder = buildCuratedUnitOrder(backgroundTrack, unitScores);
    const completedAt = new Date().toISOString();

    const profilePayload = {
      exam_id: UGC_NET_EXAM_ID,
      background_track: backgroundTrack,
      pace_tier: paceTier,
      daily_minutes: dailyMinutes,
      study_medium: studyMedium,
      diagnostic_completed_at: completedAt,
      diagnostic_scores: unitScores,
      curated_unit_order: curatedUnitOrder,
    };

    // Persist to Supabase when authenticated & keys exist
    let persisted = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && serviceRole && !supabaseUrl.includes('placeholder') && !serviceRole.includes('placeholder')) {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      if (user) {
        const admin = createAdminClient();
        await admin.from('learner_profiles').upsert({ user_id: user.id, ...profilePayload }, { onConflict: 'user_id' });
        for (const tm of topicMasteryUpdates) {
          await admin.from('user_topic_mastery').upsert(
            { user_id: user.id, ...tm, last_practiced_at: completedAt },
            { onConflict: 'user_id,topic_id' }
          );
        }
        persisted = true;
      }
    }

    const res = NextResponse.json({
      success: true,
      persisted,
      profile: profilePayload,
      topicMasteryCount: topicMasteryUpdates.length,
    });

    // Store lightweight demo fallback cookie so demo sessions retain their curated roadmap immediately
    res.cookies.set('paper1_learner_profile', JSON.stringify(profilePayload), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });

    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save diagnostic';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
