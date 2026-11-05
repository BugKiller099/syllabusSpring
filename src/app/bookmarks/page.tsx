import React from 'react';
import { Bookmark, FileCheck, ArrowRight } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { QuestionCard } from '@/components/questions/QuestionCard';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { Badge } from '@/components/ui/badge';

export default async function BookmarksPage() {
  const allQuestions = await ContentService.getQuestions();
  // Demo bookmarked questions
  const bookmarkedQuestions = allQuestions.slice(0, 2);

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div>
          <Badge variant="outline" className="bg-amber-50 text-amber-800 border-amber-200 text-xs">
            Saved Collection
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
            Bookmarked Questions
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Quickly revisit high-yield questions, tricky concepts, and authentic past-year questions you have flagged for revision.
          </p>
        </div>

        <div className="space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-2 bg-white">
              <div className="text-slate-700 font-bold text-base">No questions bookmarked yet.</div>
              <p className="text-xs text-slate-500">
                Click the bookmark icon on any question card in the PYQ Explorer or Practice Quiz to save it here.
              </p>
            </div>
          ) : (
            bookmarkedQuestions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                mode="study"
                isBookmarked={true}
                showExplanationImmediately={false}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

