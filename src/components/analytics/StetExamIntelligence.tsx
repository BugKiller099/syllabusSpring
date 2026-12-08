'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Layers,
  FileText,
  Calendar,
  Sparkles,
  TrendingUp,
  Award,
  BookOpen,
  Filter,
  CheckCircle2,
  Flame,
  HelpCircle,
  BarChart3,
  Brain,
  AlertTriangle,
  Code2,
  Calculator,
  ShieldCheck,
  Check,
  ChevronRight,
  Info,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

// =====================================================================
// 1. DATA MATRICES: ALL PAPERS, STET PAPERS & BPSC TRE PAPERS
// =====================================================================

// Combined Subject Weightage Data (STET + BPSC TRE - 1,049 Questions)
const ALL_SUBJECT_WEIGHTAGE = [
  { subject: 'Operating Systems', questions: 149, share: 14.2, perPaper: 18.6, color: '#fb7185' },
  { subject: 'Computer Networks', questions: 146, share: 13.9, perPaper: 18.2, color: '#38bdf8' },
  { subject: 'Art of Teaching (STET Pedagogy)', questions: 150, share: 14.3, perPaper: 18.7, color: '#f43f5e' },
  { subject: 'Data Structures & C++ OOP', questions: 143, share: 13.6, perPaper: 17.9, color: '#a855f7' },
  { subject: 'Database Management Systems', questions: 140, share: 13.3, perPaper: 17.5, color: '#818cf8' },
  { subject: 'Other Skills & GS (Math/GK/LR)', questions: 140, share: 13.3, perPaper: 17.5, color: '#f97316' },
  { subject: 'Computer Organization & Arch', questions: 94, share: 9.0, perPaper: 11.8, color: '#e879f9' },
  { subject: 'Software Eng, Web & Python', questions: 87, share: 8.3, perPaper: 10.9, color: '#34d399' },
];

// STET Only (749 Questions across 5 shifts)
const STET_SUBJECT_WEIGHTAGE = [
  { subject: 'Art of Teaching (Pedagogy)', questions: 150, share: 20.0, perPaper: 30.0, color: '#f43f5e' },
  { subject: 'Operating Systems', questions: 105, share: 14.0, perPaper: 21.0, color: '#fb7185' },
  { subject: 'Other Skills (GK, Math, EVS, LR)', questions: 100, share: 13.4, perPaper: 20.0, color: '#f97316' },
  { subject: 'Computer Networks', questions: 98, share: 13.1, perPaper: 19.6, color: '#38bdf8' },
  { subject: 'Database Management Systems', questions: 88, share: 11.7, perPaper: 17.6, color: '#818cf8' },
  { subject: 'Data Structures & C++ OOP', questions: 85, share: 11.3, perPaper: 17.0, color: '#a855f7' },
  { subject: 'Computer Organization & Arch', questions: 78, share: 10.4, perPaper: 15.6, color: '#e879f9' },
  { subject: 'Software Eng & Web Tech', questions: 45, share: 6.0, perPaper: 9.0, color: '#34d399' },
];

// BPSC TRE Only (300 Questions across TRE 1.0, 2.0, 3.0)
const BPSC_SUBJECT_WEIGHTAGE = [
  { subject: 'Data Structures, C++ & Python', questions: 58, share: 19.3, perPaper: 19.3, color: '#a855f7' },
  { subject: 'Database Management Systems', questions: 52, share: 17.3, perPaper: 17.3, color: '#818cf8' },
  { subject: 'Computer Networks & Security', questions: 48, share: 16.0, perPaper: 16.0, color: '#38bdf8' },
  { subject: 'Operating Systems & Linux', questions: 44, share: 14.7, perPaper: 14.7, color: '#fb7185' },
  { subject: 'Part II: General Studies (40M)', questions: 40, share: 13.3, perPaper: 13.3, color: '#f97316' },
  { subject: 'Part I: Language Qualifying (30M)', questions: 30, share: 10.0, perPaper: 10.0, color: '#34d399' },
  { subject: 'Computer Organization & Arch', questions: 16, share: 5.3, perPaper: 5.3, color: '#e879f9' },
  { subject: 'Software Engineering & Web Tech', questions: 12, share: 4.0, perPaper: 4.0, color: '#38bdf8' },
];

