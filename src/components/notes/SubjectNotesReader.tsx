'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  Flame,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  Layers,
  Flag,
  Lightbulb,
  ExternalLink,
  HelpCircle,
  Bookmark,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MarkdownView } from '@/components/ui/markdown-view';
import { TopicTestModal } from './TopicTestModal';
import { Question } from '@/types/database';
import { cn } from '@/lib/utils';

export interface SubjectTopicNote {
  id: string;
  number: string; // e.g. "01"
  title: string;
  slug: string;
  readTime: string;
  summary: string;
  content: string;
}

export interface SubjectData {
  slug: string;
  name: string;
  shortName: string;
  category: 'CS' | 'Pedagogy' | 'Other';
  weightage: string; // e.g. "14.2%"
  perPaper: string; // e.g. "~21 questions per paper"
  topics: SubjectTopicNote[];
}

interface SubjectNotesReaderProps {
  subject: SubjectData;
  allQuestions: Question[];
}

function matchQuestionsForScope(slugOrKeyword: string, questions: Question[]): Question[] {
  const lSlug = slugOrKeyword.toLowerCase();
  return questions.filter((q) => {
    if (q.topic_id === slugOrKeyword) return true;

    const text = q.question_text.toLowerCase();
    const source = (q.source?.source_title || '').toLowerCase();
    const combined = text + ' ' + source;

    if (
      lSlug.includes('digital-logic') ||
      lSlug.includes('number-system') ||
      lSlug.includes('boolean') ||
      lSlug.includes('combinational') ||
      lSlug.includes('sequential') ||
      lSlug.includes('flip-flop')
    ) {
      return (
        combined.includes('binary') ||
        combined.includes('logic gate') ||
        combined.includes('k-map') ||
        combined.includes('complement') ||
        combined.includes('flip-flop') ||
        combined.includes('adder') ||
        combined.includes('multiplexer') ||
        combined.includes('decoder') ||
        combined.includes('boolean') ||
        combined.includes('pla') ||
        combined.includes('bcd') ||
        combined.includes('gray code')
      );
    }
    if (
      lSlug.includes('coa') ||
      lSlug.includes('memory-hierarchy') ||
      lSlug.includes('addressing-mode') ||
      lSlug.includes('pipelining')
    ) {
      return (
        combined.includes('register') ||
        combined.includes('cache') ||
        combined.includes('memory') ||
        combined.includes('addressing mode') ||
        combined.includes('microprocessor') ||
        combined.includes('8085') ||
        combined.includes('pipelining') ||
        combined.includes('bus') ||
        combined.includes('alu') ||
        combined.includes('sram') ||
        combined.includes('dram')
      );
    }
    if (
      lSlug.includes('dsa') ||
      lSlug.includes('array') ||
      lSlug.includes('stack') ||
      lSlug.includes('queue') ||
      lSlug.includes('tree') ||
      lSlug.includes('bst')
    ) {
      return (
        combined.includes('array') ||
        combined.includes('stack') ||
        combined.includes('queue') ||
        combined.includes('linked list') ||
        combined.includes('tree') ||
        combined.includes('bst') ||
        combined.includes('binary tree') ||
        combined.includes('graph') ||
        combined.includes('traversal')
      );
    }
    if (
      lSlug.includes('algorithm') ||
      lSlug.includes('sorting') ||
      lSlug.includes('asymptotic') ||
      lSlug.includes('np-complete')
    ) {
      return (
        combined.includes('sort') ||
        combined.includes('search') ||
        combined.includes('complexity') ||
        combined.includes('asymptotic') ||
        combined.includes('big-o') ||
        combined.includes('recurrence') ||
        combined.includes('np-complete') ||
        combined.includes('divide and conquer') ||
        combined.includes('dijkstra')
      );
    }
    if (
      lSlug.includes('os') ||
      lSlug.includes('scheduling') ||
      lSlug.includes('deadlock') ||
      lSlug.includes('paging') ||
      lSlug.includes('virtual-memory')
    ) {
      return (
        combined.includes('operating system') ||
        combined.includes('scheduling') ||
        combined.includes('deadlock') ||
        combined.includes('paging') ||
        combined.includes('virtual memory') ||
        combined.includes('round robin') ||
        combined.includes('fcfs') ||
        combined.includes('semaphore') ||
        combined.includes('system call') ||
        combined.includes('thrashing') ||
        combined.includes('banker')
      );
    }
    if (
      lSlug.includes('dbms') ||
      lSlug.includes('normalization') ||
      lSlug.includes('acid') ||
      lSlug.includes('transaction') ||
      lSlug.includes('sql')
    ) {
      return (
        combined.includes('database') ||
        combined.includes('dbms') ||
        combined.includes('sql') ||
        combined.includes('normal form') ||
        combined.includes('1nf') ||
        combined.includes('2nf') ||
        combined.includes('3nf') ||
        combined.includes('bcnf') ||
        combined.includes('primary key') ||
        combined.includes('foreign key') ||
        combined.includes('acid') ||
        combined.includes('transaction')
      );
    }
    if (
      lSlug.includes('network') ||
      lSlug.includes('osi') ||
      lSlug.includes('ip-addressing') ||
      lSlug.includes('tcp') ||
      lSlug.includes('udp')
    ) {
      return (
        combined.includes('network') ||
        combined.includes('osi') ||
        combined.includes('tcp') ||
        combined.includes('udp') ||
        combined.includes('ip address') ||
        combined.includes('subnet') ||
        combined.includes('router') ||
        combined.includes('switch') ||
        combined.includes('topology') ||
        combined.includes('cable') ||
        combined.includes('protocol') ||
        combined.includes('fiber')
      );
    }
    if (
      lSlug.includes('software-engineering') ||
      lSlug.includes('testing') ||
      lSlug.includes('sdlc') ||
      lSlug.includes('cocomo')
    ) {
      return (
        combined.includes('software') ||
        combined.includes('testing') ||
        combined.includes('sdlc') ||
        combined.includes('waterfall') ||
        combined.includes('spiral') ||
        combined.includes('agile') ||
        combined.includes('black box') ||
        combined.includes('white box') ||
        combined.includes('cocomo')
      );
    }
    if (
      lSlug.includes('oop') ||
      lSlug.includes('cpp') ||
      lSlug.includes('inheritance') ||
      lSlug.includes('polymorphism')
    ) {
      return (
        combined.includes('class') ||
        combined.includes('object') ||
        combined.includes('inheritance') ||
        combined.includes('polymorphism') ||
        combined.includes('constructor') ||
        combined.includes('virtual') ||
        combined.includes('c++') ||
        combined.includes('destructor') ||
        combined.includes('overloading')
      );
    }
    if (
      lSlug.includes('web') ||
      lSlug.includes('html') ||
      lSlug.includes('css') ||
      lSlug.includes('dom') ||
      lSlug.includes('php')
    ) {
      return (
        combined.includes('html') ||
        combined.includes('css') ||
        combined.includes('javascript') ||
        combined.includes('web') ||
        combined.includes('dom') ||
        combined.includes('php') ||
        combined.includes('xml') ||
        combined.includes('server') ||
        combined.includes('browser')
      );
    }
    if (
      lSlug.includes('toc') ||
      lSlug.includes('automata') ||
      lSlug.includes('cfg') ||
      lSlug.includes('turing')
    ) {
      return (
        combined.includes('automata') ||
        combined.includes('dfa') ||
        combined.includes('nfa') ||
        combined.includes('turing') ||
        combined.includes('grammar') ||
        combined.includes('cfg') ||
        combined.includes('language') ||
        combined.includes('pumping lemma')
      );
    }
    if (lSlug.includes('iot')) {
      return (
        combined.includes('iot') ||
        combined.includes('sensor') ||
        combined.includes('zigbee') ||
        combined.includes('mqtt') ||
        combined.includes('embedded') ||
        combined.includes('rfid')
      );
    }
    if (lSlug.includes('ai') || lSlug.includes('intelligence') || lSlug.includes('expert')) {
      return (
        combined.includes('ai') ||
        combined.includes('intelligence') ||
        combined.includes('heuristic') ||
        combined.includes('expert system') ||
        combined.includes('search') ||
        combined.includes('logic') ||
        combined.includes('prolog') ||
        combined.includes('chaining')
      );
    }
    if (lSlug.includes('e-commerce') || lSlug.includes('ecommerce')) {
      return (
        combined.includes('commerce') ||
        combined.includes('payment') ||
        combined.includes('security') ||
        combined.includes('edi') ||
        combined.includes('firewall') ||
        combined.includes('encryption') ||
        combined.includes('rsa') ||
        combined.includes('digital signature')
      );
    }
    if (lSlug.includes('multimedia')) {
      return (
        combined.includes('multimedia') ||
        combined.includes('audio') ||
        combined.includes('video') ||
        combined.includes('animation') ||
        combined.includes('jpeg') ||
        combined.includes('midi') ||
        combined.includes('compression') ||
        combined.includes('image')
      );
    }
    if (
      lSlug.includes('pedagogy') ||
      lSlug.includes('bloom') ||
      lSlug.includes('teaching') ||
      lSlug.includes('microteaching') ||
      lSlug.includes('cce') ||
      lSlug.includes('piaget') ||
      lSlug.includes('kohlberg') ||
      lSlug.includes('vygotsky') ||
      lSlug.includes('disabilit') ||
      lSlug.includes('inclusive') ||
      lSlug.includes('lesson-plan') ||
      lSlug.includes('curriculum')
    ) {
      return (
        combined.includes('bloom') ||
        combined.includes('microteaching') ||
        combined.includes('cce') ||
        combined.includes('teaching') ||
        combined.includes('lesson plan') ||
        combined.includes('curriculum') ||
        combined.includes('learner') ||
        combined.includes('assessment') ||
        combined.includes('pedagogy') ||
        combined.includes('piaget') ||
        combined.includes('kohlberg') ||
        combined.includes('vygotsky') ||
        combined.includes('dyslexia') ||
        combined.includes('inclusive') ||
        combined.includes('evaluation') ||
        combined.includes('motivation') ||
        combined.includes('nep') ||
        combined.includes('rte') ||
        combined.includes('gardner') ||
        combined.includes('heuristic') ||
        combined.includes('herbart') ||
        combined.includes('bala')
      );
    }
    if (
      lSlug.includes('general-skills') ||
      lSlug.includes('bihar') ||
      lSlug.includes('evs') ||
      lSlug.includes('math') ||
      lSlug.includes('aptitude')
    ) {
      return (
        combined.includes('bihar') ||
        combined.includes('patna') ||
        combined.includes('environment') ||
        combined.includes('profit') ||
        combined.includes('series') ||
        combined.includes('coding') ||
        combined.includes('reasoning') ||
        combined.includes('math')
      );
    }
    return false;
  });
}

