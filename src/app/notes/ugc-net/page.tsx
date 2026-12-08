import React from 'react';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { UGC_NET_NOTES, UGC_NET_SUBJECTS, UGC_NET_TOPICS } from '@/lib/services/ugcNetData';
import { UgcNetNotesClient } from './UgcNetNotesClient';

export default function UgcNetNotesPage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <UgcNetNotesClient
          notes={UGC_NET_NOTES}
          subjects={UGC_NET_SUBJECTS}
          topics={UGC_NET_TOPICS}
        />
      </main>
    </div>
  );
}
