import React from 'react';
import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { classifyLearningQuadrant } from '@/lib/services/adaptiveSequencerCore.mjs';
import { UGC_NET_CHAPTERS, UGC_NET_SUBJECTS, UGC_NET_TOPICS } from '@/lib/services/ugcNetData';
import { AnalyticsClient, type LiveUnitMetric } from './AnalyticsClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function AnalyticsPage() {
  const cookieStore = await cookies();

  const chapToSub = new Map(UGC_NET_CHAPTERS.map((c) => [c.id, c.subject_id]));
  const topicToSub = new Map(UGC_NET_TOPICS.map((t) => [t.id, chapToSub.get(t.chapter_id) || 'ugc-sub-1']));

  const metricsMap = new Map<string, { attempts: number; correct: number; totalSec: number }>();

  // 1. Hydrate from authenticated Supabase mastery rows when available
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: mastery } = await supabase
          .from('user_topic_mastery')
          .select('*')
          .eq('user_id', user.id);
        if (mastery && mastery.length > 0) {
          for (const row of mastery) {
            const subId = topicToSub.get(row.topic_id) || 'ugc-sub-1';
            const prev = metricsMap.get(subId) || { attempts: 0, correct: 0, totalSec: 0 };
            metricsMap.set(subId, {
              attempts: prev.attempts + (row.attempts_count || 0),
              correct: prev.correct + (row.correct_count || 0),
              totalSec: prev.totalSec + Number(row.avg_time_seconds || 0) * (row.attempts_count || 0),
            });
          }
        }
      }
    } catch {
      // ignore offline fallback
    }
  }

  // 2. Merge cookie telemetry from onboarding diagnostic & recent CBT attempts
  const profileCookie = cookieStore.get('paper1_learner_profile')?.value;
  if (profileCookie) {
    try {
      const profile = JSON.parse(profileCookie);
      for (const [subId, stats] of Object.entries<any>(profile.diagnostic_scores || {})) {
        const prev = metricsMap.get(subId) || { attempts: 0, correct: 0, totalSec: 0 };
        metricsMap.set(subId, {
          attempts: prev.attempts + (stats.total || 0),
          correct: prev.correct + (stats.correct || 0),
          totalSec: prev.totalSec + (stats.avgTimeSec || 0) * (stats.total || 0),
        });
      }
    } catch {
      // ignore invalid JSON
    }
  }

  const telemetryCookie = cookieStore.get('paper1_recent_telemetry')?.value;
  let recentTest: { testId: string; score: number; totalTimeSec: number; submittedAt: string } | null = null;
  if (telemetryCookie) {
    try {
      const t = JSON.parse(telemetryCookie);
      recentTest = {
        testId: t.testId,
        score: Number(t.score || 0),
        totalTimeSec: Number(t.totalTimeSec || 0),
        submittedAt: t.submittedAt,
      };
      for (const r of t.responses || []) {
        const subId = topicToSub.get(r.topicId) || 'ugc-sub-1';
        const prev = metricsMap.get(subId) || { attempts: 0, correct: 0, totalSec: 0 };
        metricsMap.set(subId, {
          attempts: prev.attempts + 1,
          correct: prev.correct + (r.isCorrect ? 1 : 0),
          totalSec: prev.totalSec + Number(r.timeSpentSec || 35),
        });
      }
    } catch {
      // ignore invalid JSON
    }
  }

  const unitMetrics: LiveUnitMetric[] = UGC_NET_SUBJECTS.map((sub) => {
    const agg = metricsMap.get(sub.id);
    const attempts = agg?.attempts || 0;
    const accuracy = attempts > 0 ? Math.round((agg!.correct / attempts) * 100) : 0;
    const avgTimeSec = attempts > 0 ? Math.round(agg!.totalSec / attempts) : 0;
    return {
      subjectId: sub.id,
      unitName: sub.name.replace(/^Unit [IVX]+:\s*/, ''),
      attempts,
      accuracy,
      avgTimeSec,
      quadrant: attempts > 0 ? classifyLearningQuadrant(accuracy, avgTimeSec) : 'slow_wrong',
    };
  });

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <AnalyticsClient liveUnitMetrics={unitMetrics} recentTest={recentTest} />
      </main>
    </div>
  );
}
