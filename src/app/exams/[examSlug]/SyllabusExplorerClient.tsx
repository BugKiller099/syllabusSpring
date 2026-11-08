'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  FileQuestion,
  FileText,
  PenTool,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Exam, ExamPaper, Subject, Chapter, Topic } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface SyllabusExplorerClientProps {
  exam: Exam;
  papers: ExamPaper[];
  initialSubjects: Subject[];
  initialChapters: Record<string, Chapter[]>; // subjectId -> chapters
  initialTopics: Record<string, Topic[]>; // chapterId -> topics
}

export function SyllabusExplorerClient({
  exam,
  papers,
  initialSubjects,
  initialChapters,
  initialTopics,
}: SyllabusExplorerClientProps) {
  const [selectedPaperId, setSelectedPaperId] = useState(papers[0]?.id || '');
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjects[0]?.id || '');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    [initialChapters[initialSubjects[0]?.id]?.[0]?.id || '']: true,
  });
  const [completedTopicIds, setCompletedTopicIds] = useState<Record<string, boolean>>({
    'top-norm': true,
  });

  const activePaper = papers.find((p) => p.id === selectedPaperId);
  const currentSubjects = initialSubjects.filter((s) => s.exam_paper_id === selectedPaperId);
  const currentChapters = initialChapters[selectedSubjectId] || [];

  // Toggle chapter open/close
  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  // Toggle topic completion (Syllabus Tracker feature like CuriousBytes)
  const toggleTopicCompletion = (topicId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedTopicIds((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  // Calculate overall syllabus completion
  const allCurrentTopics = Object.values(initialTopics).flat();
  const completedCount = allCurrentTopics.filter((t) => completedTopicIds[t.id]).length;
  const totalTopicCount = allCurrentTopics.length || 1;
  const progressPercent = Math.round((completedCount / totalTopicCount) * 100);

  return (
    <div className="space-y-6">
      {/* Header Info Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Official Syllabus
            </Badge>
            <span className="text-xs text-slate-500">BSEB 2026 Examination Scheme</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
            {exam.name} Syllabus Explorer
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Navigate through papers, subjects, chapters, and topics. Track your completion checklist and access authentic PYQs with verified solutions.
          </p>
        </div>

        {/* Global Progress Dial / Bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 min-w-[240px] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>Overall Syllabus Completion</span>
            <span className="text-blue-600">{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} indicatorColor="bg-blue-600" />
          <div className="text-[11px] text-slate-500">
            {completedCount} of {totalTopicCount} topics mastered
          </div>
        </div>
      </div>

      {/* Paper Selector Tabs */}
      {papers.length > 1 && (
        <div className="flex border-b border-slate-200 gap-2 overflow-x-auto scrollbar-none flex-nowrap -mx-1 px-1">
          {papers.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setSelectedPaperId(p.id);
                const firstSub = initialSubjects.find((s) => s.exam_paper_id === p.id);
                if (firstSub) setSelectedSubjectId(firstSub.id);
              }}
              className={cn(
                'px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer shrink-0',
                selectedPaperId === p.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      {/* Subjects Horizontal Navigation Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {currentSubjects.map((sub) => {
          const isSelected = selectedSubjectId === sub.id;
          const chaptersCount = (initialChapters[sub.id] || []).length;

          return (
            <button
              key={sub.id}
              onClick={() => setSelectedSubjectId(sub.id)}
              className={cn(
                'rounded-xl border p-4 text-left transition-all cursor-pointer space-y-1',
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 shadow-sm ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn('text-sm font-bold', isSelected ? 'text-blue-900' : 'text-slate-900')}>
                  {sub.name}
                </span>
                <Badge variant={isSelected ? 'default' : 'secondary'} className="text-[10px]">
                  {chaptersCount} Chapters
                </Badge>
              </div>
              <p className="text-xs text-slate-500 line-clamp-1">{sub.description}</p>
            </button>
          );
        })}
      </div>

      {/* Chapters & Topics Collapsible Tree */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-600" />
            Chapters & Topics Checklist
          </h2>
          <span className="text-xs text-slate-500">
            Click any chapter to expand topics or jump into the workspace
          </span>
        </div>

        {currentChapters.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            No published chapters available in this subject yet.
          </div>
        ) : (
          <div className="space-y-3">
            {currentChapters.map((chapter) => {
              const isExpanded = !!expandedChapters[chapter.id];
              const topics = initialTopics[chapter.id] || [];

              return (
                <div
                  key={chapter.id}
                  className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all"
                >
                  {/* Chapter Header */}
                  <div
                    onClick={() => toggleChapter(chapter.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer gap-3 border-b border-slate-100"
                  >
                    <div className="flex items-start gap-3">
                      <div className="pt-0.5 text-slate-400">
                        {isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-blue-600" />
                        ) : (
                          <ChevronRight className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <div className="text-base font-semibold text-slate-900 flex items-center gap-2">
                          <span>{chapter.name}</span>
                          <Badge variant="outline" className="text-[10px] py-0">
                            {topics.length} topics
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:self-center pl-8 sm:pl-0 w-full sm:w-auto">
                      <Link
                        href={`/chapters/${chapter.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full sm:w-auto"
                      >
                        <Button
                          size="sm"
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-xs h-8"
                        >
                          Open Chapter Workspace
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Topics List (Topic Tracker) */}
                  {isExpanded && (
                    <div className="p-4 sm:p-5 bg-slate-50/40 divide-y divide-slate-100">
                      {topics.length === 0 ? (
                        <div className="text-xs text-slate-400 italic py-2">
                          No topics published under this chapter yet.
                        </div>
                      ) : (
                        topics.map((topic) => {
                          const isDone = !!completedTopicIds[topic.id];

                          return (
                            <div
                              key={topic.id}
                              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                            >
                              <div className="flex items-start gap-3">
                                <button
                                  onClick={(e) => toggleTopicCompletion(topic.id, e)}
                                  className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                                  title={isDone ? 'Mark as Incomplete' : 'Mark as Completed'}
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 fill-emerald-100" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-slate-300" />
                                  )}
                                </button>
                                <div>
                                  <div
                                    className={cn(
                                      'text-sm font-medium transition-colors',
                                      isDone ? 'text-slate-500 line-through' : 'text-slate-800'
                                    )}
                                  >
                                    {topic.name}
                                  </div>
                                  {topic.description && (
                                    <div className="text-xs text-slate-500 mt-0.5">
                                      {topic.description}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Quick study action pills */}
                              <div className="flex items-center gap-2 pl-7 sm:pl-0">
                                <Link href={`/chapters/${chapter.slug}/notes`}>
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 px-2.5 py-1 rounded-md transition-colors">
                                    <FileText className="h-3 w-3 text-blue-500" />
                                    Read Notes
                                  </span>
                                </Link>
                                <Link href={`/chapters/${chapter.slug}/practice`}>
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 hover:border-emerald-400 hover:text-emerald-700 px-2.5 py-1 rounded-md transition-colors">
                                    <PenTool className="h-3 w-3 text-emerald-600" />
                                    Practice PYQs
                                  </span>
                                </Link>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

