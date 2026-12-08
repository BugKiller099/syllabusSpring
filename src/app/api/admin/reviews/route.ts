import { NextRequest, NextResponse } from 'next/server';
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

    if (!['admin', 'reviewer', 'editor'].includes(role || '')) {
      return NextResponse.json({ error: 'Reviewer authorization required' }, { status: 403 });
    }

    const { contentId, contentType, decision, comments } = await request.json();
    if (!contentId || !['approved', 'rejected', 'revision_requested'].includes(decision)) {
      return NextResponse.json({ error: 'Invalid review decision payload' }, { status: 400 });
    }

    let persisted = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (
      user &&
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder') &&
      /^[0-9a-f-]{36}$/i.test(String(contentId))
    ) {
      const admin = createAdminClient();
      const targetTable =
        contentType === 'revision_note'
          ? 'revision_notes'
          : contentType === 'explanation'
            ? 'explanations'
            : 'questions';
      const nextStatus = decision === 'approved' ? 'published' : decision === 'rejected' ? 'archived' : 'draft';

      await admin.from(targetTable).update({ status: nextStatus, reviewed_by: user.id }).eq('id', contentId);
      const { error } = await admin.from('content_reviews').insert({
        content_type: contentType,
        content_id: contentId,
        reviewer_id: user.id,
        decision,
        comments: comments || null,
      });
      if (!error) persisted = true;
    }

    return NextResponse.json({
      success: true,
      contentId,
      decision,
      persisted,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save review decision';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
