'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Award,
  BookOpen,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Layers,
  Database,
  Cpu,
  Globe,
  Terminal,
  Activity,
  ShieldCheck,
  FileText,
  BarChart3,
  HelpCircle,
  ExternalLink,
  Flame,
  Clock,
  Zap,
  Eye,
  Search,
} from 'lucide-react';
import { Exam, ExamPaper, Subject, Chapter, Question, RevisionNote, Test } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { QuestionCard } from '@/components/questions/QuestionCard';
import { QuestionDetailModal } from '@/components/questions/QuestionDetailModal';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

interface BpscTreHubClientProps {
  exam: Exam;
  paper: ExamPaper;
  subjects: Subject[];
  chaptersMap: Record<string, Chapter[]>;
  questions: Question[];
  tests: Test[];
  notes: RevisionNote[];
}

export function BpscTreHubClient({
  exam,
  paper,
  subjects,
  chaptersMap,
  questions,
  tests,
  notes,
}: BpscTreHubClientProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'scheme' | 'pyqs' | 'sandbox' | 'weightage' | 'notes'>('overview');
  const [sandboxQuestionIndex, setSandboxQuestionIndex] = useState(0);
  const [sandboxCycle, setSandboxCycle] = useState<'all' | 'tre3' | 'tre2' | 'tre1' | 'traps'>('all');
  const [sandboxSearch, setSandboxSearch] = useState('');
  const [selectedDetailQuestion, setSelectedDetailQuestion] = useState<Question | null>(null);
  const [activePartFilter, setActivePartFilter] = useState<'all' | 'part1' | 'part2' | 'part3'>('all');
  const [selectedNote, setSelectedNote] = useState<RevisionNote | null>(notes[0] || null);

  const cycleCounts = useMemo(() => {
    const tre3 = questions.filter((q) => q.source?.exam_name?.includes('TRE 3.0')).length;
    const tre2 = questions.filter((q) => q.source?.exam_name?.includes('TRE 2.0')).length;
    const tre1 = questions.filter((q) => q.source?.exam_name?.includes('TRE 1.0')).length;
    const traps = questions.filter((q) =>
      q.options?.some((o) => o.is_correct && (o.option_key === 'D' || o.option_key === 'E'))
    ).length;
    return { all: questions.length, tre3, tre2, tre1, traps };
  }, [questions]);

  const filteredSandboxQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (sandboxCycle === 'tre3' && !q.source?.exam_name?.includes('TRE 3.0')) return false;
      if (sandboxCycle === 'tre2' && !q.source?.exam_name?.includes('TRE 2.0')) return false;
      if (sandboxCycle === 'tre1' && !q.source?.exam_name?.includes('TRE 1.0')) return false;
      if (
        sandboxCycle === 'traps' &&
        !q.options?.some((o) => o.is_correct && (o.option_key === 'D' || o.option_key === 'E'))
      ) {
        return false;
      }
      if (sandboxSearch.trim()) {
        const term = sandboxSearch.toLowerCase();
        const inText = q.question_text.toLowerCase().includes(term);
        const inOpts = q.options?.some((o) => o.option_text.toLowerCase().includes(term));
        if (!inText && !inOpts) return false;
      }
      return true;
    });
  }, [questions, sandboxCycle, sandboxSearch]);

  const safeIndex = Math.min(sandboxQuestionIndex, Math.max(0, filteredSandboxQuestions.length - 1));
  const currentSandboxQuestion = filteredSandboxQuestions[safeIndex] || null;

  const openCycleInSandbox = (cycle: 'tre3' | 'tre2' | 'tre1') => {
    setSandboxCycle(cycle);
    setSandboxSearch('');
    setSandboxQuestionIndex(0);
    setActiveTab('sandbox');
  };

  return (
    <div className="space-y-8">
      {/* ========================================================================= */}
      {/* 1. HERO HEADER BANNER */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/20 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="bg-amber-950/60 text-amber-400 border-amber-600/50 font-bold px-3 py-1">
              <Award className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              BPSC Direct Recruitment Portal
            </Badge>
            <Badge variant="outline" className="bg-blue-950/60 text-blue-400 border-blue-700/50 font-medium">
              Higher Secondary (Classes 11–12 / PGT)
            </Badge>
            <Badge variant="outline" className="bg-emerald-950/60 text-emerald-400 border-emerald-700/50 font-medium">
              Signature 5-Option Pattern
            </Badge>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                BPSC TRE 4.0 <span className="text-amber-400">Computer Science</span> Hub
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Complete preparation portal for the Bihar Public Service Commission School Teacher Recruitment Exam. Master the exact <span className="font-semibold text-white">150-mark 3-part blueprint</span>, solve authentic past papers from <span className="font-semibold text-amber-300">TRE 1.0, 2.0 & 3.0</span>, and conquer the signature <span className="font-semibold text-emerald-300">5-choice MCQ format</span> (Options D & E).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              <Link href={`/exams/${exam.slug}`}>
                <Button size="lg" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-lg shadow-amber-500/20">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Syllabus Explorer
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/pyq-explorer">
                <Button size="lg" variant="outline" className="w-full border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200">
                  <FileText className="w-4 h-4 mr-2 text-amber-400" />
                  All BPSC PYQs
                </Button>
              </Link>
            </div>
          </div>

          {/* Key Metrics Quick Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-xs text-slate-400">Total Exam Marks</div>
              <div className="text-xl sm:text-2xl font-black text-white mt-0.5">150 Marks</div>
              <div className="text-[11px] text-slate-500">150 Questions • 150 Mins</div>
            </div>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-xs text-slate-400">Decisive Merit Score</div>
              <div className="text-xl sm:text-2xl font-black text-amber-400 mt-0.5">120 Marks</div>
              <div className="text-[11px] text-amber-500/80">Part II (40) + Part III (80)</div>
            </div>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-xs text-slate-400">Part I Qualifying Cutoff</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">30% (9 M)</div>
              <div className="text-[11px] text-emerald-500/80">English (8) + Hindi (22)</div>
            </div>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-xs text-slate-400">Question Format</div>
              <div className="text-xl sm:text-2xl font-black text-purple-400 mt-0.5">5 Options</div>
              <div className="text-[11px] text-purple-400/80">(A, B, C, D: More, E: None)</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-NAVIGATION TABS */}
      {/* ========================================================================= */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto scrollbar-none flex-nowrap -mx-1 px-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'overview'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <Sparkles className="w-4 h-4" />
          Hub Overview
        </button>
        <button
          onClick={() => setActiveTab('scheme')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'scheme'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <Layers className="w-4 h-4" />
          3-Part Exam Scheme
        </button>
        <button
          onClick={() => setActiveTab('pyqs')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'pyqs'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <FileCheck className="w-4 h-4 text-emerald-400" />
          Authentic PYQ Vault (TRE 1, 2, 3)
        </button>
        <button
          onClick={() => setActiveTab('sandbox')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'sandbox'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <Terminal className="w-4 h-4 text-purple-400" />
          5-Option MCQ Sandbox
        </button>
        <button
          onClick={() => setActiveTab('weightage')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'weightage'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          Subject Weightage Matrix
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={cn(
            'flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0',
            activeTab === 'notes'
              ? 'border-amber-400 text-amber-400 bg-amber-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          )}
        >
          <Flame className="w-4 h-4 text-rose-500" />
          High-Yield Formulas & Notes
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 3. TAB 1: OVERVIEW */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Executive Strategy Comparison Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-amber-400" />
                Strategic Transition: Bihar STET vs. BPSC TRE 4.0
              </h2>
              <Badge variant="outline" className="border-amber-500/40 text-amber-400 text-xs">
                Essential Mindset Shift
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              While Bihar STET is a <strong>qualifying eligibility test</strong> where scoring 50% guarantees a pass certificate, <strong>BPSC TRE is a competitive direct selection examination</strong> for permanent government teaching posts. There is no pedagogy in TRE—it is replaced by 40 Marks of General Studies and 80 Marks of rigorous engineering-grade Computer Science.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase">
                  <span>Prerequisite Stage</span>
                  <Badge variant="secondary">Step 1</Badge>
                </div>
                <div className="text-lg font-bold text-white">Bihar STET Paper II (Code 226)</div>
                <ul className="text-xs text-slate-400 space-y-1.5 pt-1">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span><strong>150 Marks:</strong> 100M CS + 50M Art of Teaching</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span><strong>Format:</strong> 4 Options (A, B, C, D)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span><strong>Nature:</strong> Eligibility Only (Qualifying threshold 50%)</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg bg-amber-950/20 border border-amber-600/40 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-amber-400 uppercase">
                  <span>Final Direct Selection</span>
                  <Badge className="bg-amber-500 text-slate-950 font-bold">Target Exam</Badge>
                </div>
                <div className="text-lg font-bold text-amber-200">BPSC TRE 4.0 (Class 11–12 PGT CS)</div>
                <ul className="text-xs text-slate-300 space-y-1.5 pt-1">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span><strong>150 Marks:</strong> 30M Lang (Qualifying) + 40M GS + 80M CS</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span><strong>Format:</strong> 5 Options (D: More than one, E: None)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span><strong>Nature:</strong> Direct Job Merit (Score out of 120 Marks)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3 Pillars of BPSC TRE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-900 border-slate-800 text-slate-100">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-800/60 flex items-center justify-center text-blue-400 mb-2">
                  <BookOpen className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-bold text-white">Part I: Language Barrier</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  30 Questions (8 English + 22 Hindi/Urdu/Bengali). Must score at least 9 marks (30%) to have Parts II & III evaluated.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900 border-slate-800 text-slate-100">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-800/60 flex items-center justify-center text-amber-400 mb-2">
                  <Zap className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-bold text-white">Part II: General Studies (40M)</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Elementary Math, General Science, Indian National Movement with Bihar focus, and Geography. The primary tie-breaker.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900 border-slate-800 text-slate-100">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-800/60 flex items-center justify-center text-emerald-400 mb-2">
                  <Cpu className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-bold text-white">Part III: Core CS (80M)</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  80 Core CS questions covering DBMS, DSA, Networks, C++, Python, OS, COA, SE, and AI/Cloud. 66.7% of total merit score.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Quick Action Cards */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-white">Explore Full Chapter & Topic Checklist</h3>
              <p className="text-xs text-slate-400">
                Track your syllabus completion across all 3 subjects, 14 chapters, and 30+ high-yield topics.
              </p>
            </div>
            <Link href={`/exams/${exam.slug}`}>
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold whitespace-nowrap">
                Open Syllabus Explorer
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: 3-PART EXAM SCHEME */}
      {/* ========================================================================= */}
      {activeTab === 'scheme' && (
        <div className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white">Detailed 3-Part Modular Architecture</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              BPSC conducts a single combined test of 2 hours 30 minutes (150 minutes) containing 150 questions.
            </p>
          </div>

          <div className="space-y-4">
            {/* Part I Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-600 text-white font-bold">Part I</Badge>
                  <span className="text-base font-bold text-white">Language (Qualifying)</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">30 Questions • 30 Marks</span>
                  <Badge variant="outline" className="border-emerald-600/50 text-emerald-400">Qualifying (≥ 30%)</Badge>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Tests basic language proficiency. English is common for all candidates (8 Questions). The remaining 22 questions are in Hindi, Urdu, or Bengali according to candidate selection.
              </p>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Pass Rule: Candidates must score at least <strong>9 marks out of 30</strong>. Failure results in disqualification regardless of CS score.</span>
                <span className="font-semibold text-slate-300">Merit Contribution: 0%</span>
              </div>
            </div>

            {/* Part II Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-amber-600 text-white font-bold">Part II</Badge>
                  <span className="text-base font-bold text-white">General Studies (GS)</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">40 Questions • 40 Marks</span>
                  <Badge variant="outline" className="border-amber-600/50 text-amber-400">Counts for Merit</Badge>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Comprehensive secondary standard general studies curriculum:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-white block">Elementary Math</span>
                  <span className="text-slate-400">Ratios, %age, Profit-Loss, Algebra (~8 Qs)</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-white block">General Science</span>
                  <span className="text-slate-400">Physics circuits, Chemistry, Biology (~8 Qs)</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-white block">National Movement</span>
                  <span className="text-slate-400">1857 Revolt, Champaran, Veer Kunwar Singh (~8 Qs)</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-white block">Indian Geography</span>
                  <span className="text-slate-400">Rivers of Bihar, Climate, Soil (~8 Qs)</span>
                </div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-amber-400/90 flex items-center justify-between">
                <span>Merit Impact: Accounts for <strong>33.3% of the final merit rank</strong>. Highly competitive!</span>
                <span className="font-semibold text-amber-300">Merit Contribution: 40/120</span>
              </div>
            </div>

            {/* Part III Card */}
            <div className="rounded-xl border border-amber-500/40 bg-gradient-to-r from-slate-900 to-amber-950/20 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-emerald-600 text-white font-bold">Part III</Badge>
                  <span className="text-base font-bold text-white">Core Computer Science</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">80 Questions • 80 Marks</span>
                  <Badge className="bg-amber-500 text-slate-950 font-bold">Decisive 66.7% Merit</Badge>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Rigorous senior secondary / graduation / post-graduation Computer Science curriculum based on NCERT Classes 11–12 and B.Tech/MCA foundational depth.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-emerald-400 block">DBMS & SQL</span>
                  <span className="text-slate-400">13–15 Questions</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-emerald-400 block">DSA & Trees</span>
                  <span className="text-slate-400">11–13 Questions</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-emerald-400 block">Networks & Security</span>
                  <span className="text-slate-400">10–12 Questions</span>
                </div>
                <div className="rounded bg-slate-950 p-2 border border-slate-800">
                  <span className="font-bold text-emerald-400 block">C++ & Python</span>
                  <span className="text-slate-400">10–12 Questions</span>
                </div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-emerald-400 flex items-center justify-between">
                <span>Merit Impact: Accounts for <strong>66.7% of the decisive merit calculation</strong> (80/120 Marks).</span>
                <span className="font-semibold text-emerald-300">Merit Contribution: 80/120</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: AUTHENTIC PYQ VAULT */}
      {/* ========================================================================= */}
      {activeTab === 'pyqs' && (
        <div className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-emerald-400" />
                  Verified BPSC TRE Past Papers Vault
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  100% authentic BPSC Question Booklets and official Final Answer Keys stored locally in <code className="text-amber-400">pyq_folder/Bpsetre4</code>.
                </p>
              </div>
              <Badge variant="outline" className="border-emerald-600/50 text-emerald-400 text-xs hidden sm:inline-flex">
                Programmatically Verified
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TRE 3.0 Paper Card */}
            <Card className="bg-slate-900 border-slate-800 text-slate-100 flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-emerald-600 text-white text-xs">Latest Master Exam</Badge>
                  <span className="text-xs text-slate-400">Booklet 13/HV/M-2024-26</span>
                </div>
                <CardTitle className="text-lg font-bold text-white mt-2">BPSC TRE 3.0 (2024)</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Held on 22 July 2024. Complete 150 questions (Language + GS + CS) with official final key.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-xs space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Pages / Chars:</span>
                    <span className="text-slate-200">48 Pages • 87,208 chars</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Options:</span>
                    <span className="text-purple-400 font-semibold">5 Options (A to E)</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Answer Key:</span>
                    <span className="text-emerald-400 font-semibold">Official Final Key (Sets E–H)</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => openCycleInSandbox('tre3')}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                  >
                    80 CS Qs Sandbox
                  </Button>
                  <Link href="/tests/bpsc-tre-3-full" className="block">
                    <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 text-xs">
                      Timed Test
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* TRE 2.0 Paper Card */}
            <Card className="bg-slate-900 border-slate-800 text-slate-100 flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-blue-600 text-blue-400 text-xs">Full Length Paper</Badge>
                  <span className="text-xs text-slate-400">Booklet 24/HV/M-2023-26</span>
                </div>
                <CardTitle className="text-lg font-bold text-white mt-2">BPSC TRE 2.0 (2023)</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Held on 15 Dec 2023. PGT Class 11–12 Computer Science (80 Core CS Qs extracted &amp; verified).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-xs space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Pages / Chars:</span>
                    <span className="text-slate-200">48 Pages • 61,960 chars</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Options:</span>
                    <span className="text-purple-400 font-semibold">5 Options (A to E)</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Answer Key:</span>
                    <span className="text-emerald-400 font-semibold">Verified 80/80 CS Key</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => openCycleInSandbox('tre2')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs"
                  >
                    80 CS Qs Sandbox
                  </Button>
                  <Link href="/tests/bpsc-tre-2-full" className="block">
                    <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 text-xs">
                      Timed Test
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* TRE 1.0 Paper Card */}
            <Card className="bg-slate-900 border-slate-800 text-slate-100 flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-amber-600 text-amber-400 text-xs">Pioneer Exam</Badge>
                  <span className="text-xs text-slate-400">Booklet 18/HV/M-2023-26</span>
                </div>
                <CardTitle className="text-lg font-bold text-white mt-2">BPSC TRE 1.0 (2023)</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Held on 26 Aug 2023. Inaugural Class 11–12 PGT exam (80 Core CS Qs extracted &amp; verified).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-xs space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Pages / Chars:</span>
                    <span className="text-slate-200">48 Pages • 63,058 chars</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Options:</span>
                    <span className="text-purple-400 font-semibold">5 Options (A to E)</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Answer Key:</span>
                    <span className="text-emerald-400 font-semibold">Official Final Key (Series A–D)</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => openCycleInSandbox('tre1')}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xs"
                  >
                    80 CS Qs Sandbox
                  </Button>
                  <Link href="/tests/bpsc-tre-1-full" className="block">
                    <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 text-xs">
                      Timed Test
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Local Verification Notice */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>All 3 official Class 11–12 PGT CS papers + 2 Official Final Answer Keys audited (240/240 Core CS Questions extracted).</span>
            </div>
            <span className="text-slate-500 font-mono text-[11px]">pyq_folder/Bpsetre4/verification_report.json</span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB 4: 5-OPTION MCQ SANDBOX (ALL 240 CLASS 11-12 CS PYQs) */}
      {/* ========================================================================= */}
      {activeTab === 'sandbox' && (
        <div className="space-y-5">
          <div className="border-b border-slate-800 pb-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  5-Option Interactive CBT Practice Sandbox (240 Class 11–12 CS PYQs)
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  All 240 authentic Class 11–12 Core Computer Science questions from TRE 1.0, TRE 2.0, and TRE 3.0 with verified keys.
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safeIndex === 0}
                  onClick={() => setSandboxQuestionIndex((prev) => Math.max(0, prev - 1))}
                  className="border-slate-800 text-xs"
                >
                  Previous
                </Button>
                <span className="text-xs text-slate-400 px-2 font-mono">
                  {filteredSandboxQuestions.length > 0 ? safeIndex + 1 : 0} / {filteredSandboxQuestions.length}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safeIndex >= filteredSandboxQuestions.length - 1}
                  onClick={() =>
                    setSandboxQuestionIndex((prev) =>
                      Math.min(Math.max(0, filteredSandboxQuestions.length - 1), prev + 1)
                    )
                  }
                  className="border-slate-800 text-xs"
                >
                  Next
                </Button>
              </div>
            </div>

            {/* Cycle Filter Pills + Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All 11–12 CS (${cycleCounts.all})`],
                    ['tre3', `TRE 3.0 (${cycleCounts.tre3})`],
                    ['tre2', `TRE 2.0 (${cycleCounts.tre2})`],
                    ['tre1', `TRE 1.0 (${cycleCounts.tre1})`],
                    ['traps', `Option D/E Traps (${cycleCounts.traps})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSandboxCycle(key);
                      setSandboxQuestionIndex(0);
                    }}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold border transition',
                      sandboxCycle === key
                        ? key === 'traps'
                          ? 'bg-rose-600 text-white border-rose-500 shadow'
                          : 'bg-purple-600 text-white border-purple-500 shadow'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  value={sandboxSearch}
                  onChange={(e) => {
                    setSandboxSearch(e.target.value);
                    setSandboxQuestionIndex(0);
                  }}
                  placeholder="Search 240 CS PYQs..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Question Selector Mini Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 -mx-1 px-1">
            {filteredSandboxQuestions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setSandboxQuestionIndex(idx)}
                className={cn(
                  'h-8 px-2.5 rounded-lg text-xs font-bold transition-all shrink-0 border',
                  safeIndex === idx
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md ring-1 ring-purple-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                )}
              >
                Q{idx + 1} • {q.source?.original_question_number ? `#${q.source.original_question_number}` : ''}
              </button>
            ))}
          </div>

          {/* Interactive Question Card + Detailed Audit Trigger */}
          {currentSandboxQuestion ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-slate-400">
                  Showing <strong className="text-white">{currentSandboxQuestion.source?.source_title}</strong> • Original Q#
                  {currentSandboxQuestion.source?.original_question_number}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedDetailQuestion(currentSandboxQuestion)}
                  className="text-xs border-indigo-800 bg-indigo-950/50 hover:bg-indigo-900/70 text-indigo-300 hover:text-white h-8 flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Detailed Analysis &amp; Audit</span>
                </Button>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 sm:p-4 text-slate-900">
                <QuestionCard
                  key={currentSandboxQuestion.id}
                  question={currentSandboxQuestion}
                  mode="practice"
                  showExplanationImmediately={false}
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-xs text-slate-400">
              No questions matched &ldquo;{sandboxSearch}&rdquo;. Try clearing your search filter.
            </div>
          )}

          {/* 5-Option Elimination Strategy Callout */}
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-3 text-xs text-purple-200">
            <div className="flex items-center gap-2 font-bold text-sm text-purple-300">
              <HelpCircle className="w-4 h-4 text-purple-400" />
              Pro Tips for BPSC Option (D) & Option (E)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300">
              <div className="rounded bg-slate-950/80 p-3 border border-purple-900/40 space-y-1">
                <span className="font-bold text-amber-300 block">Option (D): More than one of the above</span>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  Always verify Options (B) and (C) even if Option (A) is definitely correct! If two options satisfy the question condition, Option (D) is mandatory.
                </p>
              </div>
              <div className="rounded bg-slate-950/80 p-3 border border-purple-900/40 space-y-1">
                <span className="font-bold text-rose-300 block">Option (E): None of the above</span>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  Frequently triggered in calculation problems where foil numbers are off-by-one, or in theoretical range boundaries (e.g. max BCD value is 9, not listed in choices).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: SUBJECT WEIGHTAGE MATRIX */}
      {/* ========================================================================= */}
      {activeTab === 'weightage' && (
        <div className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Empirical Weightage Breakdown (TRE 1.0, 2.0 & 3.0 Averages)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Data-backed analysis of the 80 Core Computer Science questions in official BPSC examinations.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { subject: 'DBMS & Relational SQL', count: '13–15 Questions', pct: 18, color: 'bg-blue-500', topics: 'Normalization (BCNF/3NF), Relational Algebra, Joins, Group By/Having, ACID properties, 2PL' },
              { subject: 'Data Structures & Algorithms (DSA)', count: '11–13 Questions', pct: 15, color: 'bg-emerald-500', topics: 'Catalan BST counts, Inorder/Preorder/Postorder traversals, Balanced AVL trees, Postfix stacks, Queues' },
              { subject: 'Computer Networks & Security', count: '10–12 Questions', pct: 14, color: 'bg-cyan-500', topics: 'OSI 7 layers, Sockets vs Ports, IPv4 CIDR subnetting, Routing algorithms, Cryptography' },
              { subject: 'C++, Python & Object-Oriented Programming', count: '10–12 Questions', pct: 14, color: 'bg-amber-500', topics: 'Pointers & dynamic memory, Virtual functions, Operator overloading, Python list slicing, Lambda' },
              { subject: 'Operating Systems & Concurrency', count: '8–10 Questions', pct: 11, color: 'bg-purple-500', topics: 'Page offset bits, Virtual memory, Thrashing, TLB hits/misses, FCFS disk head movements, Deadlocks' },
              { subject: 'Computer Organization & Digital Logic (COA)', count: '7–9 Questions', pct: 10, color: 'bg-rose-500', topics: 'Half-Adders, Multiplexers, Truth tables (2^n words), Booth’s multiplier, PLA, ROM types' },
              { subject: 'Software Engineering & Web Technologies', count: '7–8 Questions', pct: 9, color: 'bg-indigo-500', topics: 'SDLC models (Agile/Spiral), Black-box vs White-box testing, HTML5 semantic tags, CSS box model' },
              { subject: 'Emerging Trends (AI, Machine Learning, Cloud & IoT)', count: '6–7 Questions', pct: 9, color: 'bg-teal-500', topics: 'Supervised vs Unsupervised learning (Decision Trees, K-Means), Cloud service models (IaaS/PaaS/SaaS)' },
            ].map((item, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-sm font-bold text-white">{item.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-amber-400">{item.count}</span>
                    <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px]">{item.pct}%</Badge>
                  </div>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all', item.color)} style={{ width: `${item.pct * 4}%` }} />
                </div>
                <div className="text-[11px] text-slate-400 leading-relaxed">
                  <span className="text-slate-500 font-semibold">High-Yield BPSC Topics: </span>
                  {item.topics}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB 6: HIGH-YIELD FORMULAS & NOTES */}
      {/* ========================================================================= */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              BPSC TRE 4.0 High-Yield Formula & Strategy Guides
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Curated master formulas, step-by-step calculations, and elimination guides tailored for BPSC Computer Science.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Notes Selector Sidebar */}
            <div className="space-y-2 md:col-span-1">
              {notes.map((note) => {
                const isSelected = selectedNote?.id === note.id;
                return (
                  <button
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className={cn(
                      'w-full text-left rounded-xl border p-4 transition-all cursor-pointer space-y-1',
                      isSelected
                        ? 'border-amber-500 bg-amber-500/10 shadow-md ring-1 ring-amber-500'
                        : 'border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-white'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className={cn('text-xs font-bold', isSelected ? 'text-amber-300' : 'text-slate-200')}>
                        {note.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      Version {note.version} • Verified Editorial Note
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Note Reader Display */}
            <div className="md:col-span-2 rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-4">
              {selectedNote ? (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">
                    {selectedNote.title}
                  </h3>
                  <div className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-300">
                    <MarkdownView content={selectedNote.content} />
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  Select a formula guide from the left to read.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Detailed Analysis & Audit Modal for any BPSC 11–12 CS PYQ */}
      <QuestionDetailModal
        question={selectedDetailQuestion}
        isOpen={Boolean(selectedDetailQuestion)}
        onClose={() => setSelectedDetailQuestion(null)}
      />
    </div>
  );
}

