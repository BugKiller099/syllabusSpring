import React from 'react';
import Link from 'next/link';
import {
  CheckSquare,
  HelpCircle,
  FileText,
  Upload,
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { ContentService } from '@/lib/services/contentService';

export default async function AdminDashboardPage() {
  const exams = await ContentService.getExams();
  const allQuestions = await ContentService.getQuestions();
  const authenticPyqs = allQuestions.filter((q) => q.question_origin === 'authentic_pyq');

  const stats = {
    totalExams: exams.length,
    totalQuestions: allQuestions.length,
    authenticPyqs: authenticPyqs.length,
    pendingReviews: 2,
    publishedNotes: 2,
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="outline" className="bg-slate-900 text-slate-100 text-xs">
              SyllabusSpring Content Management
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              Admin & Editorial Console
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Manage multi-exam configurations, syllabus hierarchy, authentic PYQ sources, and human review queues.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/admin/review-queue">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white text-xs">
                <CheckSquare className="h-4 w-4 mr-1.5" />
                Review Queue ({stats.pendingReviews})
              </Button>
            </Link>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                Configured Exams
                <Layers className="h-4 w-4 text-blue-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.totalExams}</div>
              <p className="text-xs text-slate-500 mt-1">Bihar STET 2026 (Active)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                Total Questions
                <HelpCircle className="h-4 w-4 text-indigo-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.totalQuestions}</div>
              <p className="text-xs text-indigo-600 font-medium mt-1">
                {stats.authenticPyqs} Authentic PYQs verified
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                Pending Review
                <AlertTriangle className="h-4 w-4 text-amber-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">{stats.pendingReviews}</div>
              <p className="text-xs text-amber-700 font-medium mt-1">
                AI drafts awaiting human approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                Published Notes
                <FileText className="h-4 w-4 text-emerald-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.publishedNotes}</div>
              <p className="text-xs text-emerald-600 font-medium mt-1">100% human approved</p>
            </CardContent>
          </Card>
        </div>

        {/* AI & Human Governance Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-900">
                AI Draft Generation Governance
              </div>
              <div className="text-sm font-semibold text-slate-900">
                Strict Human-in-the-Loop Content Pipeline Active
              </div>
              <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Editors can generate structured revision notes or question explanations using Gemini AI. Every item is stored with model provenance and remains unlisted until a verified reviewer explicitly approves it.
              </div>
            </div>
          </div>

          <Link href="/admin/review-queue">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs whitespace-nowrap">
              Open Review Queue
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Quick Management Shortcuts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/admin/questions" className="block">
            <Card className="hover:border-blue-400 hover:shadow-xs transition-all h-full">
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-blue-600" />
                  Manage Question Bank
                </CardTitle>
                <CardDescription className="text-xs">
                  Create, edit, tag topics, and attach official source details (year, shift, exam name).
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/imports" className="block">
            <Card className="hover:border-blue-400 hover:shadow-xs transition-all h-full">
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Upload className="h-4 w-4 text-emerald-600" />
                  CSV / Excel Import
                </CardTitle>
                <CardDescription className="text-xs">
                  Bulk import authorized question banks, check duplicates, and map options cleanly.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/exams" className="block">
            <Card className="hover:border-blue-400 hover:shadow-xs transition-all h-full">
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Layers className="h-4 w-4 text-indigo-600" />
                  Exams & Paper Schemes
                </CardTitle>
                <CardDescription className="text-xs">
                  Add new examinations (e.g. BPSC TRE, CTET) without application code changes.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
}

