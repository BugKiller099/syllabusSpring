import React from 'react';
import { Users, Shield, Plus } from 'lucide-react';
import { AdminSidebar } from '@/components/navigation/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function AdminUsersPage() {
  const users = [
    { id: 'u-1', name: 'Ashif (Lead Architect)', email: 'admin@syllabusspring.org', role: 'admin' },
    { id: 'u-2', name: 'Bhawna (Pedagogy Reviewer)', email: 'reviewer@syllabusspring.org', role: 'reviewer' },
    { id: 'u-3', name: 'Rohan (Curriculum Editor)', email: 'editor@syllabusspring.org', role: 'editor' },
    { id: 'u-4', name: 'Priya (STET Aspirant)', email: 'student@example.com', role: 'student' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              User Roles & Permissions
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Role-based access control enforced through Supabase Row Level Security (RLS).
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Assigned Role</th>
                <th className="p-3.5">Permissions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/60">
                  <td className="p-3.5 font-bold text-slate-900">{u.name}</td>
                  <td className="p-3.5 font-mono text-slate-500">{u.email}</td>
                  <td className="p-3.5">
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        u.role === 'admin'
                          ? 'bg-purple-100 text-purple-800'
                          : u.role === 'reviewer'
                          ? 'bg-amber-100 text-amber-800'
                          : u.role === 'editor'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-500">
                    {u.role === 'admin' && 'Full system control, schema, user roles'}
                    {u.role === 'reviewer' && 'Approve / reject AI drafts, verify sources'}
                    {u.role === 'editor' && 'Create drafts, upload CSV, edit notes'}
                    {u.role === 'student' && 'Read published notes, take tests, track progress'}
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

