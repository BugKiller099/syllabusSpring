import React from 'react';
import { notFound } from 'next/navigation';
import { ContentService } from '@/lib/services/contentService';
import { SyllabusExplorerClient } from './SyllabusExplorerClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { Chapter, Topic } from '@/types/database';

export default async function ExamSlugPage({
  params,
}: {
  params: Promise<{ examSlug: string }>;
}) {
  const { examSlug } = await params;
  const exam = await ContentService.getExamBySlug(examSlug);

  if (!exam) {
    notFound();
  }

  const papers = await ContentService.getPapersByExamId(exam.id);
  const activePaper = papers[0];
  const subjects = activePaper ? await ContentService.getSubjectsByPaperId(activePaper.id) : [];

  const initialChapters: Record<string, Chapter[]> = {};
  const initialTopics: Record<string, Topic[]> = {};

  for (const sub of subjects) {
    const chaps = await ContentService.getChaptersBySubjectId(sub.id);
    initialChapters[sub.id] = chaps;

    for (const chap of chaps) {
      const tops = await ContentService.getTopicsByChapterId(chap.id);
      initialTopics[chap.id] = tops;
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <SyllabusExplorerClient
          exam={exam}
          papers={papers}
          initialSubjects={subjects}
          initialChapters={initialChapters}
          initialTopics={initialTopics}
        />
      </main>
    </div>
  );
}

