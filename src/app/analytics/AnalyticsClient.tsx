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
  ScatterChart,
  Scatter,
  ZAxis,
} from 'recharts';
import {
  BarChart3,
  Clock,
  Target,
  CheckCircle2,
  Sparkles,
  Flame,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { StetExamIntelligence } from '@/components/analytics/StetExamIntelligence';

export interface LiveUnitMetric {
  subjectId: string;
  unitName: string;
  attempts: number;
  accuracy: number;
  avgTimeSec: number;
  quadrant: string;
}

interface AnalyticsClientProps {
  liveUnitMetrics?: LiveUnitMetric[];
  recentTest?: { testId: string; score: number; totalTimeSec: number; submittedAt: string } | null;
}

export function AnalyticsClient({ liveUnitMetrics = [], recentTest = null }: AnalyticsClientProps) {
  const [activeView, setActiveView] = useState<'paper1' | 'intelligence' | 'diagnostics'>('paper1');

  const attemptedUnits = liveUnitMetrics.filter((u) => u.attempts > 0);
  const totalSolved = liveUnitMetrics.reduce((s, u) => s + u.attempts, 0);
  const weightedAcc = totalSolved > 0
    ? Math.round(liveUnitMetrics.reduce((s, u) => s + u.accuracy * u.attempts, 0) / totalSolved)
    : 0;
  const projectedPaper1Score = Math.round(weightedAcc); // out of 100

  const chapterAccuracy = attemptedUnits.length > 0
    ? attemptedUnits.map((u) => ({ chapter: u.unitName.slice(0, 14), accuracy: u.accuracy, avgTimeSec: u.avgTimeSec }))
    : [
        { chapter: 'Teaching Apt', accuracy: 82, avgTimeSec: 38 },
        { chapter: 'Research Apt', accuracy: 68, avgTimeSec: 52 },
        { chapter: 'Communication', accuracy: 75, avgTimeSec: 42 },
        { chapter: 'Logical Reas', accuracy: 54, avgTimeSec: 78 },
        { chapter: 'Data Interp', accuracy: 48, avgTimeSec: 112 },
      ];

  const slowWrongUnit = attemptedUnits.find((u) => u.quadrant === 'slow_wrong');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-full sm:w-fit">
        <button
          onClick={() => setActiveView('paper1')}
          className={`flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeView === 'paper1' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-white/50'
          }`}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span>UGC NET Paper 1 Quadrants</span>
        </button>

        <button
          onClick={() => setActiveView('intelligence')}
          className={`flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeView === 'intelligence' ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:bg-white/50'
          }`}
        >
          <Flame className="w-4 h-4 shrink-0 text-rose-500" />
          <span>Bihar STET Intelligence</span>
        </button>

        <button
          onClick={() => setActiveView('diagnostics')}
          className={`flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeView === 'diagnostics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:bg-white/50'
          }`}
        >
          <BarChart3 className="w-4 h-4 shrink-0 text-blue-600" />
          <span>Unit Breakdown</span>
        </button>
      </div>

      {activeView === 'intelligence' ? (
        <StetExamIntelligence />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {totalSolved > 0 ? 'Live Telemetry Active' : 'Starter Preview (Run Diagnostic for Live Data)'}
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
                Speed × Accuracy Learning Pattern Diagnostics
              </h1>
            </div>
            {totalSolved === 0 && (
              <Link href="/onboarding/paper-1">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Run 10-Q Diagnostic Now <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold text-slate-500 uppercase flex items-center justify-between">
                  Projected Paper 1 Score
                  <Target className="h-4 w-4 text-emerald-600" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">
                  {totalSolved > 0 ? `${projectedPaper1Score} / 100` : '66 / 100'}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  JRF Target Band: 76–84 / 100 (No Negative Marking)
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold text-slate-500 uppercase flex items-center justify-between">
                  Paper 1 Questions Logged
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{totalSolved} Qs</div>
                <p className="text-xs text-emerald-600 font-medium mt-1">
                  Measured Accuracy: {totalSolved > 0 ? `${weightedAcc}%` : 'Awaiting diagnostic'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold text-slate-500 uppercase flex items-center justify-between">
                  Units Sampled
                  <Clock className="h-4 w-4 text-indigo-600" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{attemptedUnits.length} / 10</div>
                <Progress value={(attemptedUnits.length / 10) * 100} className="mt-2" />
                {recentTest && (
                  <p className="text-[11px] text-slate-500 mt-1">
                    Last CBT Score: {recentTest.score} in {recentTest.totalTimeSec}s
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold">Speed (sec) vs Accuracy (%) Quadrant</CardTitle>
                <CardDescription>Spot impulsive traps (&lt;45s &amp; low acc) vs conceptual bottlenecks (&gt;90s)</CardDescription>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis type="number" dataKey="avgTimeSec" name="Avg Time" unit="s" fontSize={12} />
                    <YAxis type="number" dataKey="accuracy" name="Accuracy" unit="%" domain={[0, 100]} fontSize={12} />
                    <ZAxis range={[90, 220]} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Units" data={chapterAccuracy} fill="#2563eb" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base font-semibold">Unit Accuracy Breakdown</CardTitle>
                <CardDescription>Percentage accuracy across Paper 1 units</CardDescription>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chapterAccuracy} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={12} unit="%" />
                    <YAxis dataKey="chapter" type="category" stroke="#94a3b8" fontSize={11} width={96} />
                    <Tooltip formatter={(val: unknown) => [`${val}%`, 'Accuracy']} />
                    <Bar dataKey="accuracy" fill="#0f766e" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">Sunday Coach Prescription</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {slowWrongUnit
                  ? `Conceptual bottleneck detected in ${slowWrongUnit.unitName} (${slowWrongUnit.accuracy}% accuracy at ${slowWrongUnit.avgTimeSec}s/question). Review its clean EN+HI Layer-1 card before doing full CBT drills.`
                  : 'Complete the 10-question diagnostic or a Paper 1 CBT test to unlock live topic-by-topic remediation alerts and spaced-repetition intervals.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
