'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CohortJoinBanner, type JoinedCohortInfo } from '@/components/cohorts/CohortJoinBanner';

export interface ProfileClientProps {
  initialFullName: string;
  initialDailyGoal: string;
  initialPreferredLang: string;
  initialCohort: JoinedCohortInfo | null;
  rescueNoteIdOverride: string | null;
  rescueNoteTitleOverride: string | null;
}

export function ProfileClient({
  initialFullName,
  initialDailyGoal,
  initialPreferredLang,
  initialCohort,
  rescueNoteIdOverride,
  rescueNoteTitleOverride,
}: ProfileClientProps) {
  const [fullName, setFullName] = useState(initialFullName);
  const [dailyGoal, setDailyGoal] = useState(initialDailyGoal);
  const [preferredLang, setPreferredLang] = useState(initialPreferredLang);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { fullName, dailyGoal, preferredLang };
    document.cookie = `paper1_learner_preferences=${encodeURIComponent(
      JSON.stringify(payload)
    )}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="bg-slate-100 text-slate-800">
          Account Preferences
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          Student Profile & Batch Connection
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Manage your study targets, bilingual note preferences, and mentor cohort invite code.
        </p>
      </div>

      {saved && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Profile and study goals saved to your browser session!</span>
        </div>
      )}

      <CohortJoinBanner
        initialCohort={initialCohort}
        rescueNoteIdOverride={rescueNoteIdOverride}
        rescueNoteTitleOverride={rescueNoteTitleOverride}
      />

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full max-w-md rounded-lg border border-slate-200 p-2.5 text-xs text-slate-900"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Study Goals & Bilingual Experience</CardTitle>
            <CardDescription>Customize your daily Paper 1 learning parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Daily Study Goal (Minutes)
              </label>
              <select
                value={dailyGoal}
                onChange={(e) => setDailyGoal(e.target.value)}
                className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
              >
                <option value="20">20 Minutes / Day (Anti-Overwhelm)</option>
                <option value="30">30 Minutes / Day</option>
                <option value="60">60 Minutes / Day</option>
                <option value="90">90 Minutes / Day (Sprint)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Preferred Question & Explanation Language
              </label>
              <select
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value)}
                className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
              >
                <option value="both">Bilingual (English Technical + Hindi Core)</option>
                <option value="en">English Only</option>
                <option value="hi">Hindi (हिन्दी)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
}
