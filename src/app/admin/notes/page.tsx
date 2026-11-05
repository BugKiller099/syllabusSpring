import React from 'react';
import { FileText, Plus, Sparkles } from 'lucide-react';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { INITIAL_NOTES } from '@/lib/services/mockData';

export default async function AdminNotesPage() {
  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Revision Notes & Guides
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Structured markdown notes, high-yield summaries, formulas, and comparison tables.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
              <Plus className="h-4 w-4 mr-1" />
              Write Note
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Note Title</th>
                <th className="p-3.5">Version</th>
                <th className="p-3.5">Method</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INITIAL_NOTES.map((n) => (
                <tr key={n.id} className="hover:bg-slate-50/60">
                  <td className="p-3.5 font-bold text-slate-900">{n.title}</td>
                  <td className="p-3.5 font-mono text-slate-500">v{n.version}</td>
                  <td className="p-3.5 text-slate-600 capitalize">{n.generation_method}</td>
                  <td className="p-3.5">
                    <Badge variant="published">{n.status}</Badge>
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

