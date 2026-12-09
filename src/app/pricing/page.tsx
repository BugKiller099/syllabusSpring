import React from 'react';
import { cookies } from 'next/headers';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { resolveEntitlements } from '@/lib/billing/entitlementsCore.mjs';
import { PricingClient } from './PricingClient';
import type { PlanTier } from '@/types/database';

export default async function PricingPage() {
  const cookieStore = await cookies();
  const activePlan = (cookieStore.get('paper1_demo_plan')?.value || 'free') as PlanTier;
  const entitlements = resolveEntitlements(activePlan);

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <PricingClient currentPlan={entitlements.planTier} />
      </main>
    </div>
  );
}
