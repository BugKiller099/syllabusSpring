'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileCheck,
  PenTool,
  AlertTriangle,
  Layers,
  ArrowRight,
  Clock,
  CheckCircle2,
  Bookmark,
  Share2,
  ChevronLeft,
} from 'lucide-react';
import { Chapter, Topic, RevisionNote, Question } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { QuestionCard } from '@/components/questions/QuestionCard';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

interface ChapterWorkspaceClientProps {
  chapter: Chapter;
  topics: Topic[];
  notes: RevisionNote[];
  questions: Question[];
  initialTab?: 'overview' | 'notes' | 'pyqs' | 'practice' | 'mistakes';
}

export function ChapterWorkspaceClient({
  chapter,
  topics,
  notes,
  questions,
  initialTab = 'overview',
}: ChapterWorkspaceClientProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'pyqs' | 'practice' | 'mistakes'>(initialTab);
  const [practiceDifficulty, setPracticeDifficulty] = useState<string>('all');
  const [practiceMode, setPracticeMode] = useState<'instant' | 'exam'>('instant');

  // Filter authentic PYQs only
  const authenticPyqs = questions.filter((q) => q.question_origin === 'authentic_pyq');

  // Filter practice questions (pyq_style + original_practice)
  let practiceQuestions = questions.filter((q) => q.question_origin !== 'authentic_pyq');
  if (practiceQuestions.length === 0) {
    // If no synthetic practice yet, include all questions for practice
    practiceQuestions = questions;
  }
  if (practiceDifficulty !== 'all') {
    practiceQuestions = practiceQuestions.filter((q) => q.difficulty === practiceDifficulty);
  }

  // Sample mistakes for demonstration
  const chapterMistakes = questions.slice(0, 1);

  return (
    <div className="space-y-6">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/exams/bihar-stet-2026" className="flex items-center hover:text-blue-600 transition-colors">
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Syllabus Explorer</span>
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">{chapter.name}</span>
      </div>

      {/* Chapter Workspace Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                Chapter Workspace
              </Badge>
              <Badge variant="published" className="text-xs">
                Verified Content
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
              {chapter.name}
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {chapter.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setActiveTab('notes')}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
            >
              <BookOpen className="h-4 w-4 mr-1.5" />
              Read Notes
            </Button>
            <Button
              onClick={() => setActiveTab('pyqs')}
              variant="outline"
              className="border-slate-300"
            >
              <FileCheck className="h-4 w-4 mr-1.5 text-emerald-600" />
              Solve PYQs ({authenticPyqs.length})
            </Button>
          </div>
        </div>

        {/* Workspace 5-Tab Navigation Bar */}
        <div className="flex overflow-x-auto border-b border-slate-200 gap-1 pt-2 -mb-2">
          {(
            [
              ['overview', 'Overview', BookOpen, null],
              ['notes', 'Revision Notes', FileCheck, notes.length],
              ['pyqs', 'Authentic PYQs', FileCheck, authenticPyqs.length],
              ['practice', 'Practice Quiz', PenTool, practiceQuestions.length],
              ['mistakes', 'Mistakes', AlertTriangle, chapterMistakes.length],
            ] as const
          ).map(([tabKey, label, Icon, count]) => {
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer',
                  isActive
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                )}
              >
                <span>{label}</span>
                {count !== null && (
                  <span
                    className={cn(
                      'text-xs px-2 py-0.5 rounded-full font-medium',
                      isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Topic Checklist */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="h-4 w-4 text-blue-600" />
                Topics in this Chapter
              </h2>
              <div className="divide-y divide-slate-100">
                {topics.map((t, index) => (
                  <div key={t.id} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-800">
                        {index + 1}. {t.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{t.description}</div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setActiveTab('notes')}
                      className="text-xs text-blue-600 hover:text-blue-700"
                    >
                      Read Note →
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Study Recommendation */}
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Recommended Study Path
                </div>
                <div className="text-sm text-slate-800 font-medium mt-1">
                  Read the high-yield revision notes, then attempt the {authenticPyqs.length} authentic PYQs.
                </div>
              </div>
              <Button
                onClick={() => setActiveTab('notes')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs whitespace-nowrap"
              >
                Start Study
              </Button>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Chapter Content Breakdown</h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Published Revision Guides</span>
                  <span className="font-semibold text-slate-900">{notes.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Authentic Past PYQs</span>
                  <span className="font-semibold text-emerald-700">{authenticPyqs.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Practice Problems</span>
                  <span className="font-semibold text-blue-700">{practiceQuestions.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Mistakes Awaiting Retry</span>
                  <span className="font-semibold text-amber-700">{chapterMistakes.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REVISION NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-6 max-w-4xl">
          {notes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Revision notes for this chapter are currently in draft or review queue.
            </div>
          ) : (
            notes.map((note) => (
              <article
                key={note.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
              >
                <div className="border-b border-slate-100 pb-4">
                  <Badge variant="outline" className="text-xs bg-slate-50">
                    Version {note.version} • Published Guide
                  </Badge>
                  <h2 className="text-2xl font-bold text-slate-900 mt-2">{note.title}</h2>
                </div>

                {/* Rich Markdown formatted content */}
                <MarkdownView content={note.content} />
              </article>
            ))
          )}
        </div>
      )}

      {/* TAB 3: AUTHENTIC PYQS */}
      {activeTab === 'pyqs' && (
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-emerald-600" />
              Authentic Past-Year Exam Questions
            </h2>
            <Badge variant="authentic_pyq">Official BSEB Papers</Badge>
          </div>

          {authenticPyqs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              No authentic past-year questions tagged to this chapter yet.
            </div>
          ) : (
            authenticPyqs.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                mode="study"
                showExplanationImmediately={false}
              />
            ))
          )}
        </div>
      )}

      {/* TAB 4: PRACTICE QUIZ */}
      {activeTab === 'practice' && (
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <PenTool className="h-5 w-5 text-blue-600" />
                Chapter Practice Quiz
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Practice chapter-wise questions with instant feedback or test mode.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={practiceDifficulty}
                onChange={(e) => setPracticeDifficulty(e.target.value)}
                className="text-xs rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              <Button
                size="sm"
                variant={practiceMode === 'instant' ? 'default' : 'outline'}
                onClick={() => setPracticeMode(practiceMode === 'instant' ? 'exam' : 'instant')}
                className="text-xs"
              >
                {practiceMode === 'instant' ? 'Instant Feedback' : 'Exam Mode'}
              </Button>
            </div>
          </div>

          {practiceQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              mode={practiceMode === 'instant' ? 'practice' : 'cbt'}
            />
          ))}
        </div>
      )}

      {/* TAB 5: MISTAKES */}
      {activeTab === 'mistakes' && (
        <div className="space-y-4 max-w-4xl">
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <h2 className="text-base font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Chapter Mistake Notebook
            </h2>
            <p className="text-xs text-amber-800 mt-0.5">
              Review questions from this chapter that you previously answered incorrectly. Retrying these reinforces long-term retention.
            </p>
          </div>

          {chapterMistakes.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              mode="review"
              showExplanationImmediately={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

