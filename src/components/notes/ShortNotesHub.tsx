'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Award,
  Layers,
  ArrowRight,
  Sparkles,
  Flame,
  BarChart3,
  FileText,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { SHORT_NOTES_SUBJECTS } from '@/lib/services/shortNotesData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ShortNotesHub() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'CS' | 'Pedagogy' | 'Other'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubjects = SHORT_NOTES_SUBJECTS.filter((sub) => {
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'CS' && sub.category !== 'CS') return false;
      if (selectedCategory === 'Pedagogy' && sub.category !== 'Pedagogy' && sub.category !== 'Other') return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = sub.name.toLowerCase().includes(q);
      const matchTopic = sub.topics.some((t) => t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q));
      if (!matchName && !matchTopic) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 bg-slate-950 text-slate-100 p-3.5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-800 shadow-2xl">
      {/* Title Header */}
      <div className="border-b border-slate-800/80 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-rose-950/60 text-rose-400 border-rose-800/60 font-semibold px-3 py-1">
            <Flame className="w-3.5 h-3.5 mr-1 text-rose-500 fill-rose-500" />
            CuriousBytes Revision Hub
          </Badge>
          <Badge variant="outline" className="bg-slate-900 text-slate-400 border-slate-800">
            Bihar STET Paper II (Code 226)
          </Badge>
          <span className="text-xs text-slate-400 ml-auto hidden sm:inline">
            All 17 Units • Official 2023–2026 Syllabus Covered
          </span>
        </div>

        <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Bihar STET 2026 — Chapter & Topic Short Notes
        </h1>
        <p className="text-xs sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          High-yield, structured revision summaries designed for rapid review based strictly on the official Bihar STET Paper II syllabus. Review comprehensive notes with step-by-step KaTeX proofs, solve important exam questions, or take full topic tests.
        </p>

        {/* 3 Main CuriousBytes Tabs (matching Screenshot 1) */}
        <div className="flex items-center gap-2 mt-6 border-b border-slate-800/80 overflow-x-auto scrollbar-none flex-nowrap -mx-1 px-1">
          <Link
            href="/analytics"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition shrink-0"
          >
            <BarChart3 className="w-4 h-4 text-slate-400" />
            Analysis
          </Link>
          <button
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border-b-2 border-rose-500 bg-rose-500/10 shrink-0"
          >
            <BookOpen className="w-4 h-4 text-rose-400" />
            Short Notes
          </button>
          <Link
            href="/pyq-explorer"
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition shrink-0"
          >
            <FileText className="w-4 h-4 text-slate-400" />
            Practice PYQs
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 sm:pb-0 sm:flex-wrap -mx-1 px-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0',
              selectedCategory === 'all'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            )}
          >
            All Units ({SHORT_NOTES_SUBJECTS.length})
          </button>
          <button
            onClick={() => setSelectedCategory('CS')}
            className={cn(
              'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0',
              selectedCategory === 'CS'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            )}
          >
            Unit I: CS (100M · 15)
          </button>
          <button
            onClick={() => setSelectedCategory('Pedagogy')}
            className={cn(
              'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0',
              selectedCategory === 'Pedagogy'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            )}
          >
            Unit II: Teaching & Skills (50M · 2)
          </button>
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search units or topics (e.g. K-Map, Bloom)..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
      </div>

      {/* Grid of Subject Cards (matching Screenshot 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((sub) => (
          <Link
            key={sub.slug}
            href={`/notes/${sub.slug}`}
            className="group relative bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between"
          >
            {/* Top Accent Line */}
            <div
              className={cn(
                'absolute top-0 left-0 right-0 h-1 transition-all group-hover:h-1.5',
                sub.category === 'CS'
                  ? 'bg-gradient-to-r from-rose-500 via-rose-400 to-amber-500'
                  : 'bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500'
              )}
            />

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-white group-hover:text-rose-300 transition-colors">
                  {sub.name}
                </h3>
                <span className="font-mono text-xs font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                  {sub.weightage}
                </span>
              </div>

              <div className="space-y-1 text-xs text-slate-400">
                <p className="font-medium text-slate-300">{sub.perPaper}</p>
                <p className="text-slate-500">{sub.topics.length} Structured Revision Topics</p>
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-rose-400 group-hover:text-rose-300">
              <span>Read Notes & Important Questions</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
