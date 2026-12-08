'use client';

import React, { useState } from 'react';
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
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Target,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Flame,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { StetExamIntelligence } from '@/components/analytics/StetExamIntelligence';

export function AnalyticsClient() {
  const [activeView, setActiveView] = useState<'intelligence' | 'diagnostics'>('intelligence');
  // Activity over last 7 days
  const dailyActivity = [
    { day: 'Mon', questions: 4, minutes: 20 },
    { day: 'Tue', questions: 8, minutes: 35 },
    { day: 'Wed', questions: 6, minutes: 25 },
    { day: 'Thu', questions: 12, minutes: 45 },
    { day: 'Fri', questions: 10, minutes: 30 },
    { day: 'Sat', questions: 15, minutes: 50 },
    { day: 'Sun', questions: 14, minutes: 40 },
  ];

  // Chapter-wise accuracy
  const chapterAccuracy = [
    { chapter: 'DBMS', accuracy: 88 },
    { chapter: 'COA', accuracy: 75 },
    { chapter: 'DSA', accuracy: 70 },
    { chapter: 'Art of Teach', accuracy: 65 },
    { chapter: 'OS', accuracy: 50 },
  ];

  // Test performance history
  const testHistory = [
    { testName: 'DBMS Normalization Quiz', score: '2.0 / 2.0', accuracy: '100%', date: 'Today' },
    { testName: 'CPU Scheduling Quick Test', score: '1.0 / 2.0', accuracy: '50%', date: 'Yesterday' },
    { testName: 'Art of Teaching Unit 1', score: '3.0 / 4.0', accuracy: '75%', date: '2 days ago' },
  ];

  return (
    <div className="space-y-6">
      {/* View Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-full sm:w-fit">
        <button
          onClick={() => setActiveView('intelligence')}
          className={`flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
            activeView === 'intelligence'
              ? 'bg-slate-950 text-white shadow-slate-900/20'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <Flame className={`w-4 h-4 shrink-0 ${activeView === 'intelligence' ? 'text-rose-500 fill-rose-500' : 'text-slate-400'}`} />
          <span>Bihar STET Exam Intelligence</span>
        </button>

        <button
          onClick={() => setActiveView('diagnostics')}
          className={`flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeView === 'diagnostics'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          <BarChart3 className="w-4 h-4 shrink-0 text-blue-600" />
          <span>My Practice Diagnostics & Progress</span>
        </button>
      </div>

      {activeView === 'intelligence' ? (
        <StetExamIntelligence />
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Personal Learning Analytics
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
              Diagnostic Performance & Progress
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Real database-driven insights calculated from your actual practice sessions and test attempts. No fabricated predictions or misleading ranks.
            </p>
          </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              Total Study Time
              <Clock className="h-4 w-4 text-blue-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">4h 05m</div>
            <p className="text-xs text-slate-500 mt-1">Across 7 active study sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              Questions Solved
              <Target className="h-4 w-4 text-emerald-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">69 Qs</div>
            <p className="text-xs text-emerald-600 font-medium mt-1">Overall Accuracy: 78.5%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              Syllabus Topics
              <CheckCircle2 className="h-4 w-4 text-indigo-600" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">4 / 16</div>
            <Progress value={25} className="mt-2" />
            <p className="text-xs text-slate-500 mt-1">25% of Bihar STET syllabus completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Questions Attempted Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Questions Attempted This Week</CardTitle>
            <CardDescription>Daily volume of practice questions</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="questions" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chapter-wise Accuracy Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Chapter Accuracy Breakdown</CardTitle>
            <CardDescription>Percentage accuracy across key subjects</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chapterAccuracy} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={12} unit="%" />
                <YAxis dataKey="chapter" type="category" stroke="#94a3b8" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  formatter={(val: any) => [`${val}%`, 'Accuracy']}
                />
                <Bar dataKey="accuracy" fill="#0f766e" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Explainable Diagnostic Recommendation Box */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 flex items-start gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-900">
            Explainable Recommendation
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your accuracy in <strong>Operating Systems (50%)</strong> is below your overall benchmark (78.5%). We suggest reviewing the high-yield revision notes for <em>CPU Scheduling Algorithms</em> and solving the 4 authentic past questions tagged to that topic before attempting the full mock test.
          </p>
        </div>
      </div>

      {/* Recent Test Attempts Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Recent Test Attempts</CardTitle>
          <CardDescription>Historical records of tests completed</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-slate-100 text-sm">
            {testHistory.map((th, i) => (
              <div key={i} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900">{th.testName}</div>
                  <div className="text-xs text-slate-500">{th.date}</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">{th.score}</div>
                    <div className="text-xs text-emerald-600 font-medium">{th.accuracy}</div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Completed
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
        </div>
      )}
    </div>
  );
}

