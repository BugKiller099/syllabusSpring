import React from 'react';
import { cookies } from 'next/headers';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { UGC_NET_NOTES, UGC_NET_SUBJECTS, UGC_NET_TOPICS } from '@/lib/services/ugcNetData';
import { resolveEntitlements } from '@/lib/billing/entitlementsCore.mjs';
import type { PlanTier } from '@/types/database';
import { UgcNetNotesClient } from './UgcNetNotesClient';

export default async function UgcNetNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ note?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const planTier = (cookieStore.get('paper1_demo_plan')?.value || 'free') as PlanTier;
  const entitlements = resolveEntitlements(planTier);

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <UgcNetNotesClient
          notes={UGC_NET_NOTES}
          subjects={UGC_NET_SUBJECTS}
          topics={UGC_NET_TOPICS}
          isPro={entitlements.canAccessAllBilingualNotes}
          initialNoteId={sp.note}
        />
      </main>
    </div>
  );
}
