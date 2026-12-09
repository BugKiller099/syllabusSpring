import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  stripCoachingArtifacts,
  parseSanitizedPyqBlocks,
  detectContentFlags,
  classifyPaper1Unit,
} from '@/lib/services/pdfSanitizerCore.mjs';

function parseCsvRows(csvText: string) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());

  return lines.slice(1).map((line, index) => {
    const cols = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || line.split(',');
    const getVal = (key: string) => {
      const idx = headers.indexOf(key);
      return idx >= 0 && cols[idx] ? cols[idx].replace(/^"|"$/g, '').trim() : '';
    };

    const questionText = stripCoachingArtifacts(getVal('question_text'));
    const explanation = stripCoachingArtifacts(getVal('explanation'));
    const flags = detectContentFlags(`${questionText}\n${explanation}`);
    const correctKey = (getVal('correct_key') || 'A').toUpperCase();

    return {
      examName: getVal('exam_name') || 'UGC NET Paper 1',
      year: Number(getVal('year')) || 2024,
      originalQuestionNumber: Number(getVal('q_num')) || index + 1,
      unitSlug: getVal('unit_slug') || classifyPaper1Unit(questionText),
      questionText,
      options: [
        { option_key: 'A', option_text: getVal('option_a'), is_correct: correctKey === 'A', sort_order: 1 },
        { option_key: 'B', option_text: getVal('option_b'), is_correct: correctKey === 'B', sort_order: 2 },
        { option_key: 'C', option_text: getVal('option_c'), is_correct: correctKey === 'C', sort_order: 3 },
        { option_key: 'D', option_text: getVal('option_d'), is_correct: correctKey === 'D', sort_order: 4 },
      ].filter((o) => o.option_text.length > 0),
      explanation,
      flags,
      needsManualMathCheck: flags.length > 0,
      status: 'pending_review' as const,
    };
  }).filter((row) => row.questionText.length > 10 && row.options.length >= 4);
}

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

    if (!['admin', 'editor'].includes(role || '')) {
      return NextResponse.json({ error: 'Admin or Editor access required' }, { status: 403 });
    }

    const body = await request.json();
    const fileName = String(body.fileName || 'upload.json');
    const rawContent = String(body.rawContent || '');

    let candidates = [];
    if (fileName.toLowerCase().endsWith('.csv')) {
      candidates = parseCsvRows(rawContent);
    } else if (rawContent.trim().startsWith('{') || rawContent.trim().startsWith('[')) {
      const parsed = JSON.parse(rawContent);
      candidates = Array.isArray(parsed) ? parsed : (parsed.candidates || []);
    } else {
      candidates = parseSanitizedPyqBlocks(rawContent);
    }

    // Deduplicate stems within the upload
    const seen = new Set<string>();
    const uniqueCandidates = [];
    let duplicates = 0;
    for (const c of candidates) {
      const norm = String(c.questionText || '').toLowerCase().replace(/\s+/g, ' ').slice(0, 120);
      if (seen.has(norm)) {
        duplicates += 1;
      } else {
        seen.add(norm);
        uniqueCandidates.push(c);
      }
    }

    const flaggedCount = uniqueCandidates.filter((c) => c.needsManualMathCheck || (c.flags && c.flags.length > 0)).length;

    const summary = {
      total: candidates.length,
      parsed: uniqueCandidates.length,
      duplicates,
      flagged: flaggedCount,
      queued: uniqueCandidates.length,
      persistedToSupabase: false,
    };

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && serviceRole && !supabaseUrl.includes('placeholder') && !serviceRole.includes('placeholder')) {
      const admin = createAdminClient();
      const { error } = await admin.from('content_imports').insert({
        file_name: fileName,
        import_type: fileName.toLowerCase().endsWith('.csv') ? 'csv' : 'cleaned_json',
        status: 'pending_review',
        uploaded_by: user?.id || null,
        summary,
      });
      if (!error) summary.persistedToSupabase = true;
    }

    return NextResponse.json({
      success: true,
      summary,
      preview: uniqueCandidates.slice(0, 10),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to parse import payload';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
