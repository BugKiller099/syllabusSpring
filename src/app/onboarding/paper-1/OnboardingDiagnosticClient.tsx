'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Clock,
  CheckCircle2,
  Cpu,
  Landmark,
  Briefcase,
  Sparkles,
  Languages,
} from 'lucide-react';
import type { BackgroundTrack, PaceTier, Question, Subject } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface OnboardingDiagnosticClientProps {
  questions: Question[];
  subjects: Subject[];
}

export function OnboardingDiagnosticClient({ questions, subjects }: OnboardingDiagnosticClientProps) {
  const [step, setStep] = useState<'profile' | 'quiz' | 'result'>('profile');
  const [backgroundTrack, setBackgroundTrack] = useState<BackgroundTrack>('language');
  const [paceTier, setPaceTier] = useState<PaceTier>('foundation');
  const [studyMedium, setStudyMedium] = useState<'en' | 'hi' | 'both'>('both');

  const [qIndex, setQIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [qSeconds, setQSeconds] = useState(0);
  const [responses, setResponses] = useState<Array<{ questionId: string; selectedKey: string; timeSpentSec: number }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultOrder, setResultOrder] = useState<string[]>([]);

  useEffect(() => {
    if (step !== 'quiz') return;
    const t = setInterval(() => setQSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [step, qIndex]);

  const backgrounds: Array<{ id: BackgroundTrack; label: string; desc: string; icon: React.ReactNode }> = [
    { id: 'language', label: 'Language / Arts / Humanities', desc: 'Strong RC & Literature; ease gently into DI & Math.', icon: <Languages className="h-5 w-5 text-rose-600" /> },
    { id: 'polity', label: 'Polity / History / Social Sciences', desc: 'Strong Higher Ed & Environment; bridge Logic & ICT.', icon: <Landmark className="h-5 w-5 text-blue-600" /> },
    { id: 'tech', label: 'Technology / CS / Engineering', desc: 'Fast ICT & Quant; focus early on Teaching & Indian Logic.', icon: <Cpu className="h-5 w-5 text-emerald-600" /> },
    { id: 'commerce', label: 'Commerce / Economics / Mgmt', desc: 'Strong DI & Maths; structure Research & Pedagogy.', icon: <Briefcase className="h-5 w-5 text-amber-600" /> },
  ];

  const paces: Array<{ id: PaceTier; label: string; mins: number; cap: string }> = [
    { id: 'foundation', label: 'Deep Foundation (Zero Overwhelm)', mins: 45, cap: '12 PYQs/day + Layer-1 shields' },
    { id: 'steady', label: 'Steady Exam Track', mins: 90, cap: '25 PYQs/day + DI/RC drip' },
    { id: 'sprint', label: 'JRF Rank Sprint', mins: 180, cap: '50 PYQs/day + Trap/Assertion drills' },
  ];

  const currentQ = questions[qIndex];

  const handleNextDiagnostic = async () => {
    if (!currentQ || !selectedKey) return;
    const updated = [
      ...responses,
      { questionId: currentQ.id, selectedKey, timeSpentSec: Math.max(4, qSeconds) },
    ];
    setResponses(updated);
    setSelectedKey(null);
    setQSeconds(0);

    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/paper1/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          backgroundTrack,
          paceTier,
          dailyMinutes: paces.find((p) => p.id === paceTier)?.mins || 60,
          studyMedium,
          responses: updated,
        }),
      });
      const data = await res.json();
      setResultOrder(data?.profile?.curated_unit_order || []);
      setStep('result');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === 'profile') {
    return (
      <div className="space-y-6">
        <div>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
            12-Minute Anti-Overwhelm Onboarding
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
            Personalize Your UGC NET Paper 1 Sequence
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tell us your academic background and daily bandwidth so we never overwhelm you with all 10 units on Day 1.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">1. Select Your Academic Background</CardTitle>
            <CardDescription>Determines your Confidence Anchor Unit and gentle skill drips</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setBackgroundTrack(bg.id)}
                className={cn(
                  'text-left rounded-xl border p-4 transition-all flex items-start gap-3',
                  backgroundTrack === bg.id
                    ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:bg-slate-50'
                )}
              >
                <div className="mt-0.5">{bg.icon}</div>
                <div>
                  <div className="font-semibold text-sm text-slate-900">{bg.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{bg.desc}</div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">2. Daily Pace Tier</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {paces.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaceTier(p.id)}
                  className={cn(
                    'w-full text-left rounded-lg border p-3 transition-all flex items-center justify-between',
                    paceTier === p.id ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200'
                  )}
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{p.label}</div>
                    <div className="text-xs text-slate-500">{p.cap}</div>
                  </div>
                  <Badge variant="outline">{p.mins}m/day</Badge>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">3. Language & Conceptual Scaffolding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {[
                { id: 'both' as const, title: 'Bilingual (EN Term + Clean Hindi)', desc: 'Best for Tier-2/3 clarity without machine-translation errors' },
                { id: 'en' as const, title: 'English Only', desc: 'Pure NTA English academic terminology' },
                { id: 'hi' as const, title: 'Hindi Focus (+ EN Keywords)', desc: 'Hindi explanations keeping key technical terms intact' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStudyMedium(m.id)}
                  className={cn(
                    'w-full text-left rounded-lg border p-3 transition-all',
                    studyMedium === m.id ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-200'
                  )}
                >
                  <div className="text-sm font-semibold text-slate-900">{m.title}</div>
                  <div className="text-xs text-slate-500">{m.desc}</div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end">
          <Button size="lg" onClick={() => setStep('quiz')} className="bg-blue-600 hover:bg-blue-700 text-white">
            Start 10-Question Cross-Unit Diagnostic
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'quiz' && currentQ) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            Diagnostic Q {qIndex + 1} of {questions.length}
          </Badge>
          <span className="text-xs font-mono text-slate-600 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {qSeconds}s on this question
          </span>
        </div>

        {currentQ.stimulus_payload?.passage_text && (
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="block mb-1 text-slate-900">{currentQ.stimulus_payload.title}</strong>
              {currentQ.stimulus_payload.passage_text}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-6 space-y-4">
            <p className="text-base font-medium text-slate-900">{currentQ.question_text}</p>
            {(studyMedium === 'both' || studyMedium === 'hi') && currentQ.question_text_hi && (
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                {currentQ.question_text_hi}
              </p>
            )}

            <div className="space-y-2.5 pt-2">
              {currentQ.options?.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedKey(opt.option_key)}
                  className={cn(
                    'w-full text-left rounded-xl border p-3.5 transition-all flex items-start gap-3',
                    selectedKey === opt.option_key
                      ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:bg-slate-50'
                  )}
                >
                  <span className="h-6 w-6 rounded-md bg-slate-100 text-xs font-bold flex items-center justify-center shrink-0">
                    {opt.option_key}
                  </span>
                  <div className="text-sm text-slate-800">
                    <div>{opt.option_text}</div>
                    {(studyMedium === 'both' || studyMedium === 'hi') && opt.option_text_hi && (
                      <div className="text-xs text-slate-500 mt-0.5">{opt.option_text_hi}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-3">
              <Button
                onClick={handleNextDiagnostic}
                disabled={!selectedKey || isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isSubmitting ? 'Computing Roadmap...' : qIndex === questions.length - 1 ? 'Generate My Anti-Overwhelm Plan' : 'Next Question'}
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const subjectById = new Map(subjects.map((s) => [s.id, s]));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100">
          <Sparkles className="h-4 w-4" />
          Curated Study Roadmap Ready
        </div>
        <h1 className="text-2xl font-bold">Your Anti-Overwhelm 10-Unit Sequence</h1>
        <p className="text-sm text-emerald-50">
          We start with your Confidence Anchors, unlock Layer-1 bilingual notes wherever slow accuracy appeared, and introduce quantitative drips gradually.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recommended Practice Order</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {resultOrder.map((subId, idx) => {
            const sub = subjectById.get(subId);
            if (!sub) return null;
            const phase = idx < 3 ? 'Phase 1: Confidence Anchor' : idx < 6 ? 'Phase 2: High-ROI Bridge' : 'Phase 3: Gap Conqueror';
            return (
              <div key={subId} className="rounded-xl border border-slate-200 p-3.5 flex items-start justify-between gap-2 bg-white">
                <div>
                  <span className="text-[11px] font-bold uppercase text-blue-700">#{idx + 1} · {phase}</span>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">{sub.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{sub.description}</div>
                </div>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard?exam=ugc-net">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Open Personalized Dashboard
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Button>
        </Link>
        <Link href="/notes/ugc-net">
          <Button variant="outline">
            <BookOpen className="h-4 w-4 mr-1.5" />
            Read Verified Bilingual Layer-1 Notes
          </Button>
        </Link>
      </div>
    </div>
  );
}
