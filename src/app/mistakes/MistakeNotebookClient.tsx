'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Filter,
  Bookmark,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { Question, ErrorCategory } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { QuestionCard } from '@/components/questions/QuestionCard';
import { cn } from '@/lib/utils';

interface MistakeItem {
  id: string;
  question: Question;
  errorCategory: ErrorCategory;
  personalNote: string;
  isReviewed: boolean;
}

interface MistakeNotebookClientProps {
  initialMistakes: MistakeItem[];
}

export function MistakeNotebookClient({ initialMistakes }: MistakeNotebookClientProps) {
  const [mistakes, setMistakes] = useState<MistakeItem[]>(initialMistakes);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterReviewed, setFilterReviewed] = useState<'all' | 'pending' | 'reviewed'>('pending');

  const toggleReviewed = (id: string) => {
    setMistakes((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isReviewed: !m.isReviewed } : m))
    );
  };

  const filtered = mistakes.filter((m) => {
    if (selectedCategory !== 'all' && m.errorCategory !== selectedCategory) {
      return false;
    }
    if (filterReviewed === 'pending' && m.isReviewed) return false;
    if (filterReviewed === 'reviewed' && !m.isReviewed) return false;
    return true;
  });

  const categoryLabels: Record<ErrorCategory, string> = {
    conceptual: 'Conceptual Gap',
    application: 'Application Error',
    calculation: 'Calculation Error',
    misread: 'Misread Question',
    guessing: 'Guess / Unsure',
    other: 'Other',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-amber-100 text-amber-900 border-amber-300 text-xs">
            Revision Tool
          </Badge>
          <span className="text-xs text-amber-800 font-medium">Deliberate Practice</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Personal Mistake Notebook
        </h1>
        <p className="text-sm text-slate-700 max-w-2xl leading-relaxed">
          The fastest way to improve your score is to eliminate recurring errors. Review previous mistakes, analyze your personal notes, and retry questions until mastered.
        </p>
      </div>

      {/* Filter Tabs by Category */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs overflow-x-auto scrollbar-none pb-1 sm:pb-0 sm:flex-wrap -mx-1 px-1">
          <span className="text-slate-500 font-medium mr-1 shrink-0">Error:</span>
          {(['all', 'conceptual', 'application', 'calculation', 'misread', 'guessing'] as const).map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 font-medium transition-colors cursor-pointer shrink-0 text-xs',
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                )}
              >
                {cat === 'all' ? 'All Errors' : categoryLabels[cat as ErrorCategory]}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
          <select
            value={filterReviewed}
            onChange={(e) => setFilterReviewed(e.target.value as any)}
            className="w-full sm:w-auto rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 text-xs"
          >
            <option value="pending">Awaiting Revision</option>
            <option value="reviewed">Mastered / Reviewed</option>
            <option value="all">Show All</option>
          </select>
        </div>
      </div>

      {/* Mistakes List */}
      <div className="space-y-6">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3 bg-white">
            <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="text-slate-900 font-bold text-base">
              No mistakes found in this category!
            </div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Any questions you answer incorrectly in chapter quizzes or tests will automatically appear here for targeted revision.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
            >
              {/* Category Tag & Personal Note */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-800 font-bold text-xs">
                    {categoryLabels[item.errorCategory]}
                  </Badge>
                  {item.isReviewed && (
                    <Badge variant="published" className="text-xs">
                      Reviewed & Mastered
                    </Badge>
                  )}
                </div>

                <Button
                  size="sm"
                  variant={item.isReviewed ? 'outline' : 'secondary'}
                  onClick={() => toggleReviewed(item.id)}
                  className="text-xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                  {item.isReviewed ? 'Mark as Needs Practice' : 'Mark as Reviewed'}
                </Button>
              </div>

              {/* Personal Learning Note */}
              {item.personalNote && (
                <div className="rounded-lg bg-amber-50/70 border border-amber-200/70 p-3 text-xs text-amber-950">
                  <span className="font-bold">Your Personal Note:</span> {item.personalNote}
                </div>
              )}

              {/* Question Card */}
              <QuestionCard
                question={item.question}
                mode="study"
                showExplanationImmediately={true}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

