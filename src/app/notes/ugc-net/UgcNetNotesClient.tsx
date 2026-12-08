'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Languages, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import type { RevisionNote, Subject, Topic } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MarkdownView } from '@/components/ui/markdown-view';
import {
  InteractiveBaseConverter,
  InteractiveSquareOfOpposition,
} from '@/components/notes/InteractiveVisuals';
import { cn } from '@/lib/utils';

interface UgcNetNotesClientProps {
  notes: RevisionNote[];
  subjects: Subject[];
  topics: Topic[];
}

export function UgcNetNotesClient({ notes, subjects, topics }: UgcNetNotesClientProps) {
  const [medium, setMedium] = useState<'both' | 'en' | 'hi'>('both');
  const [activeNoteId, setActiveNoteId] = useState<string>(notes[0]?.id || '');

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];
  const topicById = new Map(topics.map((t) => [t.id, t]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5 mr-1" />
            Verified Bilingual Layer-1 Concept Cards (No Raw Coaching Errors)
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            UGC NET Paper 1 Foundation Notes
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            English academic terminology paired with verified Hindi conceptual scaffolding and interactive study diagrams.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
          {([
            { id: 'both', label: 'Bilingual (EN + HI)' },
            { id: 'en', label: 'English' },
            { id: 'hi', label: 'हिन्दी' },
          ] as const).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMedium(m.id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5',
                medium === m.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <Languages className="h-3.5 w-3.5" />
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-2.5">
          {notes.map((n) => {
            const top = topicById.get(n.topic_id);
            const selected = activeNote?.id === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setActiveNoteId(n.id)}
                className={cn(
                  'w-full text-left rounded-xl border p-3.5 transition-all',
                  selected ? 'border-blue-600 bg-blue-50/70 shadow-xs' : 'border-slate-200 bg-white hover:bg-slate-50'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="text-[10px]">
                    {n.note_layer === 'layer1_foundation' ? 'Layer 1 Concept' : 'Rapid Fire'}
                  </Badge>
                  {n.diagram_component && (
                    <span className="text-[10px] font-semibold text-indigo-700 flex items-center gap-0.5">
                      <Sparkles className="h-3 w-3" /> Interactive
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1.5">{n.title}</div>
                {top && <div className="text-xs text-slate-500 mt-0.5">{top.name}</div>}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-2 space-y-5">
          {activeNote && (
            <Card>
              <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-lg">{activeNote.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {(medium === 'both' || medium === 'en') && (
                  <div>
                    <Badge variant="outline" className="mb-2 text-[11px]">English Technical Core</Badge>
                    <MarkdownView content={activeNote.content} />
                  </div>
                )}

                {(medium === 'both' || medium === 'hi') && activeNote.content_hi && (
                  <div className="rounded-xl bg-amber-50/50 border border-amber-200/80 p-4">
                    <Badge variant="outline" className="mb-2 text-[11px] bg-white text-amber-900 border-amber-200">
                      हिन्दी वैचारिक व्याख्या (Verified Terminology)
                    </Badge>
                    <MarkdownView content={activeNote.content_hi} />
                  </div>
                )}

                {activeNote.diagram_component === 'square_of_opposition' && <InteractiveSquareOfOpposition />}
                {activeNote.diagram_component === 'base_converter' && <InteractiveBaseConverter />}

                <div className="flex justify-end pt-2 border-t border-slate-100">
                  <Link href="/practice?exam=ugc-net">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      Practice Verified PYQs on This Unit
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Reference list of all 10 NTA Units */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Official 10-Unit Coverage Status ({subjects.length} Units)</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
          {subjects.map((s) => (
            <div key={s.id} className="rounded-lg border border-slate-200 p-2.5 bg-slate-50/50">
              <div className="font-bold text-slate-900">{s.name}</div>
              <div className="text-slate-500 mt-1 line-clamp-2">{s.description}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
