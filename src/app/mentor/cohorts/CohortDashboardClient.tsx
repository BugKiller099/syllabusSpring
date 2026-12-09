'use client';

import React, { useState } from 'react';
import { Users, AlertTriangle, CheckCircle2, Plus, Send } from 'lucide-react';
import type { RevisionNote, Subject } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CohortStudentRow {
  id: string;
  name: string;
  background: 'language' | 'polity' | 'tech' | 'commerce';
  pace: 'foundation' | 'steady' | 'sprint';
  unitScores: Record<string, number>;
  alert: string | null;
  assignedNoteId?: string;
}

const INITIAL_BATCH_STUDENTS: CohortStudentRow[] = [
  {
    id: 'stu-ananya',
    name: 'Ananya Verma (Hindi Lit)',
    background: 'language',
    pace: 'foundation',
    unitScores: { 'ugc-sub-1': 84, 'ugc-sub-2': 65, 'ugc-sub-3': 92, 'ugc-sub-5': 38, 'ugc-sub-7': 41, 'ugc-sub-8': 48 },
    alert: 'Slow + Wrong in DI & Math (avg 118s/Q) — assign Ratio & Fraction Layer-1 card',
  },
  {
    id: 'stu-rohan',
    name: 'Rohan Kulkarni (CS / B.Tech)',
    background: 'tech',
    pace: 'sprint',
    unitScores: { 'ugc-sub-1': 49, 'ugc-sub-2': 58, 'ugc-sub-3': 78, 'ugc-sub-5': 94, 'ugc-sub-7': 90, 'ugc-sub-8': 96 },
    alert: 'Impulsive trap errors in Teaching Levels & Nyaya Pramanas (22s/Q)',
  },
  {
    id: 'stu-farhan',
    name: 'Farhan Siddiqui (Polity)',
    background: 'polity',
    pace: 'steady',
    unitScores: { 'ugc-sub-1': 74, 'ugc-sub-2': 76, 'ugc-sub-3': 80, 'ugc-sub-5': 62, 'ugc-sub-7': 68, 'ugc-sub-8': 55 },
    alert: null,
  },
];

export function CohortDashboardClient({
  subjects,
  rescueNotes,
}: {
  subjects: Subject[];
  rescueNotes: RevisionNote[];
}) {
  const [students, setStudents] = useState<CohortStudentRow[]>(INITIAL_BATCH_STUDENTS);
  const [batchName, setBatchName] = useState('June Cycle JRF Morning Batch');
  const [inviteCode, setInviteCode] = useState('NET-JRF2026');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [selectedNoteByStudent, setSelectedNoteByStudent] = useState<Record<string, string>>({
    'stu-ananya': rescueNotes[3]?.id || rescueNotes[0]?.id || '',
    'stu-rohan': rescueNotes[0]?.id || '',
    'stu-farhan': rescueNotes[5]?.id || rescueNotes[0]?.id || '',
  });

  const handleCreateBatch = async () => {
    const res = await fetch('/api/cohorts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: batchName, maxSeats: 60 }),
    });
    const data = await res.json();
    if (data.success) {
      setInviteCode(data.cohort.inviteCode);
      setStatusBanner(`Batch created! Share invite code ${data.cohort.inviteCode} with students.`);
    }
  };

  const handleAssignRescue = async (studentId: string) => {
    const noteId = selectedNoteByStudent[studentId];
    await fetch('/api/cohorts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'assign_rescue_note', studentId, noteId }),
    });
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, assignedNoteId: noteId, alert: null } : s))
    );
    setStatusBanner('Rescue concept card pinned to student dashboard!');
  };

  const displayUnits = subjects.filter((s) =>
    ['ugc-sub-1', 'ugc-sub-2', 'ugc-sub-3', 'ugc-sub-5', 'ugc-sub-7', 'ugc-sub-8'].includes(s.id)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Badge variant="outline" className="bg-amber-50 text-amber-900 border-amber-300">
            Multi-Student Cohort & Institute Console
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Track Multiple Students & Intervene Early
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Monitor background-specific bottlenecks across learners and assign verified EN+HI Layer-1 Rescue Cards in 1 click.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-2 shadow-xs">
          <input
            type="text"
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
            className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg w-48"
            aria-label="Cohort Batch Name"
          />
          <Button size="sm" onClick={handleCreateBatch} className="bg-slate-900 text-white text-xs">
            <Plus className="h-3.5 w-3.5 mr-1" /> New Invite Code
          </Button>
          <Badge variant="outline" className="font-mono text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
            {inviteCode}
          </Badge>
        </div>
      </div>

      {statusBanner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Multi-Student x Units Mastery Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-600" />
            Cohort Unit Mastery Heatmap & Intervention Queue
          </CardTitle>
          <CardDescription>Red cells (&lt;50%) indicate overwhelm / concept gaps needing Layer-1 scaffolding</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2.5 pr-4">Learner (Stream / Pace)</th>
                {displayUnits.map((u) => (
                  <th key={u.id} className="py-2.5 px-2 text-center">
                    {u.name.replace(/^Unit [IVX]+:\s*/, '').slice(0, 10)}
                  </th>
                ))}
                <th className="py-2.5 pl-4">1-Click Rescue Assignment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((st) => (
                <tr key={st.id} className="align-middle">
                  <td className="py-3 pr-4">
                    <div className="font-bold text-slate-900">{st.name}</div>
                    <div className="text-[11px] text-slate-500 capitalize">
                      {st.background} · {st.pace}
                    </div>
                    {st.alert && (
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        <span>{st.alert}</span>
                      </div>
                    )}
                  </td>
                  {displayUnits.map((u) => {
                    const score = st.unitScores[u.id] ?? 0;
                    return (
                      <td key={u.id} className="py-3 px-2 text-center">
                        <span
                          className={cn(
                            'inline-block w-11 py-1 rounded font-bold font-mono',
                            score >= 75
                              ? 'bg-emerald-100 text-emerald-800'
                              : score >= 55
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                          )}
                        >
                          {score}%
                        </span>
                      </td>
                    );
                  })}
                  <td className="py-3 pl-4">
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Select rescue note for ${st.name}`}
                        value={selectedNoteByStudent[st.id] || ''}
                        onChange={(e) =>
                          setSelectedNoteByStudent((prev) => ({ ...prev, [st.id]: e.target.value }))
                        }
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs max-w-44"
                      >
                        {rescueNotes.map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.title}
                          </option>
                        ))}
                      </select>
                      <Button
                        size="sm"
                        variant={st.assignedNoteId ? 'outline' : 'default'}
                        onClick={() => handleAssignRescue(st.id)}
                        className="text-xs h-7 px-2.5"
                      >
                        <Send className="h-3 w-3 mr-1" />
                        {st.assignedNoteId ? 'Assigned' : 'Push Card'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
