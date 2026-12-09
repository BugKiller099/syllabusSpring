import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: NextRequest) {
  try {
    const demoRole = request.cookies.get('syllabus_demo_session')?.value;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));

    let role = demoRole || null;
    if (user) {
      const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
      role = profile?.role || role;
    }

    if (!['mentor', 'admin'].includes(role || '')) {
      return NextResponse.json({ error: 'Mentor or Admin role required' }, { status: 403 });
    }

    const body = await request.json();

    // Action 1: Assign Rescue Note to student
    if (body.action === 'assign_rescue_note') {
      const { studentId, noteId } = body;
      let persisted = false;
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (
        supabaseUrl &&
        serviceRole &&
        !supabaseUrl.includes('placeholder') &&
        !serviceRole.includes('placeholder') &&
        /^[0-9a-f-]{36}$/i.test(String(studentId))
      ) {
        const admin = createAdminClient();
        await admin
          .from('cohort_members')
          .update({ assigned_rescue_note_id: noteId })
          .eq('student_id', studentId);
        persisted = true;
      }
      const res = NextResponse.json({ success: true, studentId, noteId, persisted });
      res.cookies.set(
        'paper1_cohort_rescue',
        JSON.stringify({ studentId, noteId, updatedAt: new Date().toISOString() }),
        { path: '/', httpOnly: false, sameSite: 'lax', maxAge: 60 * 60 * 24 * 30 }
      );
      return res;
    }

    // Action 2: Create new Cohort batch
    const name = String(body.name || 'UGC NET Paper 1 Batch').trim();
    const maxSeats = Math.max(5, Math.min(500, Number(body.maxSeats) || 50));
    const inviteCode = `NET-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const cohortPayload = {
      id: `cohort-${Date.now()}`,
      name,
      inviteCode,
      maxSeats,
    };

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (
      user &&
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder')
    ) {
      const admin = createAdminClient();
      await admin.from('cohorts').insert({
        mentor_id: user.id,
        name,
        invite_code: inviteCode,
        max_seats: maxSeats,
      });
    }

    const res = NextResponse.json({
      success: true,
      cohort: cohortPayload,
    });
    res.cookies.set('paper1_cohort_registry', JSON.stringify(cohortPayload), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to process cohort request';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
