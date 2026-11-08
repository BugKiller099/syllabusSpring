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
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

// 1. Subject Weightage Data
const SUBJECT_WEIGHTAGE_DATA = [
  { subject: 'Art of Teaching (Pedagogy)', questions: 150, share: 20.3, perPaper: 30.0, color: '#f43f5e' },
  { subject: 'Operating Systems', questions: 105, share: 14.2, perPaper: 21.0, color: '#fb7185' },
  { subject: 'Other Skills (GK, Math, EVS, LR)', questions: 100, share: 13.5, perPaper: 20.0, color: '#f97316' },
  { subject: 'Computer Networks', questions: 98, share: 13.3, perPaper: 19.6, color: '#38bdf8' },
  { subject: 'Database Management Systems', questions: 88, share: 11.9, perPaper: 17.6, color: '#818cf8' },
  { subject: 'Data Structures & C++ OOP', questions: 85, share: 11.5, perPaper: 17.0, color: '#a855f7' },
  { subject: 'Computer Organization & Architecture', questions: 78, share: 10.6, perPaper: 15.6, color: '#e879f9' },
  { subject: 'Software Engineering & Web Tech', questions: 45, share: 6.1, perPaper: 9.0, color: '#34d399' },
];

// 2. Trend Across Papers (Share in %)
const SHIFT_TREND_DATA = [
  { shift: '12-Sep S1', OS: 14.0, Networks: 12.0, DBMS: 10.0, DSA: 13.0, COA: 10.0, ArtOfTeaching: 20.0 },
  { shift: '03-Nov S1', OS: 15.3, Networks: 14.0, DBMS: 12.0, DSA: 11.3, COA: 10.7, ArtOfTeaching: 20.0 },
  { shift: '03-Nov S2', OS: 13.3, Networks: 14.7, DBMS: 12.7, DSA: 12.0, COA: 10.0, ArtOfTeaching: 20.0 },
  { shift: '04-Nov S2', OS: 14.7, Networks: 12.7, DBMS: 11.3, DSA: 10.7, COA: 11.3, ArtOfTeaching: 20.0 },
  { shift: '07-Nov S1', OS: 13.4, Networks: 13.4, DBMS: 11.4, DSA: 10.7, COA: 10.7, ArtOfTeaching: 20.1 },
];

// 3. Heatmap Matrix Data
const HEATMAP_MATRIX = [
  { subject: 'Art of Teaching (30M Pedagogy)', s1: 30, s2: 30, s3: 30, s4: 30, s5: 30, total: 150 },
  { subject: 'Operating Systems', s1: 21, s2: 23, s3: 20, s4: 22, s5: 19, total: 105 },
  { subject: 'Other Skills (20M GK/Math/EVS/LR)', s1: 20, s2: 20, s3: 20, s4: 20, s5: 20, total: 100 },
  { subject: 'Computer Networks', s1: 18, s2: 21, s3: 22, s4: 19, s5: 18, total: 98 },
  { subject: 'Database Management Systems', s1: 15, s2: 18, s3: 19, s4: 17, s5: 19, total: 88 },
  { subject: 'Data Structures & C++ OOP', s1: 19, s2: 17, s3: 18, s4: 16, s5: 15, total: 85 },
  { subject: 'Computer Organization & Architecture', s1: 15, s2: 16, s3: 15, s4: 17, s5: 15, total: 78 },
  { subject: 'Software Engineering & Web Tech', s1: 11, s2: 5, s3: 6, s4: 9, s5: 14, total: 45 },
];

