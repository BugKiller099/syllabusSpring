'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Users, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface JoinedCohortInfo {
  inviteCode: string;
  cohortName: string;
  joinedAt?: string;
  assignedRescueNoteId?: string | null;
  assignedRescueNoteTitle?: string | null;
}

export function CohortJoinBanner({
  initialCohort,
  rescueNoteTitleOverride,
  rescueNoteIdOverride,
}: {
  initialCohort?: JoinedCohortInfo | null;
  rescueNoteIdOverride?: string | null;
  rescueNoteTitleOverride?: string | null;
}) {
  const [cohort, setCohort] = useState<JoinedCohortInfo | null>(initialCohort || null);
  const [inviteCode, setInviteCode] = useState(initialCohort?.inviteCode || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pinnedNoteId = rescueNoteIdOverride || cohort?.assignedRescueNoteId;
  const pinnedNoteTitle = rescueNoteTitleOverride || cohort?.assignedRescueNoteTitle;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/cohorts/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inviteCode }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Could not join cohort');
      } else {
        setCohort(data.membership);
      }
    } catch {
      setError('Network error while joining batch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-amber-200 bg-gradient-to-br from-amber-50/60 to-white">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-amber-700" />
            <CardTitle className="text-sm font-bold text-slate-900">
              Mentor Batch & Rescue Cards
            </CardTitle>
          </div>
          {cohort ? (
            <Badge variant="published" className="text-[11px]">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Enrolled: {cohort.inviteCode}
            </Badge>
          ) : (
            <Badge variant="outline" className="text-[11px] bg-white">
              Try sample: NET-JRF2026
            </Badge>
          )}
        </div>
        <CardDescription className="text-xs">
          {cohort
            ? `Connected to "${cohort.cohortName}". Mentor-pushed rescue concept cards appear below automatically.`
            : 'Enter your coaching batch invite code to share unit mastery with your mentor and receive targeted rescue cards.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        {pinnedNoteId && cohort && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-indigo-950">Mentor Pinned Rescue Concept Card</div>
                <div className="text-indigo-800 mt-0.5">
                  {pinnedNoteTitle || 'Targeted Layer-1 Remediation Card'}
                </div>
              </div>
            </div>
            <Link href={`/notes/ugc-net?note=${pinnedNoteId}`}>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs whitespace-nowrap">
                Open Rescue Card
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </Link>
          </div>
        )}

        <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            placeholder="Enter Invite Code (e.g. NET-JRF2026)"
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono text-slate-900"
          />
          <Button type="submit" size="sm" variant="outline" disabled={loading || !inviteCode.trim()}>
            {loading ? 'Joining...' : cohort ? 'Switch Batch' : 'Join Cohort'}
          </Button>
        </form>
        {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}
      </CardContent>
    </Card>
  );
}
