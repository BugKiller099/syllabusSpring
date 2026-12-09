import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { UGC_NET_NOTES } from '@/lib/services/ugcNetData';

const DEFAULT_SANDBOX_COHORT = {
  inviteCode: 'NET-JRF2026',
  cohortName: 'June Cycle JRF Morning Batch',
  defaultRescueNoteId: 'ugc-note-7',
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawCode = String(body.inviteCode || '').trim().toUpperCase();

    if (!rawCode) {
      return NextResponse.json(
        { success: false, error: 'Please enter a batch invite code (e.g. NET-JRF2026).' },
        { status: 400 }
      );
    }

    let cohortName = '';
    let cohortId: string | null = null;
    let assignedRescueNoteId: string | null = null;
    let persisted = false;

    // 1. Check Supabase cohorts table if real credentials are configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder')
    ) {
      const admin = createAdminClient();
      const { data: dbCohort } = await admin
        .from('cohorts')
        .select('id, name, invite_code')
        .eq('invite_code', rawCode)
        .single();

      if (dbCohort) {
        cohortId = dbCohort.id;
        cohortName = dbCohort.name;

        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
        if (user) {
          await admin.from('cohort_members').upsert(
            {
              cohort_id: dbCohort.id,
              student_id: user.id,
            },
            { onConflict: 'cohort_id,student_id' }
          );
          const { data: memberRow } = await admin
            .from('cohort_members')
            .select('assigned_rescue_note_id')
            .eq('cohort_id', dbCohort.id)
            .eq('student_id', user.id)
            .single();
          assignedRescueNoteId = memberRow?.assigned_rescue_note_id || null;
          persisted = true;
        }
      }
    }

    // 2. Sandbox / Demo batch resolution if not matched via DB
    if (!cohortName) {
      const registryRaw = request.cookies.get('paper1_cohort_registry')?.value;
      if (registryRaw) {
        try {
          const reg = JSON.parse(registryRaw);
          if (reg?.inviteCode === rawCode) {
            cohortName = reg.name || 'Mentor Batch';
            cohortId = reg.id || 'sandbox-custom';
          }
        } catch {
          // Ignore malformed registry cookie
        }
      }

      if (!cohortName && rawCode === DEFAULT_SANDBOX_COHORT.inviteCode) {
        cohortName = DEFAULT_SANDBOX_COHORT.cohortName;
        cohortId = 'sandbox-net-jrf2026';
        assignedRescueNoteId = DEFAULT_SANDBOX_COHORT.defaultRescueNoteId;
      } else if (!cohortName && /^NET-[A-Z0-9]{4,12}$/.test(rawCode)) {
        cohortName = `UGC NET Cohort (${rawCode})`;
        cohortId = `sandbox-${rawCode.toLowerCase()}`;
        assignedRescueNoteId = DEFAULT_SANDBOX_COHORT.defaultRescueNoteId;
      }
    }

    if (!cohortName) {
      return NextResponse.json(
        {
          success: false,
          error: `Invite code "${rawCode}" not recognized. Ask your mentor or try NET-JRF2026.`,
        },
        { status: 404 }
      );
    }

    // Pick up any mentor-pushed rescue note stored in sandbox cookie
    const rescueRaw = request.cookies.get('paper1_cohort_rescue')?.value;
    if (rescueRaw) {
      try {
        const rescue = JSON.parse(rescueRaw);
        if (rescue?.noteId) {
          assignedRescueNoteId = rescue.noteId;
        }
      } catch {
        // Ignore malformed rescue cookie
      }
    }

    const rescueNote =
      UGC_NET_NOTES.find((n) => n.id === assignedRescueNoteId) ||
      UGC_NET_NOTES.find((n) => n.id === DEFAULT_SANDBOX_COHORT.defaultRescueNoteId) ||
      null;

    const membership = {
      cohortId,
      inviteCode: rawCode,
      cohortName,
      joinedAt: new Date().toISOString(),
      assignedRescueNoteId: rescueNote?.id || null,
      assignedRescueNoteTitle: rescueNote?.title || null,
    };

    const res = NextResponse.json({
      success: true,
      persisted,
      membership,
    });
    res.cookies.set('paper1_joined_cohort', JSON.stringify(membership), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to join cohort';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
