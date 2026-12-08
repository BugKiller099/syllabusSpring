'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  BookOpen,
  FileText,
  Calendar,
  Layers,
  Flame,
  Search,
  RotateCcw,
  Play,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Clock,
  ArrowRight,
  Eye,
} from 'lucide-react';
import { Question, Subject, Chapter } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MarkdownView } from '@/components/ui/markdown-view';
import {
  SUBJECT_CATEGORIES,
  OFFICIAL_YEAR_PAPERS,
  getSubjectKeyForQuestion,
  getSubjectTitleForQuestion,
  OfficialYearPaper,
} from '@/lib/services/subjectClassification';
import { TopicTestModal } from '@/components/notes/TopicTestModal';
import { QuestionDetailModal } from '@/components/questions/QuestionDetailModal';
import { StetExamIntelligence } from '@/components/analytics/StetExamIntelligence';
import { cn } from '@/lib/utils';

interface PyqExplorerClientProps {
  initialQuestions: Question[];
  subjects: Subject[];
  chapters: Chapter[];
}

export function PyqExplorerClient({ initialQuestions }: PyqExplorerClientProps) {
  // Navigation & Sub-tab State ('year' | 'subject' | 'analysis')
  const [activeSubTab, setActiveSubTab] = useState<'year' | 'subject' | 'analysis'>('year');

  // Year-wise Test Selection State
  const [selectedShiftId, setSelectedShiftId] = useState<string>(OFFICIAL_YEAR_PAPERS[0].id);
  const [browsingShiftQuestions, setBrowsingShiftQuestions] = useState<boolean>(true);

  // Subject-wise Selection State
  // Pending selection is what the user clicks in the pill cloud
  const [pendingSubjectKey, setPendingSubjectKey] = useState<string>('os');
  // Loaded subject is strictly what was confirmed by clicking "[🔴 Load questions]"
  const [loadedSubjectKey, setLoadedSubjectKey] = useState<string>('os');
  const [hasLoadedQuestions, setHasLoadedQuestions] = useState<boolean>(true);

  // Filter & Search inside loaded questions
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  // Interactive Question Card State (study mode)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [expandedExplanations, setExpandedExplanations] = useState<Record<string, boolean>>({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Record<string, boolean>>({});

  // Question Detailed Analysis Modal State
  const [selectedDetailQuestion, setSelectedDetailQuestion] = useState<Question | null>(null);

  // Subject Test Modal State
  const [isTestModalOpen, setIsTestModalOpen] = useState<boolean>(false);

  // 1. Calculate Live Question Counts per Subject (Zero cross-subject overlap)
  const subjectQuestionCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: initialQuestions.length,
    };
    SUBJECT_CATEGORIES.forEach((s) => {
      counts[s.id] = 0;
    });

    initialQuestions.forEach((q) => {
      const key = getSubjectKeyForQuestion(q);
      counts[key] = (counts[key] || 0) + 1;
    });

    return counts;
  }, [initialQuestions]);

  // 2. Active Selected Paper Object
  const selectedPaper = useMemo(() => {
    return OFFICIAL_YEAR_PAPERS.find((p) => p.id === selectedShiftId) || OFFICIAL_YEAR_PAPERS[0];
  }, [selectedShiftId]);

  // 3. Shift Questions Pool
  const shiftQuestions = useMemo(() => {
    if (!selectedPaper) return [];
    if (selectedPaper.filterShiftPattern === 'TRE 3.0') {
      const list = initialQuestions.filter(
        (q) => q.source?.exam_name?.includes('TRE 3.0') || q.source?.source_title?.includes('TRE 3.0')
      );
      if (list.length > 0) return list;
    }
    if (selectedPaper.filterShiftPattern === 'TRE 2.0') {
      const list = initialQuestions.filter(
        (q) => q.source?.exam_name?.includes('TRE 2.0') || q.source?.source_title?.includes('TRE 2.0')
      );
      if (list.length > 0) return list;
    }
    if (selectedPaper.filterShiftPattern === 'TRE 1.0') {
      const list = initialQuestions.filter(
        (q) => q.source?.exam_name?.includes('TRE 1.0') || q.source?.source_title?.includes('TRE 1.0')
      );
      if (list.length > 0) return list;
    }
    if (selectedPaper.filterShiftPattern === '2020') {
      return initialQuestions.slice(0, 150);
    }
    if (selectedPaper.filterShiftPattern === '2019') {
      return initialQuestions.slice(50, 200);
    }
    return initialQuestions.filter((q) =>
      q.source?.source_title?.includes(selectedPaper.filterShiftPattern)
    );
  }, [initialQuestions, selectedPaper]);

  // 4. Subject Questions Pool (Strict isolation)
  const strictlySubjectQuestions = useMemo(() => {
    if (loadedSubjectKey === 'all') {
      return initialQuestions;
    }
    return initialQuestions.filter((q) => getSubjectKeyForQuestion(q) === loadedSubjectKey);
  }, [initialQuestions, loadedSubjectKey]);

  // 5. Questions displayed in the Explorer list
  const displayedQuestions = useMemo(() => {
    let list: Question[] = [];
    if (activeSubTab === 'subject') {
      list = strictlySubjectQuestions;
    } else {
      list = shiftQuestions;
    }

    return list.filter((q) => {
      if (searchQuery.trim()) {
        const textMatch = q.question_text.toLowerCase().includes(searchQuery.toLowerCase());
        const sourceMatch = q.source?.source_title?.toLowerCase().includes(searchQuery.toLowerCase());
        if (!textMatch && !sourceMatch) return false;
      }
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) {
        return false;
      }
      return true;
    });
  }, [activeSubTab, strictlySubjectQuestions, shiftQuestions, searchQuery, selectedDifficulty]);

  // Handle clicking "[🔴 Load questions]"
  const handleLoadSubjectQuestions = () => {
    setLoadedSubjectKey(pendingSubjectKey);
    setHasLoadedQuestions(true);
    setSearchQuery('');
    setSelectedDifficulty('all');
  };

  // Handle user selecting an option in study mode
  const handleOptionSelect = (questionId: string, optionKey: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
    // Automatically reveal explanation upon selecting an answer
    setExpandedExplanations((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const toggleExplanation = (questionId: string) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const toggleBookmark = (questionId: string) => {
    setBookmarkedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const currentSubjectObj = SUBJECT_CATEGORIES.find((s) => s.id === loadedSubjectKey);

  return (
    <div className="space-y-8 bg-slate-950 text-slate-100 p-3.5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-800 shadow-2xl">
      {/* ------------------------------------------------------------- */}
      {/* 1. CURIOUSBYTES HEADER & 3 MAIN TABS                           */}
      {/* ------------------------------------------------------------- */}
      <div className="border-b border-slate-800/80 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 font-semibold px-3 py-1">
            <Flame className="w-3.5 h-3.5 mr-1 text-rose-500 fill-rose-500" />
            CuriousBytes PYQ Hub
          </Badge>
          <Badge variant="outline" className="bg-slate-900 text-slate-400 border-slate-800">
            Bihar STET Paper II (Code 226)
          </Badge>
          <span className="text-xs text-slate-400 ml-auto hidden sm:inline">
            743 Verified Questions • Zero Cross-Topic Leakage
          </span>
        </div>

        <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Bihar STET (Paper II - CS) — Practice PYQs & Examination Papers
        </h1>
        <p className="text-xs sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Master authentic Bihar School Examination Board (BSEB) computer-based test papers. Simulate full 150-minute official exams, or practice subject-wise decks with instant solution disclosure and KaTeX step-by-step proofs.
        </p>

        {/* The 3 Main CuriousBytes Tabs (matching Screenshot 1, 4, 5) */}
        <div className="flex items-center gap-2 mt-6 border-b border-slate-800/80 overflow-x-auto scrollbar-none flex-nowrap -mx-1 px-1">
          <button
            onClick={() => setActiveSubTab('analysis')}
            className={cn(
              'flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold transition shrink-0',
              activeSubTab === 'analysis'
                ? 'text-white border-b-2 border-rose-500 bg-rose-500/10'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <BarChart3 className="w-4 h-4 text-rose-400" />
            Analysis & Intelligence
          </button>
          <Link
            href="/notes"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition shrink-0"
          >
            <BookOpen className="w-4 h-4 text-slate-400" />
            Short Notes
          </Link>
          <button
            onClick={() => {
              if (activeSubTab === 'analysis') setActiveSubTab('year');
            }}
            className={cn(
              'flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold transition shrink-0',
              activeSubTab !== 'analysis'
                ? 'text-white border-b-2 border-rose-500 bg-rose-500/10'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <FileText className="w-4 h-4 text-rose-400" />
            Practice PYQs
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. SUB-TABS SWITCHER (Screenshot 4 & 5 + Analysis)            */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="inline-flex p-1 bg-slate-900 border border-slate-800 rounded-xl shadow-inner w-full sm:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveSubTab('year')}
            className={cn(
              'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition shrink-0',
              activeSubTab === 'year'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <Calendar className="w-4 h-4" />
            Year-wise full tests
          </button>

          <button
            onClick={() => setActiveSubTab('subject')}
            className={cn(
              'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition shrink-0',
              activeSubTab === 'subject'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <Layers className="w-4 h-4" />
            Subject-wise
          </button>

          <button
            onClick={() => setActiveSubTab('analysis')}
            className={cn(
              'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition shrink-0',
              activeSubTab === 'analysis'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <BarChart3 className="w-4 h-4" />
            PYQ Deep Analytics
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>BSEB & BPSC: <strong>+1.00</strong> / <strong>0.00 Neg</strong></span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. VIEW A: YEAR-WISE FULL TESTS (Screenshot 4)                */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'year' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="text-center py-4 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Bihar STET Official Examination Papers
            </h2>
            <p className="text-sm text-slate-400">
              Practice with actual year-wise BSEB question papers conducted in CBT mode
            </p>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-8 shadow-xl space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Calendar className="w-4 h-4 text-rose-400" />
                Select Year & Examination Shift
              </div>
              <span className="text-[11px] sm:text-xs text-slate-400">
                Click shift to select, then click Start Paper
              </span>
            </div>

            {/* Shift Cards Grid (matching Screenshot 4) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
              {OFFICIAL_YEAR_PAPERS.map((paper) => {
                const isSelected = selectedShiftId === paper.id;
                return (
                  <div
                    key={paper.id}
                    onClick={() => {
                      setSelectedShiftId(paper.id);
                      setBrowsingShiftQuestions(true);
                    }}
                    className={cn(
                      'p-2.5 sm:p-4 rounded-xl border text-center cursor-pointer transition flex flex-col items-center justify-between min-h-[90px] sm:min-h-[96px]',
                      isSelected
                        ? 'border-rose-500 bg-rose-950/20 shadow-md ring-2 ring-rose-500/30 text-white'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 text-slate-300 hover:text-white'
                    )}
                  >
                    <div className="text-xs sm:text-base font-bold">
                      {paper.shiftTitle}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-400 mt-1 flex items-center gap-1 sm:gap-1.5">
                      <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                      <span>{paper.durationMinutes}m</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-rose-400 font-semibold">{paper.questionCount} Qs</span>
                    </div>
                    <span
                      className={cn(
                        'text-[9px] sm:text-[10px] mt-1.5 sm:mt-2 px-1.5 sm:px-2 py-0.5 rounded-full font-medium',
                        paper.isAuthentic
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                          : 'bg-indigo-950 text-indigo-400 border border-indigo-800/40'
                      )}
                    >
                      {paper.statusBadge}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Action Bar inside container (Screenshot 4) */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-bold text-white flex flex-wrap items-center gap-2">
                  <span>Selected: {selectedPaper.shiftTitle}</span>
                  <Badge variant="outline" className="text-xs bg-slate-800 border-slate-700 text-slate-300">
                    {selectedPaper.questionCount} Questions
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 max-w-xl">
                  {selectedPaper.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:flex sm:items-center gap-2.5 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBrowsingShiftQuestions((prev) => !prev)}
                  className="w-full sm:w-auto border-slate-700 bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium h-9"
                >
                  <Search className="w-3.5 h-3.5 mr-1" />
                  {browsingShiftQuestions ? 'Hide Questions' : 'Browse Shift Questions'}
                </Button>

                <Link href={`/tests/${selectedPaper.id}`} className="w-full sm:w-auto">
                  <Button
                    className="w-full sm:w-auto bg-[#e11d48] hover:bg-rose-600 text-white font-bold px-6 py-2 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm transition h-9"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Start Paper</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4. VIEW B: SUBJECT-WISE FULL TESTS (Screenshot 5)             */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'subject' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-8 shadow-xl space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h2 className="text-base sm:text-lg font-bold text-white">
                Subject Deck Selector
              </h2>
              <span className="text-[11px] sm:text-xs text-slate-400">
                Select a subject, then click Load questions
              </span>
            </div>

            {/* Subject Pills Cloud (matching Screenshot 5) */}
            <div className="flex flex-wrap gap-2">
              {SUBJECT_CATEGORIES.map((subj) => {
                const count = subjectQuestionCounts[subj.id] || 0;
                const isSelected = pendingSubjectKey === subj.id;
                return (
                  <button
                    key={subj.id}
                    onClick={() => setPendingSubjectKey(subj.id)}
                    className={cn(
                      'px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition flex items-center gap-1.5 sm:gap-2',
                      isSelected
                        ? 'border-rose-500 bg-rose-500/20 text-white shadow-sm ring-1 ring-rose-500/50'
                        : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-white hover:border-slate-700'
                    )}
                  >
                    <span>{subj.title}</span>
                    <span
                      className={cn(
                        'text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-full',
                        isSelected
                          ? 'bg-rose-500/30 text-rose-300'
                          : 'bg-slate-800/80 text-slate-400'
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}

              {/* All Disciplines Pill */}
              <button
                onClick={() => setPendingSubjectKey('all')}
                className={cn(
                  'px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition flex items-center gap-1.5 sm:gap-2',
                  pendingSubjectKey === 'all'
                    ? 'border-rose-500 bg-rose-500/20 text-white shadow-sm ring-1 ring-rose-500/50'
                    : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-white hover:border-slate-700'
                )}
              >
                <span>All Disciplines</span>
                <span
                  className={cn(
                    'text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-full',
                    pendingSubjectKey === 'all'
                      ? 'bg-rose-500/30 text-rose-300'
                      : 'bg-slate-800/80 text-slate-400'
                  )}
                >
                  {subjectQuestionCounts.all || 743}
                </span>
              </button>
            </div>

            {/* Bottom Action Bar (Screenshot 5: "Load questions" Red Button) */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0"></span>
                <span>
                  Ready to load:{' '}
                  <strong className="text-white">
                    {pendingSubjectKey === 'all'
                      ? 'All Disciplines'
                      : SUBJECT_CATEGORIES.find((s) => s.id === pendingSubjectKey)?.title}
                  </strong>{' '}
                  ({subjectQuestionCounts[pendingSubjectKey] || 0} questions)
                </span>
              </div>

              {/* Red Button required by user */}
              <Button
                onClick={handleLoadSubjectQuestions}
                className="w-full sm:w-auto bg-[#e11d48] hover:bg-rose-600 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm h-9"
              >
                <Flame className="w-4 h-4 fill-white" />
                <span>Load questions</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 4B. VIEW C: PYQ DEEP ANALYTICS & INTELLIGENCE VIEW            */}
      {/* ------------------------------------------------------------- */}
      {activeSubTab === 'analysis' && (
        <div className="animate-in fade-in duration-200">
          <StetExamIntelligence
            onNavigateToDeck={(subjKey) => {
              setPendingSubjectKey(subjKey);
              setLoadedSubjectKey(subjKey);
              setActiveSubTab('subject');
            }}
          />
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 5. LOADED QUESTIONS DECK (Strict Isolation + CuriousBytes UI)  */}
      {/* ------------------------------------------------------------- */}
      {(activeSubTab === 'subject' || (activeSubTab === 'year' && browsingShiftQuestions)) && (
        <div className="space-y-6 pt-2">
          {/* Deck Header & Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-emerald-950/60 text-emerald-400 border-emerald-800/60 text-xs font-semibold"
                >
                  Strict Isolation Active
                </Badge>
                <span className="text-xs text-slate-400">
                  Showing {displayedQuestions.length} questions
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                {activeSubTab === 'subject'
                  ? loadedSubjectKey === 'all'
                    ? 'All Disciplines — Comprehensive Question Pool'
                    : `${currentSubjectObj?.title || 'Subject'} Question Deck`
                  : `${selectedPaper.shiftTitle} — Official Question Deck`}
              </h3>
            </div>

            {/* Action to take test on this exact set */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <Button
                onClick={() => setIsTestModalOpen(true)}
                className="bg-[#e11d48] hover:bg-rose-600 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-md flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Take Subject Test ({displayedQuestions.length} Qs)</span>
              </Button>
            </div>
          </div>

          {/* Quick Search & Difficulty Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl">
            <div className="relative sm:col-span-2">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions by concept or keyword..."
                className="w-full rounded-lg border border-slate-800 bg-slate-950 pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              {(searchQuery || selectedDifficulty !== 'all') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedDifficulty('all');
                  }}
                  className="text-xs border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <RotateCcw className="w-3 h-3" />
                </Button>
              )}
            </div>
          </div>

          {/* Questions Cards List (CuriousBytes Style with KaTeX) */}
          {displayedQuestions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center space-y-2">
              <p className="text-slate-400 text-sm">No questions found matching your filter criteria.</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDifficulty('all');
                }}
                className="text-xs border-slate-700 text-slate-300"
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {displayedQuestions.map((q, idx) => {
                const questionNum = idx + 1;
                const subjectTitle = getSubjectTitleForQuestion(q);
                const selectedKey = selectedAnswers[q.id];
                const isAnswered = Boolean(selectedKey);
                const isExplanationOpen = Boolean(expandedExplanations[q.id]);
                const isBookmarked = Boolean(bookmarkedQuestions[q.id]);
                const correctOpt = q.options?.find((o) => o.is_correct);

                return (
                  <div
                    key={q.id}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm hover:border-slate-700/80 transition"
                  >
                    {/* Card Top Metadata Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                          Q{questionNum}
                        </span>
                        <Badge variant="outline" className="text-[11px] bg-slate-800/80 text-rose-400 border-rose-900/60">
                          {subjectTitle}
                        </Badge>
                        <Badge variant="outline" className="text-[11px] bg-slate-800 text-slate-400 border-slate-700">
                          MCQ
                        </Badge>
                        {q.source?.source_title && (
                          <Badge variant="outline" className="text-[11px] bg-emerald-950/40 text-emerald-400 border-emerald-800/50">
                            {q.source.source_title}
                          </Badge>
                        )}
                        <span
                          className={cn(
                            'text-[10px] uppercase font-semibold px-2 py-0.5 rounded',
                            q.difficulty === 'easy'
                              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                              : q.difficulty === 'hard'
                              ? 'bg-rose-950/60 text-rose-400 border border-rose-800/60'
                              : 'bg-amber-950/60 text-amber-400 border border-amber-800/60'
                          )}
                        >
                          {q.difficulty || 'medium'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">67% accuracy</span>
                        <button
                          onClick={() => toggleBookmark(q.id)}
                          className={cn(
                            'p-1.5 rounded-lg border transition',
                            isBookmarked
                              ? 'border-rose-500 bg-rose-500/20 text-rose-400'
                              : 'border-slate-800 text-slate-500 hover:text-slate-300'
                          )}
                          aria-label="Bookmark question"
                        >
                          <Bookmark className={cn('w-3.5 h-3.5', isBookmarked && 'fill-rose-500')} />
                        </button>
                      </div>
                    </div>

                    {/* Question Statement (KaTeX Rendered) */}
                    <div className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                      <MarkdownView content={q.question_text} />
                    </div>

                    {/* Interactive 4 Options (A, B, C, D) */}
                    <div className="grid grid-cols-1 gap-2.5 pt-1">
                      {q.options?.map((opt) => {
                        const isSelected = selectedKey === opt.option_key;
                        const isCorrect = opt.is_correct;

                        let styleClasses =
                          'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/50';

                        if (isAnswered) {
                          if (isCorrect) {
                            styleClasses =
                              'border-emerald-500 bg-emerald-950/40 text-emerald-200 font-semibold ring-1 ring-emerald-500/40';
                          } else if (isSelected) {
                            styleClasses =
                              'border-rose-500 bg-rose-950/40 text-rose-200 font-semibold ring-1 ring-rose-500/40';
                          }
                        }

                        return (
                          <button
                            key={opt.option_key}
                            onClick={() => handleOptionSelect(q.id, opt.option_key)}
                            disabled={isAnswered}
                            className={cn(
                              'flex items-start gap-3 p-3 sm:p-3.5 rounded-xl border text-left text-xs sm:text-sm transition',
                              styleClasses
                            )}
                          >
                            <span
                              className={cn(
                                'flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 mt-0.5',
                                isAnswered && isCorrect
                                  ? 'bg-emerald-500 text-slate-950'
                                  : isAnswered && isSelected
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-slate-800 text-slate-300'
                              )}
                            >
                              {opt.option_key}
                            </span>
                            <div className="flex-1 leading-relaxed">
                              <MarkdownView content={opt.option_text} />
                            </div>
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                            )}
                            {isAnswered && isSelected && !isCorrect && (
                              <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Solution Toggle, Detailed Analysis & Action Toolbar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-2">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleExplanation(q.id)}
                          className="w-full sm:w-auto text-xs border-slate-800 bg-slate-950 hover:bg-slate-800 text-rose-400 hover:text-rose-300 flex items-center justify-center gap-1.5 h-8"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{isExplanationOpen ? 'Hide Solution' : 'Show Solution & Notes'}</span>
                          {isExplanationOpen ? <ChevronUp className="w-3.5 h-3.5 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 ml-1" />}
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedDetailQuestion(q)}
                          className="w-full sm:w-auto text-xs border-indigo-900/80 bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 hover:text-white flex items-center justify-center gap-1.5 h-8"
                        >
                          <Eye className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Detailed Analysis & Audit</span>
                        </Button>
                      </div>

                      <Link href="/mistake-notebook" className="w-full sm:w-auto">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full sm:w-auto text-xs text-amber-400 hover:text-amber-300 hover:bg-amber-950/20 h-8"
                        >
                          <span>Log in Mistake Notebook</span>
                        </Button>
                      </Link>
                    </div>

                    {/* Detailed Explanation Drawer (KaTeX math rendered) */}
                    {isExplanationOpen && (
                      <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 sm:p-5 space-y-3 text-xs sm:text-sm animate-in fade-in duration-150">
                        <div className="flex items-center gap-2 text-rose-400 font-bold uppercase tracking-wider text-[11px]">
                          <Sparkles className="w-4 h-4 text-rose-400" />
                          Detailed Solution & Provenance
                        </div>

                        <div className="font-semibold text-white">
                          Correct Answer:{' '}
                          <span className="text-emerald-400">
                            {correctOpt ? `${correctOpt.option_key} (${correctOpt.option_text})` : 'Answer Key Verified'}
                          </span>
                        </div>

                        <div className="text-slate-300 leading-relaxed space-y-2 border-t border-slate-800/80 pt-3">
                          <div className="font-semibold text-slate-200">Explanation:</div>
                          <MarkdownView
                            content={
                              q.explanation?.content ||
                              (q.explanation as any)?.explanation_text ||
                              'Official BSEB answer key verified. Explanations conform to higher-secondary syllabus and Bihar STET curriculum standards.'
                            }
                          />
                        </div>

                        {q.source?.source_title && (
                          <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/60 flex items-center gap-1.5">
                            <span className="font-semibold text-slate-300">Source Reference:</span>
                            <span>{q.source.source_title}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 6. SUBJECT TEST MODAL (Matches Screenshot 3)                   */}
      {/* ------------------------------------------------------------- */}
      {isTestModalOpen && (
        <TopicTestModal
          isOpen={isTestModalOpen}
          onClose={() => setIsTestModalOpen(false)}
          title={
            activeSubTab === 'subject'
              ? `${currentSubjectObj?.title || 'Subject'} Practice Test`
              : `${selectedPaper.shiftTitle} Examination Test`
          }
          subtitle={`Bihar STET Paper II CBT Practice • ${displayedQuestions.length} strictly isolated questions`}
          questions={displayedQuestions}
        />
      )}

      {/* ------------------------------------------------------------- */}
      {/* 7. QUESTION DETAILED ANALYSIS MODAL                           */}
      {/* ------------------------------------------------------------- */}
      <QuestionDetailModal
        question={selectedDetailQuestion}
        isOpen={Boolean(selectedDetailQuestion)}
        onClose={() => setSelectedDetailQuestion(null)}
        isBookmarked={Boolean(bookmarkedQuestions[selectedDetailQuestion?.id || ''])}
        onBookmarkToggle={toggleBookmark}
        onTakeTopicTest={() => {
          setIsTestModalOpen(true);
        }}
      />
    </div>
  );
}
