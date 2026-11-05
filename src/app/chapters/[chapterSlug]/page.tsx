import React from 'react';
import { notFound } from 'next/navigation';
import { ContentService } from '@/lib/services/contentService';
import { ChapterWorkspaceClient } from './ChapterWorkspaceClient';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function ChapterPage({
  params,
  searchParams,
}: {
  params: Promise<{ chapterSlug: string }>;
  searchParams?: Promise<{ tab?: string }>;
}) {
  const { chapterSlug } = await params;
  const sParams = searchParams ? await searchParams : {};
  const chapter = await ContentService.getChapterBySlug(chapterSlug);

  if (!chapter) {
    notFound();
  }

  const topics = await ContentService.getTopicsByChapterId(chapter.id);
  const notes = await ContentService.getNotesByChapterSlug(chapterSlug);
  const questions = await ContentService.getQuestions({ chapterId: chapter.id });

  const initialTab = (sParams?.tab as any) || 'overview';

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <ChapterWorkspaceClient
          chapter={chapter}
          topics={topics}
          notes={notes}
          questions={questions}
          initialTab={initialTab}
        />
      </main>
    </div>
  );
}

