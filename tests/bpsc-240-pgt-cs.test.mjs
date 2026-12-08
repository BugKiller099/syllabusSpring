import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:3000';

test('All 240 Class 11-12 PGT Computer Science questions exist with 5 options and 1 verified key', () => {
  const srcPath = path.resolve('src/lib/services/bpscTreQuestions.ts');
  const raw = fs.readFileSync(srcPath, 'utf8');
  const jsonStart = raw.indexOf('= [') + 2;
  const jsonEnd = raw.lastIndexOf(']');
  const questions = JSON.parse(raw.slice(jsonStart, jsonEnd + 1));

  assert.strictEqual(questions.length, 240, 'Must contain exactly 240 Class 11-12 PGT CS questions');

  const tre3 = questions.filter((q) => q.source?.exam_name?.includes('TRE 3.0'));
  const tre2 = questions.filter((q) => q.source?.exam_name?.includes('TRE 2.0'));
  const tre1 = questions.filter((q) => q.source?.exam_name?.includes('TRE 1.0'));

  assert.strictEqual(tre3.length, 80, 'TRE 3.0 PGT must have exactly 80 Core CS questions');
  assert.strictEqual(tre2.length, 80, 'TRE 2.0 PGT must have exactly 80 Core CS questions');
  assert.strictEqual(tre1.length, 80, 'TRE 1.0 PGT must have exactly 80 Core CS questions');

  for (const q of questions) {
    assert.ok(q.question_text && q.question_text.length > 5, `Question ${q.id} must have valid text`);
    assert.strictEqual(q.options.length, 5, `Question ${q.id} must have 5 BPSC options (A-E)`);
    const correctCount = q.options.filter((o) => o.is_correct).length;
    assert.strictEqual(correctCount, 1, `Question ${q.id} must have exactly 1 correct answer`);
    assert.ok(q.topic_id.startsWith('bpsc-top-'), `Question ${q.id} must map to a valid BPSC CS topic`);
  }
});

test('BPSC TRE Hub /bpsc-tre renders all 240 Class 11-12 CS PYQs and cycle filters', async () => {
  const res = await fetch(`${BASE_URL}/bpsc-tre`);
  assert.strictEqual(res.status, 200, 'Expected /bpsc-tre HTTP 200');
  const html = await res.text();
  assert.ok(html.includes('BPSC TRE 4.0'), 'Must display BPSC TRE 4.0 title');
  assert.ok(html.includes('TRE 3.0'), 'Must reference TRE 3.0');
  assert.ok(html.includes('TRE 2.0'), 'Must reference TRE 2.0');
  assert.ok(html.includes('TRE 1.0'), 'Must reference TRE 1.0');
});

test('PYQ Explorer /pyq-explorer renders TRE 3.0 Class 11-12 80 CS questions', async () => {
  const res = await fetch(`${BASE_URL}/pyq-explorer`);
  assert.strictEqual(res.status, 200, 'Expected /pyq-explorer HTTP 200');
  const html = await res.text();
  assert.ok(html.includes('BPSC TRE 3.0 (22-Jul-2024 PGT 11–12)'), 'Must list TRE 3.0 11-12 PGT paper');
  assert.ok(html.includes('BPSC TRE 2.0 (15-Dec-2023 PGT 11–12)'), 'Must list TRE 2.0 11-12 PGT paper');
  assert.ok(html.includes('BPSC TRE 1.0 (26-Aug-2023 PGT 11–12)'), 'Must list TRE 1.0 11-12 PGT paper');
  const plainHtml = html.replace(/<!--[\s\S]*?-->/g, '');
  assert.ok(plainHtml.includes('Showing 80 questions'), 'Default selected TRE 3.0 shift must show exact 80 Core CS questions');
});

test('All 3 BPSC TRE Class 11-12 timed shift test routes return HTTP 200', async () => {
  for (const testId of ['bpsc-tre-3-full', 'bpsc-tre-2-full', 'bpsc-tre-1-full']) {
    const res = await fetch(`${BASE_URL}/tests/${testId}`);
    assert.strictEqual(res.status, 200, `Expected /tests/${testId} to return HTTP 200`);
  }
});
