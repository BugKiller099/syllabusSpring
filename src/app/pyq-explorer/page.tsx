import React from 'react';
import { ContentService } from '@/lib/services/contentService';
import { PyqExplorerClient } from './PyqExplorerClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function PyqExplorerPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const sp = await searchParams;
  const activeSlug = sp.exam || 'ugc-net';
  const exam =
    (await ContentService.getExamBySlug(activeSlug)) ||
    (await ContentService.getExamBySlug('bihar-stet-2026'));

  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];
  const subjects = papers[0] ? await ContentService.getSubjectsByPaperId(papers[0].id) : [];
  const chapterLists = await Promise.all(subjects.map((s) => ContentService.getChaptersBySubjectId(s.id)));
  const chapters = chapterLists.flat();

  const allQuestions = await ContentService.getQuestions();
  const topicLists = await Promise.all(chapters.map((c) => ContentService.getTopicsByChapterId(c.id)));
  const examTopicIds = new Set(topicLists.flat().map((t) => t.id));
  const scopedQuestions =
    examTopicIds.size > 0
      ? allQuestions.filter((q) => examTopicIds.has(q.topic_id))
      : allQuestions;

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PyqExplorerClient
          initialQuestions={scopedQuestions}
          subjects={subjects}
          chapters={chapters}
        />
      </main>
    </div>
  );
}