// 4. High-Yield Topic Table
const TOP_REPEATED_TOPICS = [
  { rank: 1, topic: 'Database Normalization (1NF–BCNF & Dependencies)', subject: 'DBMS', questions: 28, ratio: '5/5 (100%)', highYield: true },
  { rank: 2, topic: 'CPU Scheduling Algorithms (Round Robin, FCFS, Gantt)', subject: 'Operating Systems', questions: 24, ratio: '5/5 (100%)', highYield: true },
  { rank: 3, topic: 'Microteaching Cycle & Indian Model Duration (36 mins)', subject: 'Art of Teaching', questions: 22, ratio: '5/5 (100%)', highYield: true },
  { rank: 4, topic: 'OSI Reference Model & Transport Layer Protocols', subject: 'Computer Networks', questions: 21, ratio: '5/5 (100%)', highYield: true },
  { rank: 5, topic: 'Coffman Deadlock Conditions & Banker\'s Algorithm', subject: 'Operating Systems', questions: 19, ratio: '5/5 (100%)', highYield: true },
  { rank: 6, topic: 'Bloom\'s Revised Taxonomy & Actionable Objectives', subject: 'Art of Teaching', questions: 18, ratio: '5/5 (100%)', highYield: true },
  { rank: 7, topic: 'IPv4 Addressing, Subnet Masks & CIDR Prefixes', subject: 'Computer Networks', questions: 17, ratio: '5/5 (100%)', highYield: true },
  { rank: 8, topic: 'C++ Object-Oriented Programming & Inheritance', subject: 'DSA & OOP', questions: 16, ratio: '5/5 (100%)', highYield: true },
  { rank: 9, topic: 'Memory Hierarchy, CPU Registers & Cache Mapping', subject: 'COA', questions: 15, ratio: '5/5 (100%)', highYield: true },
  { rank: 10, topic: 'Continuous and Comprehensive Evaluation (CCE)', subject: 'Art of Teaching', questions: 14, ratio: '5/5 (100%)', highYield: true },
  { rank: 11, topic: 'Binary Search Tree & In-order Sorted Traversal', subject: 'DSA & OOP', questions: 14, ratio: '4/5 (80%)', highYield: false },
  { rank: 12, topic: 'Stack Applications & Postfix Expression Evaluation', subject: 'DSA & OOP', questions: 13, ratio: '4/5 (80%)', highYield: false },
  { rank: 13, topic: 'Transaction ACID Properties, Durability & Recovery', subject: 'DBMS', questions: 13, ratio: '4/5 (80%)', highYield: false },
  { rank: 14, topic: 'Virtual Memory, Demand Paging & Page Replacement', subject: 'Operating Systems', questions: 12, ratio: '4/5 (80%)', highYield: false },
  { rank: 15, topic: 'Herbartian 5-Step Lesson Planning Approach', subject: 'Art of Teaching', questions: 12, ratio: '4/5 (80%)', highYield: false },
  { rank: 16, topic: 'Network Topologies (Star/Mesh) & Switching Hubs', subject: 'Computer Networks', questions: 11, ratio: '4/5 (80%)', highYield: false },
  { rank: 17, topic: 'Logic Families, CMOS Inverters & Power Dissipation', subject: 'COA', questions: 10, ratio: '4/5 (80%)', highYield: false },
  { rank: 18, topic: 'Software Testing (Black-Box vs White-Box Testing)', subject: 'Software Eng', questions: 10, ratio: '4/5 (80%)', highYield: false },
  { rank: 19, topic: 'Valmiki National Park & Bihar State Geography', subject: 'Other Skills (GK)', questions: 9, ratio: '4/5 (80%)', highYield: false },
  { rank: 20, topic: 'Greenhouse Effect & Atmospheric Gas Absorption', subject: 'Other Skills (EVS)', questions: 9, ratio: '4/5 (80%)', highYield: false },
  { rank: 21, topic: 'Profit, Loss & Percentage Aptitude Calculations', subject: 'Other Skills (Math)', questions: 8, ratio: '4/5 (80%)', highYield: false },
  { rank: 22, topic: 'Letter Shift Coding-Decoding Alphanumeric Patterns', subject: 'Other Skills (LR)', questions: 8, ratio: '4/5 (80%)', highYield: false },
  { rank: 23, topic: 'Programmable Logic Arrays (PLA AND/OR Arrays)', subject: 'COA', questions: 7, ratio: '3/5 (60%)', highYield: false },
  { rank: 24, topic: 'Fiber-Optic Cables & Total Internal Reflection', subject: 'Computer Networks', questions: 7, ratio: '3/5 (60%)', highYield: false },
  { rank: 25, topic: 'Software Quality Assurance (SQA) & Auditing', subject: 'Software Eng', questions: 6, ratio: '3/5 (60%)', highYield: false },
];