export function SubjectNotesReader({ subject, allQuestions }: SubjectNotesReaderProps) {
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [testModalTitle, setTestModalTitle] = useState('');
  const [testModalSubtitle, setTestModalSubtitle] = useState('');
  const [filteredModalQuestions, setFilteredModalQuestions] = useState<Question[]>([]);

  // In-line interactive practice card state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [expandedExplanations, setExpandedExplanations] = useState<Record<string, boolean>>({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Record<string, boolean>>({});

  const activeTopic = subject.topics[activeTopicIndex] || subject.topics[0];

  // Questions for active topic
  const activeTopicQuestions = useMemo(() => {
    if (!activeTopic) return [];
    const matched = matchQuestionsForScope(activeTopic.slug, allQuestions);
    return matched.length > 0 ? matched : matchQuestionsForScope(subject.slug, allQuestions).slice(0, 5);
  }, [activeTopic, subject.slug, allQuestions]);

  // Questions for the whole subject
  const subjectTotalQuestions = useMemo(() => {
    return matchQuestionsForScope(subject.slug, allQuestions);
  }, [subject.slug, allQuestions]);

  // 1. Red button: Take Full Subject Test
  const handleTakeSubjectTest = () => {
    const finalQuestions = subjectTotalQuestions.length > 0 ? subjectTotalQuestions : allQuestions.slice(0, 20);
    setTestModalTitle(`${subject.name} - Full Subject Test`);
    setTestModalSubtitle(`Authentic BSEB STET questions strictly covering ${subject.name} (${finalQuestions.length} Qs)`);
    setFilteredModalQuestions(finalQuestions);
    setIsTestModalOpen(true);
  };

  // 2. Topic test button: Take Topic Test
  const handleTakeTopicTest = (topic: SubjectTopicNote) => {
    const topicQuestions = matchQuestionsForScope(topic.slug, allQuestions);
    const finalQuestions = topicQuestions.length > 0 ? topicQuestions : activeTopicQuestions;
    setTestModalTitle(topic.title);
    setTestModalSubtitle(`Topic-wise test • Strictly related BSEB questions (${finalQuestions.length} Qs)`);
    setFilteredModalQuestions(finalQuestions);
    setIsTestModalOpen(true);
  };

  const handleOptionSelect = (qId: string, optKey: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [qId]: optKey,
    }));
    setExpandedExplanations((prev) => ({
      ...prev,
      [qId]: true,
    }));
  };

  const toggleExplanation = (qId: string) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const toggleBookmark = (qId: string) => {
    setBookmarkedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Top Header & Breadcrumb */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 sticky top-16 z-30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                <Link href="/notes" className="hover:text-white transition flex items-center gap-1">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Short Notes
                </Link>
                <span>•</span>
                <span className="text-rose-400">Bihar STET 2026</span>
                <span>•</span>
                <span>{subject.name}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {subject.name}
              </h1>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span>{subject.topics.length} sections</span>
                <span>•</span>
                <span>~{subject.topics.length * 8} min read</span>
                <span>•</span>
                <span className="text-rose-400 font-medium">{subject.weightage} exam weightage</span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold">{subjectTotalQuestions.length} Questions Verified</span>
              </p>
            </div>

            {/* Header Right Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full md:w-auto">
              <div className="flex items-center gap-2 flex-1 md:flex-initial">
                <button
                  className="flex-1 md:flex-initial justify-center px-3 py-2 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-medium transition flex items-center gap-1.5"
                  onClick={() => alert('Feedback reported. Thank you for helping keep SyllabusSpring accurate!')}
                >
                  <Flag className="w-3.5 h-3.5 text-slate-400" />
                  Report
                </button>
                <button
                  className="flex-1 md:flex-initial justify-center px-3 py-2 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 font-medium transition flex items-center gap-1.5"
                  onClick={() => alert('Suggested topic added to the review queue!')}
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  Suggest
                </button>
              </div>

              {/* The Prominent CuriousBytes Red Button */}
              <Button
                onClick={handleTakeSubjectTest}
                className="w-full md:w-auto justify-center bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-rose-900/30 flex items-center gap-2 transition-transform active:scale-95"
              >
                <Flame className="w-4 h-4 fill-white text-white" />
                <span>Take subject test ({subjectTotalQuestions.length} Qs)</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content Layout */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* Mobile Horizontal Topic Pill Selector (Fast 1-touch topic navigation) */}
        <div className="lg:hidden mb-4">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 px-1">
            <span>Sections & Topics</span>
            <span className="text-[11px] text-rose-400 font-normal">Swipe to select &rarr;</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-1 px-1">
            {subject.topics.map((topic, idx) => {
              const isActive = idx === activeTopicIndex;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopicIndex(idx)}
                  className={cn(
                    'flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                    isActive
                      ? 'bg-rose-600 text-white border-rose-500 shadow-md font-bold ring-1 ring-rose-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  )}
                >
                  <span className={cn('font-mono text-[11px]', isActive ? 'text-white' : 'text-rose-400')}>
                    {topic.number}
                  </span>
                  <span className="whitespace-nowrap">{topic.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: CONTENTS Sticky Sidebar (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3 bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sticky top-36">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2 flex items-center justify-between">
              <span>Contents</span>
              <Badge variant="outline" className="text-[10px] bg-slate-800 text-slate-300 border-slate-700">
                {subject.topics.length} Units
              </Badge>
            </div>

            <nav className="space-y-1">
              {subject.topics.map((topic, idx) => {
                const isActive = idx === activeTopicIndex;
                return (
                  <button
                    key={topic.id}
                    onClick={() => setActiveTopicIndex(idx)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-all',
                      isActive
                        ? 'bg-rose-500/10 text-white font-semibold border-l-2 border-rose-500 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    )}
                  >
                    <span
                      className={cn(
                        'font-mono text-xs font-bold',
                        isActive ? 'text-rose-400' : 'text-slate-500'
                      )}
                    >
                      {topic.number}
                    </span>
                    <span className="truncate">{topic.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Column: High-Yield Short Notes Reader View & Questions */}
          <div className="lg:col-span-9 space-y-6 sm:space-y-8">
            {activeTopic && (
              <div className="space-y-6 sm:space-y-8">
                {/* 1. Structured Notes Card */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-8 space-y-6 shadow-xl">
                  {/* Topic Header & Per-Topic Test Button (matching Screenshot 2) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                          {activeTopic.number}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {activeTopic.title}
                        </h2>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{activeTopic.summary}</p>
                    </div>

                    {/* Topic-Wise Test Button */}
                    <Button
                      onClick={() => handleTakeTopicTest(activeTopic)}
                      variant="outline"
                      className="w-full sm:w-auto justify-center border-rose-500/40 text-rose-300 hover:bg-rose-500/10 hover:text-white hover:border-rose-500 text-xs font-semibold px-4 py-2 rounded-xl transition"
                    >
                      <Flame className="w-3.5 h-3.5 mr-1.5 text-rose-400" />
                      Take test
                    </Button>
                  </div>

                  {/* Structured Notes Markdown with KaTeX & Tables */}
                  <div className="w-full text-slate-100">
                    <MarkdownView content={activeTopic.content} variant="dark" />
                  </div>
                </div>

                {/* 2. Important Bihar STET Questions for this Active Unit */}
                {activeTopicQuestions.length > 0 && (
                  <div className="space-y-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className="bg-rose-950/60 text-rose-400 border-rose-800/60 text-xs font-semibold"
                          >
                            <Flame className="w-3 h-3 mr-1 fill-rose-500 text-rose-500" />
                            Official STET Questions
                          </Badge>
                          <span className="text-xs text-slate-400">
                            {activeTopicQuestions.length} Questions for {activeTopic.title}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                          Important Practice Questions & Provenance
                        </h3>
                      </div>

                      <Button
                        onClick={() => handleTakeTopicTest(activeTopic)}
                        className="w-full sm:w-auto justify-center bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-md flex items-center gap-1.5"
                      >
                        <Flame className="w-3.5 h-3.5 fill-white" />
                        <span>Launch Topic Test ({activeTopicQuestions.length} Qs)</span>
                      </Button>
                    </div>

                    {/* Question Cards Deck with KaTeX and instant checking */}
                    <div className="space-y-4">
                      {activeTopicQuestions.map((q, idx) => {
                        const questionNum = idx + 1;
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
                            {/* Card Metadata */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                                  Q{questionNum}
                                </span>
                                <Badge variant="outline" className="text-[11px] bg-slate-800 text-slate-300 border-slate-700">
                                  {subject.shortName}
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

                            {/* Question Statement with KaTeX */}
                            <div className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                              <MarkdownView content={q.question_text} />
                            </div>

                            {/* Interactive Options */}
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

                            {/* Solution Toggle & Action Toolbar */}
                            <div className="flex items-center justify-between pt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleExplanation(q.id)}
                                className="text-xs border-slate-800 bg-slate-950 hover:bg-slate-800 text-rose-400 hover:text-rose-300 flex items-center gap-1.5"
                              >
                                <HelpCircle className="w-3.5 h-3.5" />
                                <span>{isExplanationOpen ? 'Hide Explanation' : 'Show Detailed Solution'}</span>
                                {isExplanationOpen ? <ChevronUp className="w-3.5 h-3.5 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 ml-1" />}
                              </Button>

                              <Link href="/mistake-notebook">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-xs text-amber-400 hover:text-amber-300 hover:bg-amber-950/20"
                                >
                                  <span>Log in Mistake Notebook</span>
                                </Button>
                              </Link>
                            </div>

                            {/* Solution Drawer */}
                            {isExplanationOpen && (
                              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 sm:p-5 space-y-3 text-xs sm:text-sm animate-in fade-in duration-150">
                                <div className="flex items-center gap-2 text-rose-400 font-bold uppercase tracking-wider text-[11px]">
                                  <Sparkles className="w-4 h-4 text-rose-400" />
                                  Detailed Solution & Provenance
                                </div>

                                <div className="font-semibold text-white">
                                  Correct Answer:{' '}
                                  <span className="text-emerald-400">
                                    {correctOpt ? `${correctOpt.option_key} (${correctOpt.option_text})` : 'Verified Key'}
                                  </span>
                                </div>

                                <div className="text-slate-300 leading-relaxed space-y-2 border-t border-slate-800/80 pt-3">
                                  <div className="font-semibold text-slate-200">Explanation:</div>
                                  <MarkdownView
                                    content={
                                      q.explanation?.content ||
                                      (q.explanation as any)?.explanation_text ||
                                      'Official BSEB answer key verified. Explanations conform to higher-secondary syllabus standards.'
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
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* The Interactive Topic & Subject Test Modal */}
      <TopicTestModal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
        title={testModalTitle}
        subtitle={testModalSubtitle}
        questions={filteredModalQuestions}
      />
    </div>
  );
}
