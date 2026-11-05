import React from 'react';
import { ContentService } from '@/lib/services/contentService';
import { PyqExplorerClient } from './PyqExplorerClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function PyqExplorerPage() {
  const allQuestions = await ContentService.getQuestions();
  const exam = await ContentService.getExamBySlug('bihar-stet-2026');
  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];
  const subjects = papers[0] ? await ContentService.getSubjectsByPaperId(papers[0].id) : [];
  const chapters = subjects[0] ? await ContentService.getChaptersBySubjectId(subjects[0].id) : [];

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PyqExplorerClient
          initialQuestions={allQuestions}
          subjects={subjects}
          chapters={chapters}
        />
      </main>
    </div>
  );
}