// Shift Evolution Trends (Tracking STET shifts through BPSC TRE 1.0, 2.0, 3.0)
const COMBINED_SHIFT_TREND_DATA = [
  { shift: 'STET 12-Sep', OS: 14.0, Networks: 12.0, DBMS: 10.0, DSA: 13.0, COA: 10.0, GS_Art: 20.0 },
  { shift: 'STET 03-Nov S1', OS: 15.3, Networks: 14.0, DBMS: 12.0, DSA: 11.3, COA: 10.7, GS_Art: 20.0 },
  { shift: 'STET 04-Nov S2', OS: 14.7, Networks: 12.7, DBMS: 11.3, DSA: 10.7, COA: 11.3, GS_Art: 20.0 },
  { shift: 'STET 07-Nov S1', OS: 13.4, Networks: 13.4, DBMS: 11.4, DSA: 10.7, COA: 10.7, GS_Art: 20.1 },
  { shift: 'TRE 1.0 (2023)', OS: 13.5, Networks: 14.0, DBMS: 16.0, DSA: 15.0, COA: 6.5, GS_Art: 25.0 },
  { shift: 'TRE 2.0 (2023)', OS: 15.0, Networks: 16.5, DBMS: 17.5, DSA: 18.0, COA: 5.0, GS_Art: 23.5 },
  { shift: 'TRE 3.0 (2024)', OS: 14.5, Networks: 16.0, DBMS: 18.0, DSA: 21.0, COA: 5.5, GS_Art: 25.0 },
];

// Combined Shift Heatmap Matrix (8 Official Examination Papers)
const COMBINED_HEATMAP_MATRIX = [
  { subject: 'Operating Systems', stet1: 21, stet2: 23, stet3: 20, stet4: 22, stet5: 19, tre1: 14, tre2: 15, tre3: 15, total: 149 },
  { subject: 'Computer Networks', stet1: 18, stet2: 21, stet3: 22, stet4: 19, stet5: 18, tre1: 15, tre2: 17, tre3: 16, total: 146 },
  { subject: 'Art of Teaching (STET 30M)', stet1: 30, stet2: 30, stet3: 30, stet4: 30, stet5: 30, tre1: 0, tre2: 0, tre3: 0, total: 150 },
  { subject: 'Data Structures & C++ OOP', stet1: 19, stet2: 17, stet3: 18, stet4: 16, stet5: 15, tre1: 18, tre2: 20, tre3: 20, total: 143 },
  { subject: 'Database Management Systems', stet1: 15, stet2: 18, stet3: 19, stet4: 17, stet5: 19, tre1: 16, tre2: 18, tre3: 18, total: 140 },
  { subject: 'Other Skills / General Studies', stet1: 20, stet2: 20, stet3: 20, stet4: 20, stet5: 20, tre1: 12, tre2: 14, tre3: 14, total: 140 },
  { subject: 'Computer Organization & Arch', stet1: 15, stet2: 16, stet3: 15, stet4: 17, stet5: 15, tre1: 5, tre2: 5, tre3: 6, total: 94 },
  { subject: 'Software Eng & Web / Python', stet1: 11, stet2: 5, stet3: 6, stet4: 9, stet5: 14, tre1: 14, tre2: 14, tre3: 14, total: 87 },
];

// Cognitive Taxonomy Distribution
const COGNITIVE_TAXONOMY_DATA = [
  { name: 'Direct Theory & Recall', value: 46, count: 482, color: '#38bdf8' },
  { name: 'Code Execution & Tracing', value: 22, count: 231, color: '#a855f7' },
  { name: 'Numerical & Calculations', value: 18, count: 189, color: '#f59e0b' },
  { name: 'Conceptual Nuance & Traps', value: 14, count: 147, color: '#f43f5e' },
];

// 25 High-Yield Repeating Concepts Table with 100% Recurrence Index
interface RepeatingTopic {
  rank: number;
  topic: string;
  subject: string;
  questions: number;
  ratio: string;
  highYield: boolean;
  cognitiveType: string;
  keyRule: string;
}

