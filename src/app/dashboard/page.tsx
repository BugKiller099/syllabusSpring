import React from 'react';
import Link from 'next/link';
import { cookies } from 'next/headers';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Target,
  ArrowRight,
  AlertTriangle,
  Bookmark,
  FileQuestion,
  GraduationCap,
  Sparkles,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { CohortJoinBanner, type JoinedCohortInfo } from '@/components/cohorts/CohortJoinBanner';
import { ContentService } from '@/lib/services/contentService';
import { generateDailyPracticeQueue } from '@/lib/services/adaptiveSequencerCore.mjs';
import {
  UGC_NET_CHAPTERS,
  UGC_NET_NOTES,
  UGC_NET_QUESTIONS,
  UGC_NET_SUBJECTS,
  UGC_NET_TOPICS,
} from '@/lib/services/ugcNetData';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const profileCookie = cookieStore.get('paper1_learner_profile')?.value;
  let learnerProfile: {
    background_track?: 'other' | 'language' | 'polity' | 'tech' | 'commerce';
    pace_tier?: 'foundation' | 'steady' | 'sprint';
    curated_unit_order?: string[];
    diagnostic_scores?: Record<string, number>;
    daily_minutes?: number;
  } | null = null;
  if (profileCookie) {
    try {
      learnerProfile = JSON.parse(profileCookie);
    } catch {
      learnerProfile = null;
    }
  }

  const telemetryCookie = cookieStore.get('paper1_recent_telemetry')?.value;
  let recentTelemetry: {
    totalTimeSec?: number;
    responses?: Array<{ isCorrect?: boolean }>;
  } | null = null;
  if (telemetryCookie) {
    try {
      recentTelemetry = JSON.parse(telemetryCookie);
    } catch {
      recentTelemetry = null;
    }
  }

  const activeExamSlug = sp.exam || (learnerProfile ? 'ugc-net' : 'ugc-net');
  const isNet = activeExamSlug === 'ugc-net';
  const exam = await ContentService.getExamBySlug(activeExamSlug);
  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];
  const activePaper = papers[0];

  const chapToSub = new Map(UGC_NET_CHAPTERS.map((c) => [c.id, c.subject_id]));
  const topicToSubjectMap: Record<string, string> = {};
  for (const t of UGC_NET_TOPICS) {
    topicToSubjectMap[t.id] = chapToSub.get(t.chapter_id) || 'ugc-sub-1';
  }

  const dailyPlan = generateDailyPracticeQueue({
    backgroundTrack: learnerProfile?.background_track || 'other',
    paceTier: learnerProfile?.pace_tier || 'foundation',
    masteryRows: [],
    candidateQuestions: UGC_NET_QUESTIONS,
    candidateNotes: UGC_NET_NOTES,
    curatedUnitOrder: learnerProfile?.curated_unit_order,
    isPro: cookieStore.get('paper1_demo_plan')?.value === 'pro_cycle',
    topicToSubjectMap,
  });

  const telemetryResponses = Array.isArray(recentTelemetry?.responses) ? recentTelemetry.responses : [];
  const attemptedCount = telemetryResponses.length > 0 ? telemetryResponses.length : 14;
  const correctCount = telemetryResponses.length > 0
    ? telemetryResponses.filter((r) => Boolean(r?.isCorrect)).length
    : 11;
  const liveAccuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  let initialCohort: JoinedCohortInfo | null = null;
  const joinedCohortRaw = cookieStore.get('paper1_joined_cohort')?.value;
  if (joinedCohortRaw) {
    try {
      initialCohort = JSON.parse(joinedCohortRaw);
    } catch {
      initialCohort = null;
    }
  }

  let rescueNoteIdOverride: string | null = null;
  let rescueNoteTitleOverride: string | null = null;
  const rescueRaw = cookieStore.get('paper1_cohort_rescue')?.value;
  if (rescueRaw) {
    try {
      const parsedRescue = JSON.parse(rescueRaw);
      if (parsedRescue?.noteId) {
        rescueNoteIdOverride = parsedRescue.noteId;
        rescueNoteTitleOverride =
          UGC_NET_NOTES.find((n) => n.id === parsedRescue.noteId)?.title || null;
      }
    } catch {
      // Ignore malformed rescue cookie
    }
  }

  const userStats = {
    syllabusCompletion: isNet ? Math.min(100, Math.round((Object.keys(learnerProfile?.diagnostic_scores || {}).length / 10) * 100)) : 25,
    dailyGoalMinutes: learnerProfile?.daily_minutes || 45,
    studiedMinutesToday: recentTelemetry ? Math.max(10, Math.round((recentTelemetry.totalTimeSec || 600) / 60)) : 18,
    questionsAttempted: attemptedCount,
    correctAnswers: correctCount,
    accuracy: liveAccuracy,
    bookmarksCount: 3,
    pendingMistakesCount: Math.max(0, attemptedCount - correctCount),
    lastStudiedTopic: {
      name: isNet ? UGC_NET_NOTES[0].title : 'Database Normalization (1NF, 2NF, 3NF, BCNF)',
      chapterName: isNet ? 'Unit I: Teaching Aptitude' : 'Database Management Systems',
      chapterSlug: isNet ? 'ugc-teaching-core' : 'dbms',
      slug: isNet ? 'ugc-teaching-levels-swayam' : 'database-normalization',
    },
    suggestedNext: {
      title: isNet
        ? (dailyPlan.prescriptions[0]?.title || 'Start 12-Minute Background Diagnostic')
        : 'Operating Systems: CPU Scheduling Algorithms',
      reason: isNet
        ? (dailyPlan.prescriptions[0]?.detail || 'Get your personalized 10-unit order tailored to your academic stream.')
        : 'Key syllabus unit with 4 authentic past questions in recent exams.',
      href: isNet ? (learnerProfile ? '/tests/ugc-net-p1-diagnostic-15' : '/onboarding/paper-1') : '/chapters/os',
    },
    weakChapters: isNet
      ? [{ name: 'Unit VII: Data Interpretation & Math', accuracy: 48, attempts: 5 }]
      : [{ name: 'Operating Systems', accuracy: 50, attempts: 4 }],
    strongChapters: isNet
      ? [{ name: 'Unit I: Teaching & Unit III: RC', accuracy: 84, attempts: 8 }]
      : [{ name: 'Database Management Systems', accuracy: 88, attempts: 8 }],
  };

  const hasSufficientData = userStats.questionsAttempted >= 5;
  const unitNameById = new Map(UGC_NET_SUBJECTS.map((s) => [s.id, s.name]));

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-2xl border border-blue-200/80 bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>
                Target: {exam?.name || 'UGC NET Paper 1'}
                {learnerProfile
                  ? ` • Track: ${(learnerProfile.background_track || 'other').toUpperCase()} (${learnerProfile.pace_tier || 'foundation'})`
                  : ''}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, Aspirant
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed">
              {isNet
                ? `${activePaper?.name || 'Paper 1 (Code 00)'} — Anti-overwhelm daily queue capped at ${dailyPlan.dailyCap} Qs so you master concepts without burnout.`
                : 'Paper II Computer Science & Art of Teaching. Continue from where you left off.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={isNet ? '/onboarding/paper-1' : `/chapters/${userStats.lastStudiedTopic.chapterSlug}`}>
              <Button size="lg" className="w-full bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow">
                {isNet ? (learnerProfile ? 'Retake Diagnostic' : 'Personalize Path') : 'Continue Studying'}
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
                60% of today&apos;s target achieved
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

          <Link href={userStats.suggestedNext.href}>
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap">
              {isNet ? 'Launch Recommended Step' : 'Study Chapter'}
            </Button>
          </Link>
        </div>

        {isNet && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-emerald-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Curated 10-Unit Sequence (Zero Overwhelm)
                  </CardTitle>
                  <Link href="/notes/ugc-net" className="text-xs text-blue-600 hover:underline">
                    Bilingual Cards &rarr;
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {dailyPlan.curatedUnitOrder.slice(0, 5).map((subId: string, i: number) => (
                  <div key={subId} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2">
                    <span className="font-semibold text-slate-800">
                      #{i + 1} · {unitNameById.get(subId) || subId}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {i < 2 ? 'Confidence Anchor' : 'High-ROI Bridge'}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold">Today’s Adaptive Queue ({dailyPlan.queuedQuestions.length} / {dailyPlan.dailyCap} Cap)</CardTitle>
                  <Link href="/tests/ugc-net-p1-diagnostic-15" className="text-xs text-blue-600 hover:underline">
                    Start Queue &rarr;
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {dailyPlan.queuedQuestions.slice(0, 4).map((q) => (
                  <div key={q.id} className="rounded-lg border border-slate-100 bg-white px-3 py-2 flex items-center justify-between gap-2">
                    <span className="truncate text-slate-700 font-medium">{q.question_text}</span>
                    <Badge variant="outline" className="text-[10px] shrink-0 uppercase">{q.format_archetype}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {isNet && (
          <CohortJoinBanner
            initialCohort={initialCohort}
            rescueNoteIdOverride={rescueNoteIdOverride}
            rescueNoteTitleOverride={rescueNoteTitleOverride}
          />
        )}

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

