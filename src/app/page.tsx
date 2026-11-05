import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  BookOpen,
  FileCheck,
  Target,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Layers,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-xs">
            <GraduationCap className="h-4 w-4" />
            <span>Targeting Bihar STET 2026 (Paper II Computer Science & Art of Teaching)</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight sm:leading-none">
            A Serious, Chapter-Wise <br className="hidden sm:inline" />
            <span className="text-blue-600">Exam Preparation Platform</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
            Free, distraction-free study workspace. Follow the exact journey: 
            <span className="font-semibold text-slate-800"> Exam → Paper → Subject → Chapter → Topic → Notes → PYQs → Practice</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link href="/exams/bihar-stet-2026">
              <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 shadow-sm">
                Explore Syllabus & Topics
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-300 font-semibold px-8">
                Student Dashboard
              </Button>
            </Link>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              100% Free at launch
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Authentic BSEB Past Papers
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Human-Reviewed Solutions
            </span>
          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Engineered for Deep Academic Preparation
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            No gimmicks, no aggressive paywalls, and no noisy advertisements. Just focused chapter study.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-slate-200">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 mb-2">
                <Layers className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold">Chapter-First Architecture</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Study topic by topic. Track your completion with an interactive checklist and jump directly from topics into high-yield revision notes.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 mb-2">
                <FileCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold">Authentic Past Papers (PYQs)</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Clear provenance labels: we distinguish real BSEB past papers from synthetic practice questions. Never guess where a problem came from.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 mb-2">
                <Target className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold">Targeted Mistake Notebook</CardTitle>
              <CardDescription className="text-xs leading-relaxed">
                Automatically log incorrect answers. Categorize errors (conceptual, misread, calculation) and re-attempt questions until mastered.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Featured Exam Scheme Callout */}
      <section className="py-12 bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50/50 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-3 max-w-xl">
            <Badge variant="outline" className="bg-blue-600 text-white border-transparent text-xs">
              Configured & Ready
            </Badge>
            <h3 className="text-2xl font-bold text-slate-900">
              Bihar STET 2026 (Paper II) Complete Curriculum
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              100 Marks Computer Science (COA, Programming, DSA, DBMS, OS, Networks, Software Engineering) + 50 Marks Art of Teaching & General Competencies.
            </p>
          </div>

          <Link href="/exams/bihar-stet-2026">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shadow-sm">
              Start Studying Now
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-semibold text-slate-700">
            SyllabusSpring © 2026 — Free, Chapter-Wise Academic Platform
          </div>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/pyq-explorer" className="hover:text-blue-600">PYQs</Link>
            <Link href="/admin" className="hover:text-blue-600">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