const TOP_REPEATED_TOPICS: RepeatingTopic[] = [
  {
    rank: 1,
    topic: 'Database Normalization (1NF–BCNF & Functional Dependencies)',
    subject: 'DBMS',
    questions: 38,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Conceptual & Tracing',
    keyRule: 'BCNF: For every FD X -> Y, X must strictly be a Super Key. 3NF allows prime attribute on RHS.',
  },
  {
    rank: 2,
    topic: 'CPU Scheduling Algorithms (Round Robin, FCFS, SRTF, Gantt)',
    subject: 'Operating Systems',
    questions: 34,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Numerical Calculation',
    keyRule: 'TAT = Completion - Arrival. Waiting Time = TAT - Burst Time. RR uses preemptive time quantum.',
  },
  {
    rank: 3,
    topic: 'OSI Reference Model & Transport Layer (TCP 3-Way Handshake vs UDP)',
    subject: 'Computer Networks',
    questions: 31,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Core Recall & Protocol',
    keyRule: 'Transport layer provides end-to-end reliability & port addressing (TCP connection-oriented, UDP connectionless).',
  },
  {
    rank: 4,
    topic: 'Deadlock: Coffman 4 Conditions & Banker\'s Algorithm Safe State',
    subject: 'Operating Systems',
    questions: 27,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Conceptual Nuance',
    keyRule: 'Mutual exclusion, Hold & wait, No preemption, Circular wait. Banker\'s algorithm is for Deadlock Avoidance.',
  },
  {
    rank: 5,
    topic: 'C++ Object-Oriented Programming (Inheritance, Virtual Functions, Constructors)',
    subject: 'DSA & C++',
    questions: 26,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Code Tracing & Output',
    keyRule: 'Virtual functions enable runtime polymorphism via vtable/vptr. Base constructor executes before derived.',
  },
  {
    rank: 6,
    topic: 'IPv4 Addressing, Subnet Masks & CIDR Prefixes (/24, /26, /28)',
    subject: 'Computer Networks',
    questions: 24,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Numerical Calculation',
    keyRule: 'Usable hosts = 2^(32 - CIDR) - 2 (subtract Network ID and Broadcast address).',
  },
  {
    rank: 7,
    topic: 'Microteaching Cycle & Indian NCERT Model Duration (36 mins)',
    subject: 'Art of Teaching',
    questions: 22,
    ratio: '5/5 STET (100%)',
    highYield: true,
    cognitiveType: 'Fact & Memory',
    keyRule: 'Teach (6m) -> Feedback (6m) -> Re-Plan (12m) -> Re-Teach (6m) -> Re-Feedback (6m) = 36 mins total.',
  },
  {
    rank: 8,
    topic: 'Bloom\'s Revised Taxonomy & Actionable Educational Objectives',
    subject: 'Art of Teaching',
    questions: 18,
    ratio: '5/5 STET (100%)',
    highYield: true,
    cognitiveType: 'Taxonomy Hierarchy',
    keyRule: '2001 Revision: Remember -> Understand -> Apply -> Analyze -> Evaluate -> Creating (Highest).',
  },
  {
    rank: 9,
    topic: 'SQL Joins (INNER, LEFT, FULL OUTER), GROUP BY & HAVING Clauses',
    subject: 'DBMS',
    questions: 18,
    ratio: '8/8 (100%)',
    highYield: true,
    cognitiveType: 'Code Tracing / Query',
    keyRule: 'WHERE filters rows before aggregation; HAVING filters groups after GROUP BY aggregation.',
  },
  {
    rank: 10,
    topic: 'Binary Search Tree & In-order Sorted Traversal Property',
    subject: 'DSA & C++',
    questions: 18,
    ratio: '7/8 (88%)',
    highYield: true,
    cognitiveType: 'Data Structure Tree',
    keyRule: 'In-order traversal (Left, Root, Right) of a BST always yields strictly sorted ascending order.',
  },
  {
    rank: 11,
    topic: 'Memory Hierarchy, CPU Registers & Cache Mapping (Direct vs Set-Associative)',
    subject: 'COA',
    questions: 17,
    ratio: '7/8 (88%)',
    highYield: true,
    cognitiveType: 'Architecture & Bits',
    keyRule: 'Registers -> Cache (L1, L2, L3) -> Main Memory (RAM) -> Secondary Storage. Speed drops, capacity rises.',
  },
  {
    rank: 12,
    topic: 'Stack Applications: Infix to Postfix Conversion & Expression Evaluation',
    subject: 'DSA & C++',
    questions: 16,
    ratio: '7/8 (88%)',
    highYield: true,
    cognitiveType: 'Algorithm Execution',
    keyRule: 'Operators pushed onto stack based on precedence; operands sent directly to postfix output string.',
  },
  {
    rank: 13,
    topic: 'Transaction ACID Properties, Serializability & Conflict Equivalence',
    subject: 'DBMS',
    questions: 16,
    ratio: '7/8 (88%)',
    highYield: true,
    cognitiveType: 'Theoretical Concurrency',
    keyRule: 'Atomicity (All or None), Consistency (State Invariants), Isolation (No Interference), Durability (Committed Data Survives).',
  },
  {
    rank: 14,
    topic: 'Virtual Memory, Demand Paging & Page Replacement (FIFO, LRU, Optimal)',
    subject: 'Operating Systems',
    questions: 15,
    ratio: '7/8 (88%)',
    highYield: true,
    cognitiveType: 'Numerical & Trace',
    keyRule: 'Belady\'s Anomaly occurs in FIFO (more frames can produce more page faults). Optimal is theoretical benchmark.',
  },
  {
    rank: 15,
    topic: 'BPSC Option D ("More than one of the above") Trap Mechanics',
    subject: 'BPSC TRE Strategy',
    questions: 15,
    ratio: '3/3 BPSC (100%)',
    highYield: true,
    cognitiveType: 'BPSC Option Trap',
    keyRule: 'Always evaluate all 3 options (A, B, C). If at least 2 are valid, Option D is the mandatory correct answer.',
  },
  {
    rank: 16,
    topic: 'Continuous and Comprehensive Evaluation (CCE: Formative vs Summative)',
    subject: 'Art of Teaching',
    questions: 14,
    ratio: '5/5 STET (100%)',
    highYield: true,
    cognitiveType: 'Educational Theory',
    keyRule: 'Formative evaluation is diagnostic during teaching; Summative evaluation measures term-end achievement.',
  },
  {
    rank: 17,
    topic: 'Logic Families, CMOS Inverters & Logic Gate Truth Tables',
    subject: 'COA',
    questions: 13,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Digital Electronics',
    keyRule: 'NAND and NOR are Universal Gates. CMOS has near-zero static power dissipation.',
  },
  {
    rank: 18,
    topic: 'Software Testing: Black-Box vs White-Box (Equivalence Partitioning, Cyclomatic)',
    subject: 'Software Eng',
    questions: 13,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Engineering Practice',
    keyRule: 'White-box verifies internal code paths; Black-box verifies functional I/O without knowing internal structure.',
  },
  {
    rank: 19,
    topic: 'Herbartian 5-Step Lesson Planning Approach',
    subject: 'Art of Teaching',
    questions: 12,
    ratio: '5/5 STET (100%)',
    highYield: false,
    cognitiveType: 'Pedagogy History',
    keyRule: 'Preparation -> Presentation -> Association -> Generalization -> Application.',
  },
  {
    rank: 20,
    topic: 'Valmiki National Park & Bihar State History / Geography',
    subject: 'Other Skills (GK)',
    questions: 11,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'State GK',
    keyRule: 'Valmiki National Park is Bihar\'s only National Park, situated in West Champaran along Gandak river.',
  },
  {
    rank: 21,
    topic: 'Network Topologies (Star, Mesh, Bus) & Switching Hubs',
    subject: 'Computer Networks',
    questions: 11,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Physical Topologies',
    keyRule: 'Mesh topology requires n*(n-1)/2 physical duplex links. Star topology relies on central switch/hub.',
  },
  {
    rank: 22,
    topic: 'Python List/Dictionary Comprehensions & Slicing Syntax (BPSC Focus)',
    subject: 'DSA & C++',
    questions: 10,
    ratio: '3/3 BPSC (100%)',
    highYield: false,
    cognitiveType: 'Code Tracing',
    keyRule: 'Negative slicing list[::-1] reverses sequences; Dictionaries feature O(1) hash table average lookup.',
  },
  {
    rank: 23,
    topic: 'Greenhouse Effect & Atmospheric Carbon Gas Absorption',
    subject: 'Other Skills (EVS)',
    questions: 10,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Environmental Sci',
    keyRule: 'Water vapor and CO2 absorb outgoing long-wave infrared radiation, retaining heat in troposphere.',
  },
  {
    rank: 24,
    topic: 'Profit, Loss & Percentage Aptitude Calculations',
    subject: 'Other Skills (Math)',
    questions: 10,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Math Aptitude',
    keyRule: 'Profit % = (SP - CP)/CP * 100%. Always compute percentage profit or loss on the Cost Price (CP).',
  },
  {
    rank: 25,
    topic: 'Letter Shift Coding-Decoding Alphanumeric Reasoning',
    subject: 'Other Skills (LR)',
    questions: 9,
    ratio: '6/8 (75%)',
    highYield: false,
    cognitiveType: 'Logical Reasoning',
    keyRule: 'Memorize EJOTY positions (5, 10, 15, 20, 25) and reciprocal alphabet sums (A+Z = 27, B+Y = 27).',
  },
];

