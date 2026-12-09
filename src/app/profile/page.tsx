import React from 'react';
import { cookies } from 'next/headers';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { ProfileClient } from './ProfileClient';
import type { JoinedCohortInfo } from '@/components/cohorts/CohortJoinBanner';
import { UGC_NET_NOTES } from '@/lib/services/ugcNetData';

export default async function ProfilePage() {
  const cookieStore = await cookies();

  let initialFullName = 'UGC NET Paper 1 Aspirant';
  let initialDailyGoal = '30';
  let initialPreferredLang = 'both';
  const prefsRaw = cookieStore.get('paper1_learner_preferences')?.value;
  if (prefsRaw) {
    try {
      const prefs = JSON.parse(prefsRaw);
      if (prefs?.fullName) initialFullName = String(prefs.fullName);
      if (prefs?.dailyGoal) initialDailyGoal = String(prefs.dailyGoal);
      if (prefs?.preferredLang) initialPreferredLang = String(prefs.preferredLang);
    } catch {
      // Ignore malformed preference cookie
    }
  }

  let initialCohort: JoinedCohortInfo | null = null;
  const cohortRaw = cookieStore.get('paper1_joined_cohort')?.value;
  if (cohortRaw) {
    try {
      initialCohort = JSON.parse(cohortRaw);
    } catch {
      initialCohort = null;
    }
  }

  let rescueNoteIdOverride: string | null = null;
  let rescueNoteTitleOverride: string | null = null;
  const rescueRaw = cookieStore.get('paper1_cohort_rescue')?.value;
  if (rescueRaw) {
    try {
      const parsedRescue = JSON.parse(rescueRaw);
      if (parsedRescue?.noteId) {
        rescueNoteIdOverride = parsedRescue.noteId;
        rescueNoteTitleOverride =
          UGC_NET_NOTES.find((n) => n.id === parsedRescue.noteId)?.title || null;
      }
    } catch {
      // Ignore malformed rescue cookie
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
        <ProfileClient
          initialFullName={initialFullName}
          initialDailyGoal={initialDailyGoal}
          initialPreferredLang={initialPreferredLang}
          initialCohort={initialCohort}
          rescueNoteIdOverride={rescueNoteIdOverride}
          rescueNoteTitleOverride={rescueNoteTitleOverride}
        />
      </main>
    </div>
  );
}
