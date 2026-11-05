import React from 'react';
import { Layers, Plus } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default async function AdminPapersPage() {
  const exam = await ContentService.getExamBySlug('bihar-stet-2026');
  const papers = exam ? await ContentService.getPapersByExamId(exam.id) : [];

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Exam Papers & Pattern Configuration
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Configure papers, marking rules, total marks, and duration for each exam.
            </p>
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
            <Plus className="h-4 w-4 mr-1" />
            Add Paper
          </Button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Paper Name</th>
                <th className="p-3.5">Paper Code</th>
                <th className="p-3.5">Marks & Duration</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {papers.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60">
                  <td className="p-3.5 font-bold text-slate-900">{p.name}</td>
                  <td className="p-3.5 font-mono text-slate-500">{p.paper_code}</td>
                  <td className="p-3.5 text-slate-600">
                    {p.total_marks} Marks • {p.duration_minutes} Mins • {p.question_count} Qs
                  </td>
                  <td className="p-3.5">
                    <Badge variant="published">{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

