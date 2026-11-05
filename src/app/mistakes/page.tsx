import React from 'react';
import { ContentService } from '@/lib/services/contentService';
import { MistakeNotebookClient } from './MistakeNotebookClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function MistakesPage() {
  const allQuestions = await ContentService.getQuestions();

  // Initial demonstration mistake items
  const initialMistakes = [
    {
      id: 'm-1',
      question: allQuestions[0],
      errorCategory: 'conceptual' as const,
      personalNote: 'Remember that 3NF removes transitive dependencies, while 2NF removes partial dependencies.',
      isReviewed: false,
    },
    {
      id: 'm-2',
      question: allQuestions[2] || allQuestions[0],
      errorCategory: 'misread' as const,
      personalNote: 'Carefully read the question prompt: it asked for Anderson & Krathwohl 2001 revised taxonomy (Creating), not the 1956 original (Evaluation).',
      isReviewed: false,
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <MistakeNotebookClient initialMistakes={initialMistakes} />
      </main>
    </div>
  );
}

