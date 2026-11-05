import React from 'react';
import { notFound } from 'next/navigation';
import { SHORT_NOTES_SUBJECTS } from '@/lib/services/shortNotesData';
import { SubjectNotesReader } from '@/components/notes/SubjectNotesReader';
import { ContentService } from '@/lib/services/contentService';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function SubjectNotesPage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subject = SHORT_NOTES_SUBJECTS.find((s) => s.slug === subjectSlug);

  if (!subject) {
    notFound();
  }

  // Fetch all authentic questions with full options, source attribution, and explanations
  const questions = await ContentService.getQuestions();

  return (
    <div className="flex min-h-screen bg-slate-950">
      <StudentSidebar className="hidden lg:flex border-slate-800 bg-slate-900 text-slate-300" />
      <main className="flex-1">
        <SubjectNotesReader subject={subject} allQuestions={questions} />
      </main>
    </div>
  );
}

