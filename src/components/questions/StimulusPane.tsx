'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { FileText, BarChart3 } from 'lucide-react';
import type { StimulusPayload } from '@/types/database';
import { Badge } from '@/components/ui/badge';

interface StimulusPaneProps {
  stimulus: StimulusPayload;
  showHindi?: boolean;
}

export function StimulusPane({ stimulus, showHindi = false }: StimulusPaneProps) {
  const isRc = stimulus.kind === 'rc_passage';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 lg:sticky lg:top-20">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
          {isRc ? <FileText className="h-4 w-4 text-blue-600" /> : <BarChart3 className="h-4 w-4 text-emerald-600" />}
          <span>{stimulus.title || (isRc ? 'Reading Passage' : 'Data Interpretation')}</span>
        </div>
        <Badge variant="outline" className="text-[10px] uppercase">
          {isRc ? 'Pinned RC' : 'Pinned DI'}
        </Badge>
      </div>

      {isRc && stimulus.passage_text && (
        <div className="space-y-3 text-sm text-slate-800 leading-relaxed">
          <p>{stimulus.passage_text}</p>
          {showHindi && stimulus.passage_text_hi && (
            <p className="rounded-lg bg-amber-50/70 border border-amber-200 p-3 text-slate-700 text-xs sm:text-sm">
              {stimulus.passage_text_hi}
            </p>
          )}
        </div>
      )}

      {!isRc && stimulus.rows && stimulus.rows.length > 0 && (
        <div className="space-y-4">
          {stimulus.series && stimulus.xKey && (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stimulus.rows} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey={stimulus.xKey} tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  {stimulus.series.map((s) => (
                    <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color || '#3b82f6'} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {stimulus.columns && (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 font-semibold">
                  <tr>
                    {stimulus.columns.map((col) => (
                      <th key={col} className="px-3 py-2 border-b border-slate-200">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stimulus.rows.map((row, idx) => (
                    <tr key={idx} className="odd:bg-white even:bg-slate-50/60">
                      {stimulus.columns!.map((col) => (
                        <td key={col} className="px-3 py-2 border-b border-slate-100 font-mono text-slate-800">
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {stimulus.unit_note && (
            <p className="text-[11px] text-slate-500">{stimulus.unit_note}</p>
          )}
        </div>
      )}
    </div>
  );
}
