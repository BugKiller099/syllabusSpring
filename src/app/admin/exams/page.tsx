import React from 'react';
import { Layers, Plus, CheckCircle2 } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default async function AdminExamsPage() {
  const exams = await ContentService.getExams();

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Exam Configuration
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Configure competitive and teacher eligibility examinations. Add new exams without application code changes.
            </p>
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
            <Plus className="h-4 w-4 mr-1" />
            Add Exam
          </Button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Exam Name</th>
                <th className="p-3.5">Slug</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exams.map((exam) => (
                <tr key={exam.id} className="hover:bg-slate-50/60">
                  <td className="p-3.5 font-bold text-slate-900">{exam.name}</td>
                  <td className="p-3.5 font-mono text-slate-500">{exam.slug}</td>
                  <td className="p-3.5">
                    <Badge variant="published">{exam.status}</Badge>
                  </td>
                  <td className="p-3.5 text-slate-400">2026-01-01</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

