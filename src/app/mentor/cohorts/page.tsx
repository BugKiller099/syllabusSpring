import React from 'react';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { UGC_NET_NOTES, UGC_NET_SUBJECTS } from '@/lib/services/ugcNetData';
import { CohortDashboardClient } from './CohortDashboardClient';

export default function MentorCohortsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <CohortDashboardClient
          subjects={UGC_NET_SUBJECTS}
          rescueNotes={UGC_NET_NOTES}
        />
      </main>
    </div>
  );
}
