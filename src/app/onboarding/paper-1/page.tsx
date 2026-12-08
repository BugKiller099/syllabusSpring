import React from 'react';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { UGC_NET_QUESTIONS, UGC_NET_SUBJECTS } from '@/lib/services/ugcNetData';
import { OnboardingDiagnosticClient } from './OnboardingDiagnosticClient';

export default function Paper1OnboardingPage() {
  // 10 cross-unit micro-diagnostic questions (1 per unit/core skill)
  const diagnosticQuestions = [
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-101'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-201'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-301'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-401'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-501'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-601'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-701'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-801'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-901'),
    UGC_NET_QUESTIONS.find((q) => q.id === 'ugc-q-1001'),
  ].filter((q): q is NonNullable<typeof q> => Boolean(q));

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
        <OnboardingDiagnosticClient
          questions={diagnosticQuestions}
          subjects={UGC_NET_SUBJECTS}
        />
      </main>
    </div>
  );
}
