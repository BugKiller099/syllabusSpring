'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Languages, ShieldCheck, ArrowRight, Sparkles, Lock } from 'lucide-react';
import type { RevisionNote, Subject, Topic } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MarkdownView } from '@/components/ui/markdown-view';
import {
  InteractiveBaseConverter,
  InteractiveCommunicationModels,
  InteractiveDiDrill,
  InteractiveSquareOfOpposition,
} from '@/components/notes/InteractiveVisuals';
import { cn } from '@/lib/utils';

interface UgcNetNotesClientProps {
  notes: RevisionNote[];
  subjects: Subject[];
  topics: Topic[];
  isPro?: boolean;
  initialNoteId?: string;
}

export function UgcNetNotesClient({
  notes,
  subjects,
  topics,
  isPro = false,
  initialNoteId,
}: UgcNetNotesClientProps) {
  const matchedInitial = initialNoteId && notes.some((n) => n.id === initialNoteId)
    ? initialNoteId
    : notes[0]?.id || '';
  const [medium, setMedium] = useState<'both' | 'en' | 'hi'>('both');
  const [activeNoteId, setActiveNoteId] = useState<string>(matchedInitial);

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];
  const isLockedNote = Boolean(activeNote && activeNote.is_free_preview === false && !isPro);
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
                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline" className="text-[10px]">
                      {n.note_layer === 'layer1_foundation' ? 'Layer 1 Concept' : 'Rapid Fire'}
                    </Badge>
                    {n.is_free_preview === false && !isPro && (
                      <Badge variant="outline" className="text-[10px] border-amber-300 bg-amber-50 text-amber-900">
                        <Lock className="h-2.5 w-2.5 mr-0.5" /> Pro
                      </Badge>
                    )}
                  </div>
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
                {isLockedNote ? (
                  <div className="space-y-4">
                    <div className="opacity-75 pointer-events-none select-none">
                      <Badge variant="outline" className="mb-2 text-[11px]">Preview Snippet</Badge>
                      <MarkdownView content={activeNote.content.split('\n').slice(0, 4).join('\n')} />
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-5 space-y-3">
                      <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                        <Lock className="h-4 w-4 text-amber-700" />
                        <span>Paper 1 Pro Card (₹499 Cycle Pass)</span>
                      </div>
                      <p className="text-xs text-amber-900 leading-relaxed">
                        Free Starter includes 8 core Layer-1 bilingual cards and both interactive Logic & ICT diagrams. Upgrade to Paper 1 Pro to unlock all rapid-fire sheets, Communication & Higher Ed deep cards, and unlimited PYQs.
                      </p>
                      <Link href="/pricing" className="inline-block">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
                          Unlock All Bilingual Cards
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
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
                    {activeNote.diagram_component === 'communication_models' && <InteractiveCommunicationModels />}
                    {activeNote.diagram_component === 'di_approximation' && <InteractiveDiDrill />}

                    <div className="flex justify-end pt-2 border-t border-slate-100">
                      <Link href="/practice?exam=ugc-net">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          Practice Verified PYQs on This Unit
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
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