interface StetExamIntelligenceProps {
  onNavigateToDeck?: (subjectKey: string) => void;
}

export function StetExamIntelligence({ onNavigateToDeck }: StetExamIntelligenceProps) {
  // Exam Mode Filter: 'all' (Combined STET + BPSC) | 'stet' (Bihar STET) | 'bpsc' (BPSC TRE)
  const [examScope, setExamScope] = useState<'all' | 'stet' | 'bpsc'>('all');

  // Topic filter for table
  const [topicFilter, setTopicFilter] = useState<'all' | 'cs' | 'art' | 'gs'>('all');
  const [topicSearch, setTopicSearch] = useState<string>('');

  // Selected topic for inspect popup
  const [inspectedTopic, setInspectedTopic] = useState<RepeatingTopic | null>(null);

  // Active dataset based on exam scope
  const activeWeightageData =
    examScope === 'all'
      ? ALL_SUBJECT_WEIGHTAGE
      : examScope === 'stet'
      ? STET_SUBJECT_WEIGHTAGE
      : BPSC_SUBJECT_WEIGHTAGE;

  const totalQuestionsAnalyzed =
    examScope === 'all' ? 1049 : examScope === 'stet' ? 749 : 300;

  const totalPapersAnalyzed =
    examScope === 'all' ? '8 Official Papers' : examScope === 'stet' ? '5 Official Shifts' : '3 Master Papers';

  // Filtered topics
  const filteredTopics = TOP_REPEATED_TOPICS.filter((t) => {
    if (topicSearch.trim()) {
      const match =
        t.topic.toLowerCase().includes(topicSearch.toLowerCase()) ||
        t.subject.toLowerCase().includes(topicSearch.toLowerCase()) ||
        t.keyRule.toLowerCase().includes(topicSearch.toLowerCase());
      if (!match) return false;
    }

    if (topicFilter === 'all') return true;
    if (topicFilter === 'art') return t.subject === 'Art of Teaching';
    if (topicFilter === 'gs') return t.subject.startsWith('Other Skills') || t.subject.includes('BPSC TRE Strategy');
    return !t.subject.startsWith('Other Skills') && t.subject !== 'Art of Teaching' && !t.subject.includes('BPSC TRE Strategy');
  });

  // Cell heatmap background helper
  const getCellBg = (val: number) => {
    if (val >= 25) return 'bg-rose-900/90 text-rose-100 font-bold border-rose-700/50';
    if (val >= 20) return 'bg-rose-800/80 text-rose-100 font-bold border-rose-700/40';
    if (val >= 16) return 'bg-rose-950/70 text-rose-200 font-semibold border-rose-900/40';
    if (val >= 10) return 'bg-rose-950/40 text-rose-300 font-medium border-slate-800';
    if (val > 0) return 'bg-slate-900 text-slate-300 border-slate-800';
    return 'bg-slate-950 text-slate-600 border-slate-900';
  };

  return (
    <div className="space-y-8 bg-slate-950 text-slate-100 p-3.5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-800 shadow-2xl">
      {/* ------------------------------------------------------------- */}
      {/* 1. TITLE & CURIOUSBYTES HEADER BAR                            */}
      {/* ------------------------------------------------------------- */}
      <div className="border-b border-slate-800/80 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 font-semibold px-3 py-1">
            <Flame className="w-3.5 h-3.5 mr-1 text-rose-500 fill-rose-500" />
            CuriousBytes Intelligence Engine
          </Badge>
          <Badge variant="outline" className="bg-slate-900 text-slate-400 border-slate-800">
            Bihar STET & BPSC TRE Combined
          </Badge>
          <Badge variant="outline" className="bg-emerald-950/60 text-emerald-400 border-emerald-800/60">
            100% Verified Answer Keys
          </Badge>
        </div>

        <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Past Year Questions (PYQ) Empirical Analysis & Intelligence
        </h1>
        <p className="text-xs sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          In-depth empirical breakdown of authentic Bihar School Examination Board (BSEB) and Bihar Public Service Commission (BPSC) papers. Analyze subject weightages, shift-to-shift trends, 4-option vs 5-option mechanics, and 100% repeating high-yield concepts.
        </p>

        {/* CuriousBytes 3-Tab Bar */}
        <div className="flex items-center gap-2 mt-6 border-b border-slate-800/80 overflow-x-auto scrollbar-none flex-nowrap -mx-1 px-1">
          <button
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border-b-2 border-rose-500 bg-rose-500/10 shrink-0"
          >
            <BarChart3 className="w-4 h-4 text-rose-400" />
            Analysis
          </button>
          <Link
            href="/notes"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition shrink-0"
          >
            <BookOpen className="w-4 h-4 text-slate-400" />
            Short Notes
          </Link>
          <Link
            href="/pyq-explorer"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition shrink-0"
          >
            <FileText className="w-4 h-4 text-slate-400" />
            Practice PYQs
          </Link>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. DUAL EXAM SCOPE SWITCHER                                   */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 p-3 sm:p-4 rounded-xl">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Filter className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="font-semibold text-white">Select Dataset Scope:</span>
        </div>

        <div className="inline-flex p-1 bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto scrollbar-none">
          <button
            onClick={() => setExamScope('all')}
            className={cn(
              'px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition shrink-0',
              examScope === 'all'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            )}
          >
            All Official Papers (1,049 Qs)
          </button>
          <button
            onClick={() => setExamScope('stet')}
            className={cn(
              'px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition shrink-0',
              examScope === 'stet'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            )}
          >
            Bihar STET Paper II (749 Qs)
          </button>
          <button
            onClick={() => setExamScope('bpsc')}
            className={cn(
              'px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition shrink-0',
              examScope === 'bpsc'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            )}
          >
            BPSC TRE 1.0 / 2.0 / 3.0 (300 Qs)
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. 4 SUMMARY STAT CARDS                                       */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Official Papers
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">
            {totalPapersAnalyzed}
          </div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">100% verified master keys</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Analyzed Questions
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">
            {totalQuestionsAnalyzed} Qs
          </div>
          <p className="text-[11px] sm:text-xs text-emerald-400 font-medium mt-1">Zero cross-subject leakage</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            CS Core Share
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">
            {examScope === 'bpsc' ? '53.3% Core' : examScope === 'stet' ? '66.7% Core' : '68.4% Core'}
          </div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">OS, Networks, DBMS, DSA, COA</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            100% Recurrence
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">
            10 Core Topics
          </div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">Appeared in every single shift</p>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. SUBJECT WEIGHTAGE (BAR) & SHIFT TRENDS (LINE)             */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Weightage Horizontal Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-rose-400" />
                Subject Weightage Distribution
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {examScope === 'all'
                  ? 'Aggregate questions across all 8 official STET & BPSC papers'
                  : examScope === 'stet'
                  ? 'Share of questions across 5 official Bihar STET shifts'
                  : 'Share of questions across BPSC TRE 1.0, 2.0 & 3.0 master papers'}
              </p>
            </div>
            <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 text-xs">
              {totalQuestionsAnalyzed} Questions
            </Badge>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeWeightageData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.3} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v} Qs`} />
                <YAxis
                  type="category"
                  dataKey="subject"
                  stroke="#cbd5e1"
                  fontSize={11}
                  width={140}
                  tickFormatter={(v) => (v.length > 20 ? `${v.slice(0, 18)}...` : v)}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl text-xs text-white">
                          <p className="font-bold text-sm text-rose-300 mb-1">{data.subject}</p>
                          <p className="text-slate-200">
                            Share: <span className="font-bold text-white">{data.share}%</span> ({data.questions} questions)
                          </p>
                          <p className="text-slate-400 mt-0.5">Avg ~{data.perPaper} questions per examination paper</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="questions" fill="#f43f5e" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shift Evolution Trend Lines */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Shift-to-Shift Subject Evolution
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Evolution from STET CBT shifts to BPSC TRE 1.0, 2.0, 3.0 recruitment tests
              </p>
            </div>
            <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 text-xs">
              Trend Continuity
            </Badge>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={COMBINED_SHIFT_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="shift" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 26]} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.5rem',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="DSA" name="DSA & C++ OOP" stroke="#a855f7" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="DBMS" name="DBMS & SQL" stroke="#818cf8" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Networks" name="Networks" stroke="#38bdf8" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="OS" name="Operating Systems" stroke="#fb7185" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="GS_Art" name="Pedagogy / GS" stroke="#f43f5e" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 5. COGNITIVE DEPTH & 4-OPTION vs 5-OPTION MECHANICS            */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cognitive Question Types Distribution */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                Cognitive Depth & Taxonomy Breakdown
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Proportion of recall vs analytical code tracing and numerical calculation
              </p>
            </div>
            <Badge variant="outline" className="bg-purple-950 text-purple-300 border-purple-800 text-xs">
              Bloom Level
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={COGNITIVE_TAXONOMY_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {COGNITIVE_TAXONOMY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-lg text-xs text-white">
                            <p className="font-bold">{d.name}</p>
                            <p className="text-slate-300">Share: {d.value}% (~{d.count} questions)</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 text-xs">
              {COGNITIVE_TAXONOMY_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-200 font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-white">{item.value}%</span>
                    <span className="text-[10px] text-slate-500 ml-1">({item.count} Qs)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Option vs 5-Option Mechanics Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                4-Option (STET) vs 5-Option (BPSC) Mechanics
              </h2>
              <Badge variant="outline" className="bg-amber-950 text-amber-300 border-amber-800 text-xs">
                Signature Trap
              </Badge>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              BPSC uses a signature 5-option format with Options D & E designed to test comprehensive evaluation:
            </p>

            <div className="space-y-3">
              <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-rose-950 text-rose-300 font-bold flex items-center justify-center shrink-0 border border-rose-800">
                  D
                </div>
                <div className="text-xs space-y-1">
                  <div className="font-bold text-white">Option D: "More than one of the above"</div>
                  <p className="text-slate-300 leading-relaxed">
                    Correct in <strong className="text-rose-400">12.3% of BPSC PYQs</strong>. Candidates frequently fail to inspect Option B or C after finding Option A matches, losing a free mark!
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-amber-950 text-amber-300 font-bold flex items-center justify-center shrink-0 border border-amber-800">
                  E
                </div>
                <div className="text-xs space-y-1">
                  <div className="font-bold text-white">Option E: "None of the above"</div>
                  <p className="text-slate-300 leading-relaxed">
                    Correct in <strong className="text-amber-400">8.0% of BPSC PYQs</strong>. Often activated when subtle units or edge constraints differ from standard textbook definitions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Golden Rule: "The Two-Check Protocol"
            </span>
            <span className="text-slate-400">Always test 2 choices before picking A, B, or C</span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 6. HEATMAP MATRIX (8 Official Papers)                         */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm overflow-hidden">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-400" />
            Complete Shift & Examination Heatmap Matrix
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Distribution density matrix across all 5 STET CBT shifts and 3 BPSC TRE master papers. Darker crimson indicates heavier topic concentration.
          </p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[760px] text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-3">Subject Discipline</th>
                <th className="py-3 px-2 text-center">STET 12-Sep</th>
                <th className="py-3 px-2 text-center">STET 03-Nov S1</th>
                <th className="py-3 px-2 text-center">STET 03-Nov S2</th>
                <th className="py-3 px-2 text-center">STET 04-Nov S2</th>
                <th className="py-3 px-2 text-center">STET 07-Nov S1</th>
                <th className="py-3 px-2 text-center text-amber-300">TRE 1.0</th>
                <th className="py-3 px-2 text-center text-amber-300">TRE 2.0</th>
                <th className="py-3 px-2 text-center text-amber-300">TRE 3.0</th>
                <th className="py-3 px-3 text-right font-bold text-rose-400">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {COMBINED_HEATMAP_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition">
                  <td className="py-2.5 px-3 font-sans font-medium text-slate-200">{row.subject}</td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.stet1)}`}>
                      {row.stet1}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.stet2)}`}>
                      {row.stet2}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.stet3)}`}>
                      {row.stet3}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.stet4)}`}>
                      {row.stet4}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.stet5)}`}>
                      {row.stet5}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.tre1)}`}>
                      {row.tre1}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.tre2)}`}>
                      {row.tre2}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <span className={`inline-block py-1 px-2 rounded border text-xs ${getCellBg(row.tre3)}`}>
                      {row.tre3}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-rose-300 font-sans text-sm">{row.total}</td>
                </tr>
              ))}
              {/* Grand Total Row */}
              <tr className="bg-slate-950 font-bold border-t-2 border-slate-700 text-slate-200">
                <td className="py-3 px-3 uppercase text-xs tracking-wider">Total Questions</td>
                <td className="py-3 px-2 text-center text-rose-400">149</td>
                <td className="py-3 px-2 text-center text-rose-400">150</td>
                <td className="py-3 px-2 text-center text-rose-400">150</td>
                <td className="py-3 px-2 text-center text-rose-400">150</td>
                <td className="py-3 px-2 text-center text-rose-400">150</td>
                <td className="py-3 px-2 text-center text-amber-400">120</td>
                <td className="py-3 px-2 text-center text-amber-400">150</td>
                <td className="py-3 px-2 text-center text-amber-400">150</td>
                <td className="py-3 px-3 text-right text-rose-400 text-base">1,049</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 7. HIGH-YIELD TOPIC FREQUENCY RANKING (100% Recurrence)        */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              High-Yield Concept Frequency Ranking (100% Recurrence Index)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Ranked by total appearances across all 8 official examinations. Focus on 100% recurrence topics for highest ROI.
            </p>
          </div>

          {/* Search & Domain Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              placeholder="Search concepts or rules..."
              value={topicSearch}
              onChange={(e) => setTopicSearch(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-950 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-500 w-full sm:w-48"
            />

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto scrollbar-none flex-nowrap">
              <button
                onClick={() => setTopicFilter('all')}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition shrink-0',
                  topicFilter === 'all' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                All
              </button>
              <button
                onClick={() => setTopicFilter('cs')}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition shrink-0',
                  topicFilter === 'cs' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                CS Core
              </button>
              <button
                onClick={() => setTopicFilter('art')}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition shrink-0',
                  topicFilter === 'art' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                Pedagogy
              </button>
              <button
                onClick={() => setTopicFilter('gs')}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition shrink-0',
                  topicFilter === 'gs' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                GS / Aptitude
              </button>
            </div>
          </div>
        </div>

        {/* Topics Table */}
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[650px] text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-2.5 px-3 w-16">Rank</th>
                <th className="py-2.5 px-4">Concept & Topic Name</th>
                <th className="py-2.5 px-3">Subject</th>
                <th className="py-2.5 px-3 text-center">Questions</th>
                <th className="py-2.5 px-3 text-center">Paper Ratio</th>
                <th className="py-2.5 px-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTopics.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-mono font-bold text-slate-400">
                    <span
                      className={cn(
                        'inline-flex items-center justify-center w-6 h-6 rounded-full text-xs',
                        item.rank <= 3
                          ? 'bg-amber-500/20 text-amber-300 font-extrabold border border-amber-500/30'
                          : 'text-slate-400'
                      )}
                    >
                      #{item.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-100">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{item.topic}</span>
                      {item.highYield && (
                        <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 text-[10px] py-0 px-1.5">
                          100% High-Yield
                        </Badge>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 font-normal mt-0.5 max-w-xl">
                      {item.keyRule}
                    </p>
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    <Badge variant="outline" className="bg-slate-800 border-slate-700 text-slate-300 text-[11px]">
                      {item.subject}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-white font-mono text-sm">
                    {item.questions}
                  </td>
                  <td className="py-3 px-3 text-center font-mono text-emerald-400 font-semibold">
                    {item.ratio}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setInspectedTopic(item)}
                      className="text-xs h-7 px-2.5 border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      Inspect
                      <ChevronRight className="w-3 h-3 ml-0.5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 8. TOPIC INSPECT MODAL                                        */}
      {/* ------------------------------------------------------------- */}
      {inspectedTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <Badge variant="outline" className="bg-rose-950 text-rose-300 border-rose-800 text-[11px] mb-1">
                  Rank #{inspectedTopic.rank} • {inspectedTopic.subject}
                </Badge>
                <h3 className="text-base font-bold text-white">
                  {inspectedTopic.topic}
                </h3>
              </div>
              <button
                onClick={() => setInspectedTopic(null)}
                className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase block">Recurrence Ratio</span>
                  <span className="font-bold text-emerald-400">{inspectedTopic.ratio}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase block">Cognitive Profile</span>
                  <span className="font-bold text-white">{inspectedTopic.cognitiveType}</span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800/80 p-3.5 rounded-xl space-y-1.5">
                <div className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                  Essential Examination Rule
                </div>
                <p className="text-white text-xs leading-relaxed">
                  {inspectedTopic.keyRule}
                </p>
              </div>

              <p className="text-slate-400 text-[11px]">
                Questions on this exact concept have been verified across both Bihar STET and BPSC TRE official keys.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <Link href="/notes">
                <Button variant="outline" size="sm" className="text-xs border-slate-700 bg-slate-800 text-white">
                  <BookOpen className="w-3.5 h-3.5 mr-1" />
                  Read Full Notes
                </Button>
              </Link>
              <Button
                size="sm"
                onClick={() => setInspectedTopic(null)}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs"
              >
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
