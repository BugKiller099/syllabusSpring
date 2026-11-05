import React from 'react';
import { ContentService } from '@/lib/services/contentService';
import { QuestionsAdminClient } from './QuestionsAdminClient';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';

export default async function AdminQuestionsPage() {
  const allQuestions = await ContentService.getQuestions();

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <QuestionsAdminClient initialQuestions={allQuestions} />
      </main>
    </div>
  );
}

