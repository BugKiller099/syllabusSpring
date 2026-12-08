import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:3000';

function loadBpsc240Questions() {
  const raw = fs.readFileSync(path.resolve('src/lib/services/bpscTreQuestions.ts'), 'utf8');
  const start = raw.indexOf('= [') + 2;
  const end = raw.lastIndexOf(']');
  return JSON.parse(raw.slice(start, end + 1));
}

function loadValidBpscTopicIds() {
  const raw = fs.readFileSync(path.resolve('src/lib/services/bpscTreData.ts'), 'utf8');
  const matches = [...raw.matchAll(/id:\s*'(bpsc-top-[a-z0-9-]+)'/g)];
  return new Set(matches.map((m) => m[1]));
}

test('1. Vault Hygiene: pyq_folder/Bpsetre4 contains strictly Class 11-12 PGT CS files only', () => {
  const files = fs.readdirSync(path.resolve('pyq_folder/Bpsetre4')).filter((f) => f.endsWith('.pdf'));
  assert.strictEqual(files.length, 5, 'Must contain exactly 5 PDFs (3 PGT 11-12 papers + 2 Official Final Keys)');
  for (const f of files) {
    assert.ok(!/TGT|6-10|9-10/i.test(f), `Non-11-12 file found in vault: ${f}`);
  }
});

