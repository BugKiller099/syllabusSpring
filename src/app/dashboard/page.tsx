import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Target,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Bookmark,
  FileQuestion,
  GraduationCap,
  Sparkles,
  Flame,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { ContentService } from '@/lib/services/contentService';

export default async function DashboardPage() {
  const exam = await ContentService.getExamBySlug('bihar-stet-2026');
  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];
  const activePaper = papers[0];

  // In production, these come from user's test_attempts, study_sessions, bookmarks, and syllabus_progress tables
  const userStats = {
    syllabusCompletion: 25, // 25% completed
    dailyGoalMinutes: 30,
    studiedMinutesToday: 18,
    questionsAttempted: 14,
    correctAnswers: 11,
    accuracy: 78.5,
    bookmarksCount: 3,
    pendingMistakesCount: 3,
    lastStudiedTopic: {
      name: 'Database Normalization (1NF, 2NF, 3NF, BCNF)',
      chapterName: 'Database Management Systems',
      chapterSlug: 'dbms',
      slug: 'database-normalization',
    },
    suggestedNext: {
      title: 'Operating Systems: CPU Scheduling Algorithms',
      reason: 'Key syllabus unit with 4 authentic past questions in recent exams.',
      chapterSlug: 'os',
    },
    weakChapters: [
      { name: 'Operating Systems', accuracy: 50, attempts: 4 },
    ],
    strongChapters: [
      { name: 'Database Management Systems', accuracy: 88, attempts: 8 },
    ],
  };

  const hasSufficientData = userStats.questionsAttempted >= 5;

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-2xl border border-blue-200/80 bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Target: Bihar STET 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, Student
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed">
              Paper II Computer Science & Art of Teaching. Your daily goal is within reach — continue from where you left off.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={`/chapters/${userStats.lastStudiedTopic.chapterSlug}`}>
              <Button size="lg" className="w-full bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow">
                Continue Studying
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* 4 Key Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Syllabus Completion */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Syllabus Progress
              </CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{userStats.syllabusCompletion}%</div>
              <Progress value={userStats.syllabusCompletion} className="mt-2" />
              <p className="text-xs text-slate-500 mt-2">
                4 of 16 topics marked completed
              </p>
            </CardContent>
          </Card>

          {/* Daily Study Goal */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Study Time Today
              </CardTitle>
              <Clock className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {userStats.studiedMinutesToday} <span className="text-sm font-normal text-slate-500">/ {userStats.dailyGoalMinutes}m</span>
              </div>
              <Progress
                value={(userStats.studiedMinutesToday / userStats.dailyGoalMinutes) * 100}
                indicatorColor="bg-emerald-600"
                className="mt-2"
              />
              <p className="text-xs text-slate-500 mt-2">
                60% of today's target achieved
              </p>
            </CardContent>
          </Card>

          {/* Accuracy */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Overall Accuracy
              </CardTitle>
              <Target className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              {hasSufficientData ? (
                <>
                  <div className="text-2xl font-bold text-slate-900">{userStats.accuracy}%</div>
                  <p className="text-xs text-emerald-600 font-medium mt-1">
                    {userStats.correctAnswers} correct out of {userStats.questionsAttempted} Qs
                  </p>
                </>
              ) : (
                <>
                  <div className="text-sm font-semibold text-slate-400">Insufficient Data</div>
                  <p className="text-xs text-slate-400 mt-1">Attempt at least 5 questions to calculate</p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Mistake Notebook Queue */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Mistake Notebook
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{userStats.pendingMistakesCount}</div>
              <p className="text-xs text-amber-700 font-medium mt-1">
                Questions awaiting re-attempt
              </p>
              <Link href="/mistakes" className="inline-block mt-2 text-xs text-blue-600 hover:underline">
                Review mistakes &rarr;
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Explainable Recommendation Callout */}
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                Suggested Next Activity
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {userStats.suggestedNext.title}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                {userStats.suggestedNext.reason}
              </div>
            </div>
          </div>

          <Link href={`/chapters/${userStats.suggestedNext.chapterSlug}`}>
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap">
              Study Chapter
            </Button>
          </Link>
        </div>

        {/* 2-Column Section: Strong vs Weak Chapters & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chapter Mastery Diagnostics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Diagnostic Performance</CardTitle>
              <CardDescription>
                Based on your actual test responses and chapter quizzes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Strong Chapters (&ge; 75% accuracy)
                </div>
                {userStats.strongChapters.map((sc) => (
                  <div key={sc.name} className="flex items-center justify-between rounded-lg border border-slate-100 p-3 bg-slate-50/40">
                    <span className="text-sm font-medium text-slate-900">{sc.name}</span>
                    <Badge variant="published">{sc.accuracy}% ({sc.attempts} Qs)</Badge>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-xs font-semibold text-rose-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                  Needs Revision (&lt; 60% accuracy)
                </div>
                {userStats.weakChapters.map((wc) => (
                  <div key={wc.name} className="flex items-center justify-between rounded-lg border border-slate-100 p-3 bg-slate-50/40">
                    <span className="text-sm font-medium text-slate-900">{wc.name}</span>
                    <Badge variant="hard">{wc.accuracy}% ({wc.attempts} Qs)</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Hub: Shortcuts to Bookmarks, Full Mock & PYQs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Study Shortcuts</CardTitle>
              <CardDescription>
                Jump straight into authentic past papers or simulated tests
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link
                href="/analytics"
                className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50/50 p-3.5 hover:border-rose-400 hover:bg-rose-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-rose-500 text-white shadow-sm">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 group-hover:text-rose-700 transition">
                      Bihar STET Exam Intelligence (749 PYQs)
                    </div>
                    <div className="text-xs text-rose-700">
                      CuriousBytes-style weightage, shift trends & topic heatmap
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-rose-600 group-hover:translate-x-0.5 transition" />
              </Link>

              <Link
                href="/pyq-explorer"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3.5 hover:border-blue-400 hover:bg-blue-50/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-emerald-50 text-emerald-700">
                    <FileQuestion className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Explore Authentic PYQs</div>
                    <div className="text-xs text-slate-500">Filtered by Year (2023, 2024) and Subject</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                href="/tests/test-stet-full-1"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3.5 hover:border-blue-400 hover:bg-blue-50/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-blue-50 text-blue-700">
                    <Target className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Take 150-Mark Full Mock</div>
                    <div className="text-xs text-slate-500">Timed 150 mins with official BSEB marking</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                href="/bookmarks"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3.5 hover:border-blue-400 hover:bg-blue-50/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-amber-50 text-amber-700">
                    <Bookmark className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Saved Bookmarks ({userStats.bookmarksCount})</div>
                    <div className="text-xs text-slate-500">Questions saved for final revision</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