export function StetExamIntelligence() {
  const [topicFilter, setTopicFilter] = useState<'all' | 'cs' | 'art' | 'other'>('all');

  const filteredTopics = TOP_REPEATED_TOPICS.filter((t) => {
    if (topicFilter === 'all') return true;
    if (topicFilter === 'art') return t.subject === 'Art of Teaching';
    if (topicFilter === 'other') return t.subject.startsWith('Other Skills');
    return !t.subject.startsWith('Other Skills') && t.subject !== 'Art of Teaching';
  });

  // Calculate cell heatmap background
  const getCellBg = (val: number) => {
    if (val >= 25) return 'bg-rose-900/90 text-rose-100 font-bold border-rose-700/50';
    if (val >= 20) return 'bg-rose-800/80 text-rose-100 font-bold border-rose-700/40';
    if (val >= 16) return 'bg-rose-950/70 text-rose-200 font-semibold border-rose-900/40';
    if (val >= 10) return 'bg-rose-950/40 text-rose-300 font-medium border-slate-800';
    return 'bg-slate-900/70 text-slate-400 border-slate-800';
  };

  return (
    <div className="space-y-8 bg-slate-950 text-slate-100 p-3.5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-800 shadow-2xl">
      {/* Title Header */}
      <div className="border-b border-slate-800/80 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 font-semibold px-3 py-1">
            <Flame className="w-3.5 h-3.5 mr-1 text-rose-500 fill-rose-500" />
            Exam Intelligence Engine
          </Badge>
          <Badge variant="outline" className="bg-slate-900 text-slate-400 border-slate-800">
            Bihar STET Paper II (Code 226)
          </Badge>
          <Badge variant="outline" className="bg-blue-950/60 text-blue-400 border-blue-800/60">
            Higher Secondary (Classes 11–12)
          </Badge>
        </div>
        <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Bihar STET PYQ Intelligence & Weightage Analysis
        </h1>
        <p className="text-xs sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Aggregated empirical insights across all official BSEB STET examination papers. Direct paper-by-paper subject weightages, shifting trends, and recurring high-yield question topics.
        </p>

        {/* CuriousBytes 3-Tab Bar (matching Screenshot 1) */}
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

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Official Shifts
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">5 Papers</div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">100% verified BSEB papers</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Analyzed Questions
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">749 Qs</div>
          <p className="text-[11px] sm:text-xs text-emerald-400 font-medium mt-1">Exact official answer keys</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Core Disciplines
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">8 Subjects</div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">CS, Pedagogy & Skills</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 sm:p-5 hover:border-slate-700 transition">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            Timeline
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
          </div>
          <div className="text-xl sm:text-3xl font-extrabold text-white mt-1.5 sm:mt-2">2023–2025</div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">+ 2019/2020 archives</p>
        </div>
      </div>

      {/* Row: Subject Weightage (Bar) + Shift Trends (Line) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Weightage Horizontal Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-rose-400" />
                Subject Weightage
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Share of all Bihar STET questions, every paper combined</p>
            </div>
            <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 text-xs">
              749 Questions
            </Badge>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SUBJECT_WEIGHTAGE_DATA}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.3} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} domain={[0, 160]} tickFormatter={(v) => `${v} Qs`} />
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
                          <p className="text-slate-400 mt-0.5">Avg ~{data.perPaper} questions per paper</p>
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

        {/* Most-asked Subjects Over the Shifts */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Subject Trend Across Shifts
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Share of each paper (in %) across official exam shifts</p>
            </div>
            <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 text-xs">
              Shift Consistency
            </Badge>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SHIFT_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="shift" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 25]} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="ArtOfTeaching" name="Art of Teaching" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="OS" name="Operating Systems" stroke="#fb7185" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Networks" name="Computer Networks" stroke="#38bdf8" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="DBMS" name="DBMS & SQL" stroke="#818cf8" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="DSA" name="DSA & C++" stroke="#a855f7" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="COA" name="COA & Logic" stroke="#e879f9" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heatmap Matrix: Questions per Subject in Each Paper */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm overflow-hidden">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-400" />
            Heatmap Matrix: Questions per Subject in Each Paper
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Distribution density matrix of questions asked per shift. Darker crimson shading indicates a higher concentration in that paper.
          </p>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[620px] text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-3 text-center">12-Sep 2023</th>
                <th className="py-3 px-3 text-center">03-Nov S1</th>
                <th className="py-3 px-3 text-center">03-Nov S2</th>
                <th className="py-3 px-3 text-center">04-Nov S2</th>
                <th className="py-3 px-3 text-center">07-Nov S1</th>
                <th className="py-3 px-4 text-right font-bold text-rose-400">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {HEATMAP_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition">
                  <td className="py-2.5 px-4 font-sans font-medium text-slate-200">{row.subject}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block py-1 px-2.5 rounded border text-xs ${getCellBg(row.s1)}`}>
                      {row.s1}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block py-1 px-2.5 rounded border text-xs ${getCellBg(row.s2)}`}>
                      {row.s2}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block py-1 px-2.5 rounded border text-xs ${getCellBg(row.s3)}`}>
                      {row.s3}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block py-1 px-2.5 rounded border text-xs ${getCellBg(row.s4)}`}>
                      {row.s4}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block py-1 px-2.5 rounded border text-xs ${getCellBg(row.s5)}`}>
                      {row.s5}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-bold text-rose-300 font-sans text-sm">{row.total}</td>
                </tr>
              ))}
              {/* Column Totals */}
              <tr className="bg-slate-950 font-bold border-t-2 border-slate-700 text-slate-200">
                <td className="py-3 px-4 uppercase text-xs tracking-wider">Total Questions</td>
                <td className="py-3 px-3 text-center text-rose-400">149</td>
                <td className="py-3 px-3 text-center text-rose-400">150</td>
                <td className="py-3 px-3 text-center text-rose-400">150</td>
                <td className="py-3 px-3 text-center text-rose-400">150</td>
                <td className="py-3 px-3 text-center text-rose-400">150</td>
                <td className="py-3 px-4 text-right text-rose-400 text-base">749</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* High-Yield Repeating Topics Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              High-Yield Topic Frequency Ranking
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Ranked list of the most recurring topics across official Bihar STET papers. Focus on 100% recurrence topics for highest ROI.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto scrollbar-none flex-nowrap w-full sm:w-auto">
            <button
              onClick={() => setTopicFilter('all')}
              className={`px-3 py-1 rounded text-xs font-medium transition shrink-0 ${
                topicFilter === 'all' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Topics
            </button>
            <button
              onClick={() => setTopicFilter('cs')}
              className={`px-3 py-1 rounded text-xs font-medium transition shrink-0 ${
                topicFilter === 'cs' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Computer Science
            </button>
            <button
              onClick={() => setTopicFilter('art')}
              className={`px-3 py-1 rounded text-xs font-medium transition shrink-0 ${
                topicFilter === 'art' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Art of Teaching
            </button>
            <button
              onClick={() => setTopicFilter('other')}
              className={`px-3 py-1 rounded text-xs font-medium transition shrink-0 ${
                topicFilter === 'other' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Other Skills
            </button>
          </div>
        </div>

        {/* Topics Table */}
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[550px] text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-2.5 px-3 w-16">Rank</th>
                <th className="py-2.5 px-4">Topic Name</th>
                <th className="py-2.5 px-4">Subject</th>
                <th className="py-2.5 px-4 text-center">Questions</th>
                <th className="py-2.5 px-4 text-right">Paper Appearance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTopics.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-mono font-bold text-slate-400">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                      item.rank <= 3 ? 'bg-amber-500/20 text-amber-300 font-extrabold border border-amber-500/30' : 'text-slate-400'
                    }`}>
                      #{item.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-100 flex items-center gap-2">
                    {item.topic}
                    {item.highYield && (
                      <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 text-[10px] py-0 px-1.5">
                        High Yield
                      </Badge>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-300">
                    <Badge variant="outline" className="bg-slate-800 border-slate-700 text-slate-300 text-[11px]">
                      {item.subject}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-white font-mono text-sm">
                    {item.questions}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-400 font-semibold">
                    {item.ratio}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

