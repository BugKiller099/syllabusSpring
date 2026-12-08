import React from 'react';
import { notFound } from 'next/navigation';
import { ContentService } from '@/lib/services/contentService';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { BpscTreHubClient } from './BpscTreHubClient';
import { BPSC_NOTES } from '@/lib/services/bpscTreData';

export const metadata = {
  title: 'BPSC TRE 4.0 Computer Science (PGT) | SyllabusSpring',
  description:
    'Dedicated preparation hub for BPSC TRE 4.0 Higher Secondary (Classes 11–12) Computer Science. 150-mark pattern, 3-part scheme, authentic PYQs from TRE 1.0, 2.0, 3.0, and signature 5-option CBT practice.',
};

export default async function BpscTreHubPage() {
  const exam = await ContentService.getExamBySlug('bpsc-tre-4-0');
  if (!exam) {
    notFound();
  }

  const papers = await ContentService.getPapersByExamId(exam.id);
  const activePaper = papers[0];
  const subjects = activePaper ? await ContentService.getSubjectsByPaperId(activePaper.id) : [];
  
  // Fetch chapters for all subjects
  const chaptersMap: Record<string, any[]> = {};
  for (const sub of subjects) {
    chaptersMap[sub.id] = await ContentService.getChaptersBySubjectId(sub.id);
  }

  // Fetch BPSC authentic questions
  const allQuestions = await ContentService.getQuestions();
  const bpscQuestions = allQuestions.filter(
    (q) => q.source?.exam_name?.includes('BPSC') || q.id.startsWith('bpsc-')
  );

  // Fetch BPSC tests
  const tests = activePaper ? await ContentService.getTestsByPaperId(activePaper.id) : [];

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <StudentSidebar className="hidden lg:flex border-slate-800 bg-slate-900 text-slate-300" />
      <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl mx-auto overflow-x-hidden">
        <BpscTreHubClient
          exam={exam}
          paper={activePaper}
          subjects={subjects}
          chaptersMap={chaptersMap}
          questions={bpscQuestions}
          tests={tests}
          notes={BPSC_NOTES}
        />
      </main>
    </div>
  );
}

