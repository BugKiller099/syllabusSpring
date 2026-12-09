import React from 'react';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { Clock, ArrowRight, Lock, Sparkles } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { resolveEntitlements } from '@/lib/billing/entitlementsCore.mjs';
import type { PlanTier } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';

export default async function PracticeCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const sp = await searchParams;
  const cookieStore = await cookies();
  const planTier = (cookieStore.get('paper1_demo_plan')?.value || 'free') as PlanTier;
  const entitlements = resolveEntitlements(planTier);
  const isPro = entitlements.isPro;
  const activeSlug = sp.exam || 'ugc-net';
  const exam =
    (await ContentService.getExamBySlug(activeSlug)) ||
    (await ContentService.getExamBySlug('bihar-stet-2026'));
  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];
  const tests = papers[0] ? await ContentService.getTestsByPaperId(papers[0].id) : [];
  const isNet = exam?.slug === 'ugc-net';

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Practice & Test Series
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
              {exam?.name || 'Practice Center'} — Simulated Tests
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {isNet
                ? 'Attempt timed UGC NET Paper 1 diagnostic tests and full split-pane CBT simulations with verified keys and zero negative marking.'
                : 'Take timed chapter-wise diagnostic tests or simulated computer-based tests (CBT).'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/practice?exam=ugc-net">
              <Button variant={isNet ? 'default' : 'outline'} size="sm">UGC NET Paper 1</Button>
            </Link>
            <Link href="/practice?exam=bihar-stet-2026">
              <Button variant={!isNet ? 'default' : 'outline'} size="sm">Bihar STET 2026</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tests.map((test) => {
            const isFullLength = test.test_type === 'full_length';
            const requiresPro = isNet && isFullLength && !isPro;

            return (
              <Card
                key={test.id}
                className={isFullLength ? 'border-blue-300 bg-gradient-to-br from-blue-50/30 to-white shadow-sm' : ''}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={isFullLength ? 'default' : 'secondary'} className="capitalize">
                        {test.test_type.replace('_', ' ')}
                      </Badge>
                      {isNet && (
                        requiresPro ? (
                          <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-900 text-[11px]">
                            <Lock className="h-3 w-3 mr-1" /> Pro Mock
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 text-[11px]">
                            <Sparkles className="h-3 w-3 mr-1" /> Free Starter
                          </Badge>
                        )
                      )}
                    </div>
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {test.duration_minutes} Mins
                    </span>
                  </div>
                  <CardTitle className="text-lg mt-2">{test.title}</CardTitle>
                  <CardDescription>{test.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div>
                      <span className="block text-slate-400">Total Marks</span>
                      <span className="font-bold text-slate-900 text-sm">{test.total_marks} Marks</span>
                    </div>
                    <div>
                      <span className="block text-slate-400">Marking Rule</span>
                      <span className="font-semibold text-emerald-700">
                        {isNet ? '+2 / 0 (No Negative)' : '+1 / 0 (No Negative)'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-slate-400">Questions</span>
                      <span className="font-semibold text-slate-900">{test.question_count ?? 15} Qs</span>
                    </div>
                  </div>

                  {requiresPro ? (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Link href="/pricing" className="flex-1">
                        <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white shadow-sm">
                          <Lock className="h-4 w-4 mr-1.5" />
                          Unlock Full 50-Q Mock
                        </Button>
                      </Link>
                      <Link href={`/tests/${test.id}`}>
                        <Button variant="outline" className="w-full sm:w-auto">
                          Preview Sample
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Link href={`/tests/${test.id}`} className="block">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                        Start Test
                        <ArrowRight className="h-4 w-4 ml-1.5" />
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