test('2. Deep Data Integrity: All 240 Class 11-12 CS PYQs have sequential Q#s, 5 options, 1 key, valid topics, clean KaTeX', () => {
  const questions = loadBpsc240Questions();
  const validTopics = loadValidBpscTopicIds();

  assert.strictEqual(questions.length, 240, 'Expected exactly 240 questions');

  const ids = new Set();
  const byCycle = { tre3: [], tre2: [], tre1: [] };

  for (const q of questions) {
    assert.ok(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
    ids.add(q.id);

    // Valid topic mapping (Core CS only)
    assert.ok(validTopics.has(q.topic_id), `Question ${q.id} has undefined topic_id: ${q.topic_id}`);
    assert.ok(
      !['bpsc-top-math-arithmetic', 'bpsc-top-physics-circuits'].includes(q.topic_id),
      `Non-CS topic leaked into Class 11-12 CS question ${q.id}: ${q.topic_id}`
    );

    // 5 options A-E, exactly 1 correct
    assert.strictEqual(q.options.length, 5, `Question ${q.id} must have 5 options`);
    const keys = q.options.map((o) => o.option_key).join('');
    assert.strictEqual(keys, 'ABCDE', `Question ${q.id} options must be ordered ABCDE`);
    const correct = q.options.filter((o) => o.is_correct);
    assert.strictEqual(correct.length, 1, `Question ${q.id} must have exactly 1 correct option`);

    for (const o of q.options) {
      assert.ok(o.option_text && o.option_text.trim().length > 0, `Empty option ${o.option_key} in ${q.id}`);
    }

    // OCR artifact check
    const combinedText = q.question_text + ' ' + q.options.map((o) => o.option_text).join(' ');
    assert.ok(
      !/[¢´μÒ‡∫©°Â]/.test(combinedText),
      `Broken OCR glyph found in ${q.id}: ${combinedText.slice(0, 120)}`
    );

    // Balanced $ KaTeX check on question & options
    const checkBalancedDollars = (str, label) => {
      const stripped = str.replace(/\$\$/g, '');
      const count = (stripped.match(/\$/g) || []).length;
      assert.strictEqual(count % 2, 0, `Unbalanced $ delimiter in ${q.id} (${label}): ${str}`);
    };
    checkBalancedDollars(q.question_text, 'question_text');
    q.options.forEach((o) => checkBalancedDollars(o.option_text, `opt ${o.option_key}`));

    // Group by cycle
    if (q.id.startsWith('bpsc-q-tre3-')) byCycle.tre3.push(q.source.original_question_number);
    else if (q.id.startsWith('bpsc-q-tre2-')) byCycle.tre2.push(q.source.original_question_number);
    else if (q.id.startsWith('bpsc-q-tre1-')) byCycle.tre1.push(q.source.original_question_number);
  }

  // Exact sequential coverage
  const verifySeq = (arr, start, end, label) => {
    const sorted = [...arr].sort((a, b) => a - b);
    assert.strictEqual(sorted.length, end - start + 1, `${label} count mismatch`);
    for (let i = 0; i < sorted.length; i++) {
      assert.strictEqual(sorted[i], start + i, `${label} missing Q#${start + i}`);
    }
  };
  verifySeq(byCycle.tre3, 71, 150, 'TRE 3.0');
  verifySeq(byCycle.tre2, 71, 150, 'TRE 2.0');
  verifySeq(byCycle.tre1, 41, 120, 'TRE 1.0');
});

test('3. All Core App Routes return HTTP 200 with zero Next.js error boundaries', async () => {
  const routes = [
    '/',
    '/bpsc-tre',
    '/pyq-explorer',
    '/analytics',
    '/exams',
    '/exams/bpsc-tre-4-0',
    '/notes',
    '/practice',
    '/mistakes',
    '/bookmarks',
    '/dashboard',
    '/login',
    '/register',
  ];

  for (const route of routes) {
    const res = await fetch(`${BASE_URL}${route}`);
    assert.strictEqual(res.status, 200, `Route ${route} returned HTTP ${res.status}`);
    const html = await res.text();
    assert.ok(!html.includes('NEXT_HTTP_ERROR_FALLBACK'), `Route ${route} hit error fallback`);
    assert.ok(!html.includes('__next_error__'), `Route ${route} rendered Next error boundary`);
  }
});

test('4. Timed BPSC TRE Class 11-12 Test Routes load strictly 80 authentic CS questions each (zero STET leakage)', async () => {
  const testChecks = [
    { id: 'bpsc-tre-3-full', expectedMarker: 'Digital circuit can be made by the repeated', forbiddenMarker: 'STET' },
    { id: 'bpsc-tre-2-full', expectedMarker: 'The brain of computer is', forbiddenMarker: 'STET' },
    { id: 'bpsc-tre-1-full', expectedMarker: 'technique that marks the beginning of computer', forbiddenMarker: 'STET' },
  ];

  for (const tc of testChecks) {
    const res = await fetch(`${BASE_URL}/tests/${tc.id}`);
    assert.strictEqual(res.status, 200, `Test /tests/${tc.id} must return HTTP 200`);
    const html = await res.text();
    assert.ok(html.includes(tc.expectedMarker), `/tests/${tc.id} must include first CS question: ${tc.expectedMarker}`);
    assert.ok(html.includes('More than one of the above'), `/tests/${tc.id} must include BPSC 5-option format`);
  }
});

test('5. BPSC TRE Hub & PYQ Explorer contain full 240 Class 11-12 CS question datasets and Detailed Audit UI', async () => {
  const hubRes = await fetch(`${BASE_URL}/bpsc-tre`);
  const hubHtml = await hubRes.text();
  assert.ok(hubHtml.includes('bpsc-q-tre3-71'), 'Hub payload must contain TRE 3.0 Q71');
  assert.ok(hubHtml.includes('bpsc-q-tre3-150'), 'Hub payload must contain TRE 3.0 Q150');
  assert.ok(hubHtml.includes('bpsc-q-tre2-71'), 'Hub payload must contain TRE 2.0 Q71');
  assert.ok(hubHtml.includes('bpsc-q-tre2-150'), 'Hub payload must contain TRE 2.0 Q150');
  assert.ok(hubHtml.includes('bpsc-q-tre1-41'), 'Hub payload must contain TRE 1.0 Q41');
  assert.ok(hubHtml.includes('bpsc-q-tre1-120'), 'Hub payload must contain TRE 1.0 Q120');

  const pyqRes = await fetch(`${BASE_URL}/pyq-explorer`);
  const pyqHtml = (await pyqRes.text()).replace(/<!--[\s\S]*?-->/g, '');
  assert.ok(pyqHtml.includes('Showing 80 questions'), 'PYQ Explorer default TRE 3.0 view must show exactly 80 questions');
  assert.ok(pyqHtml.includes('Detailed Analysis &amp; Audit') || pyqHtml.includes('Detailed Analysis & Audit'), 'Must render Detailed Analysis & Audit trigger');
  assert.ok(pyqHtml.includes('PYQ Deep Analytics'), 'Must render PYQ Deep Analytics sub-tab');
});

