import React from 'react';
import { Layers, Plus } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { INITIAL_TOPICS } from '@/lib/services/mockData';

export default async function AdminTopicsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Topics Management
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Granular syllabus units linked to chapters and practice questions.
            </p>
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
            <Plus className="h-4 w-4 mr-1" />
            Add Topic
          </Button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Topic Name</th>
                <th className="p-3.5">Slug</th>
                <th className="p-3.5">Description</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INITIAL_TOPICS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60">
                  <td className="p-3.5 font-bold text-slate-900">{t.name}</td>
                  <td className="p-3.5 font-mono text-slate-500">{t.slug}</td>
                  <td className="p-3.5 text-slate-600">{t.description}</td>
                  <td className="p-3.5">
                    <Badge variant="published">{t.status}</Badge>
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

