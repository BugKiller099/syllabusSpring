import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { ErrorCategory } from '@/types/database';

interface StoredMistakeState {
  id: string;
  questionId: string;
  errorCategory: ErrorCategory;
  personalNote: string;
  isReviewed: boolean;
  updatedAt: string;
}

const VALID_CATEGORIES = new Set<ErrorCategory>([
  'conceptual',
  'application',
  'calculation',
  'misread',
  'guessing',
  'other',
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const questionId = String(body.questionId || '').trim();
    const id = String(body.id || `m-${questionId}`).trim();
    if (!questionId && !id) {
      return NextResponse.json({ success: false, error: 'questionId or id required' }, { status: 400 });
    }

    const rawCategory = String(body.errorCategory || 'conceptual') as ErrorCategory;
    const errorCategory: ErrorCategory = VALID_CATEGORIES.has(rawCategory) ? rawCategory : 'conceptual';
    const personalNote = String(body.personalNote || '').slice(0, 240);
    const isReviewed = Boolean(body.isReviewed);

    let existing: StoredMistakeState[] = [];
    const cookieVal = request.cookies.get('paper1_mistakes')?.value;
    if (cookieVal) {
      try {
        const parsed = JSON.parse(cookieVal);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
    }

    const updatedItem: StoredMistakeState = {
      id,
      questionId: questionId || id,
      errorCategory,
      personalNote,
      isReviewed,
      updatedAt: new Date().toISOString(),
    };

    const nextList = [
      updatedItem,
      ...existing.filter((item) => item.id !== id && item.questionId !== updatedItem.questionId),
    ].slice(0, 30);

    let persisted = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder') &&
      /^[0-9a-f-]{36}$/i.test(updatedItem.questionId)
    ) {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      if (user) {
        const admin = createAdminClient();
        const { error } = await admin.from('mistake_notebook').upsert(
          {
            user_id: user.id,
            question_id: updatedItem.questionId,
            error_category: updatedItem.errorCategory,
            personal_note: updatedItem.personalNote,
            is_reviewed: updatedItem.isReviewed,
            updated_at: updatedItem.updatedAt,
          },
          { onConflict: 'user_id,question_id' }
        );
        if (!error) persisted = true;
      }
    }

    const res = NextResponse.json({ success: true, persisted, item: updatedItem });
    res.cookies.set('paper1_mistakes', JSON.stringify(nextList), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save mistake state';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
