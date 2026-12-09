import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  stripCoachingArtifacts,
  detectContentFlags,
  classifyPaper1Unit,
  detectQuestionArchetype,
  parseSanitizedPyqBlocks,
} from '../src/lib/services/pdfSanitizerCore.mjs';
import {
  buildCuratedUnitOrder,
  classifyLearningQuadrant,
  generateDailyPracticeQueue,
  computeUpdatedTopicMastery,
} from '../src/lib/services/adaptiveSequencerCore.mjs';
import {
  resolveEntitlements,
  verifyRazorpayWebhookSignature,
  verifyRazorpayPaymentSignature,
} from '../src/lib/billing/entitlementsCore.mjs';

test('1. PDF Cleaner strips watermarks, UI headers, and raw LLM self-corrections', () => {
  const dirty = `
    Kumar Education 95-988-788-95
    Ask | Reviews
    Q.1 Which level of teaching focuses on critical problem-solving?
    (1) Memory Level
    (2) Reflective Level
    (3) Conditioning
    (4) Training
    Answer: (2)
    Explanation: (Self-correction: wait let me recalculate...) Reflective level by Hunt involves critical inquiry.
  `;
  const cleaned = stripCoachingArtifacts(dirty);
  assert.ok(!/Kumar\s+Education/i.test(cleaned));
  assert.ok(!/Self-correction/i.test(cleaned));
  assert.ok(!/Ask\s*\|\s*Reviews/i.test(cleaned));

  const parsed = parseSanitizedPyqBlocks(dirty, { year: 2024 });
  assert.strictEqual(parsed.length, 1);
  assert.strictEqual(parsed[0].unitSlug, 'ugc-unit-1-teaching');
  assert.strictEqual(parsed[0].status, 'pending_review');
  assert.strictEqual(parsed[0].options.find((o) => o.is_correct)?.option_key, 'B');
});

test('2. PDF Cleaner flags base-conversion math errors, Worm/WORM mixup, and mistranslated Hindi', () => {
  const badFlags = detectContentFlags(
    'Worms (Write once read many) and नागफनी प्रभाव and 132 + 0.02 = 123.02 and (121)_3 = 25'
  );
  assert.ok(badFlags.some((f) => /WORM/i.test(f)));
  assert.ok(badFlags.some((f) => /Hawthorne/i.test(f)));
  assert.ok(badFlags.some((f) => /base-4/i.test(f)));
  assert.ok(badFlags.some((f) => /\(121\)_3 equals 16, not 25/i.test(f)));
});

test('3. Unit classifier fixes mislabeled PDF headers & detects NTA archetypes', () => {
  assert.strictEqual(classifyPaper1Unit('Kyoto Protocol and CPCB AQI pollutants are tested'), 'ugc-unit-9-environment');
  assert.strictEqual(classifyPaper1Unit('Match List I with List II for Hetvabhasa and Nyaya Pramana'), 'ugc-unit-6-logic');
  assert.strictEqual(detectQuestionArchetype('Match List I with List II:'), 'match_list');
  assert.strictEqual(detectQuestionArchetype('Assertion (A): ... Reason (R): ...'), 'assertion_reason');
  assert.strictEqual(detectQuestionArchetype('Study the table below on R&D expenditure:'), 'di_caselet');
});

test('4. Anti-Overwhelm Sequencer tailors unit order by background & isolates slow+wrong topics', () => {
  const langOrder = buildCuratedUnitOrder('language');
  const techOrder = buildCuratedUnitOrder('tech');
  assert.strictEqual(langOrder[0], 'ugc-sub-3'); // RC first for Language
  assert.strictEqual(techOrder[0], 'ugc-sub-8'); // ICT first for Tech

  assert.strictEqual(classifyLearningQuadrant(85, 35), 'fast_accurate');
  assert.strictEqual(classifyLearningQuadrant(82, 80), 'slow_accurate');
  assert.strictEqual(classifyLearningQuadrant(40, 25), 'fast_wrong');
  assert.strictEqual(classifyLearningQuadrant(35, 95), 'slow_wrong');

  const sampleQuestions = [
    { id: 'q1', topic_id: 't1', is_free_preview: true },
    { id: 'q2', topic_id: 't2', is_free_preview: true },
    { id: 'q3', topic_id: 't2', is_free_preview: false },
  ];
  const sampleNotes = [{ id: 'n1', topic_id: 't1', title: 'Base Card' }];
  const masteryRows = [{ topic_id: 't1', quadrant: 'slow_wrong', remediation_required: true }];
  const topicToSubjectMap = { t1: 'ugc-sub-8', t2: 'ugc-sub-3' };

  const freeQueue = generateDailyPracticeQueue({
    backgroundTrack: 'language',
    paceTier: 'foundation',
    masteryRows,
    candidateQuestions: sampleQuestions,
    candidateNotes: sampleNotes,
    isPro: false,
    topicToSubjectMap,
  });

  // t1 is blocked behind its remediation card; q3 is gated by free plan
  assert.strictEqual(freeQueue.remedialCards.length, 1);
  assert.ok(freeQueue.blockedTopicIds.includes('t1'));
  assert.strictEqual(freeQueue.queuedQuestions.length, 1);
  assert.strictEqual(freeQueue.queuedQuestions[0].id, 'q2');
});

test('5. Updated topic mastery computes moving averages & spaced review days cleanly', () => {
  const next = computeUpdatedTopicMastery(
    { attempts_count: 1, correct_count: 1, avg_time_seconds: 30 },
    true,
    40,
    new Date('2026-12-08T00:00:00.000Z')
  );
  assert.strictEqual(next.attempts_count, 2);
  assert.strictEqual(next.quadrant, 'fast_accurate');
  assert.strictEqual(next.next_review_at, '2026-12-15T00:00:00.000Z');
});

test('6. UGC NET starter dataset integrity (all 10 units & verified keys present)', () => {
  const src = fs.readFileSync(path.resolve('src/lib/services/ugcNetData.ts'), 'utf8');
  for (let i = 1; i <= 10; i++) {
    assert.ok(src.includes(`ugc-sub-${i}`), `Missing UGC NET Unit ${i}`);
  }
  assert.ok(!/28\.0625.*correct:\s*true/.test(src), 'Wrong decimal 28.0625 must never be marked correct');
  assert.ok(src.includes("text: '28.625', textHi: '28.625', correct: true"));
});

test('7. Razorpay HMAC-SHA256 webhook verification & subscription expiry enforcement', () => {
  const secret = 'rzp_test_webhook_secret_123';
  const rawBody = JSON.stringify({ event: 'order.paid', payload: { order: { entity: { id: 'order_1' } } } });
  const validSig = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');

  assert.strictEqual(verifyRazorpayWebhookSignature(rawBody, validSig, secret), true);
  assert.strictEqual(verifyRazorpayWebhookSignature(rawBody + ' ', validSig, secret), false);
  assert.strictEqual(verifyRazorpayWebhookSignature(rawBody, '0000', secret), false);

  const paySig = crypto.createHmac('sha256', 'key_sec').update('ord_1|pay_1').digest('hex');
  assert.strictEqual(verifyRazorpayPaymentSignature('ord_1', 'pay_1', paySig, 'key_sec'), true);
  assert.strictEqual(verifyRazorpayPaymentSignature('ord_1', 'pay_tampered', paySig, 'key_sec'), false);
  assert.strictEqual(verifyRazorpayPaymentSignature('ord_1', 'pay_1', 'deadbeef', 'key_sec'), false);

  const activePro = resolveEntitlements('pro_cycle', '2027-06-01T00:00:00.000Z', new Date('2026-12-08T00:00:00.000Z'));
  assert.strictEqual(activePro.isPro, true);
  assert.strictEqual(activePro.dailyQuestionCap, null);

  const expiredPro = resolveEntitlements('pro_cycle', '2026-12-01T00:00:00.000Z', new Date('2026-12-08T00:00:00.000Z'));
  assert.strictEqual(expiredPro.isPro, false);
  assert.strictEqual(expiredPro.planTier, 'free');
  assert.strictEqual(expiredPro.dailyQuestionCap, 5);
});

test('8. Stateful Professors-Adda parser handles Correct Answer: <n> & preserves numbered explanations across Unit banners', () => {
  const sample = `
    Unit - IV Communication
    12. Which model added the concept of noise in linear communication?
    (1) Aristotle
    (2) Shannon and Weaver
    (3) Schramm
    (4) Berlo
    Correct Answer: 2 (Shannon & Weaver 1949)
    Explanation:
    1. Shannon and Weaver introduced noise in electrical & human channels.
    2. Schramm introduced circular feedback.
  `;
  const parsed = parseSanitizedPyqBlocks(sample, { year: 2023 });
  assert.strictEqual(parsed.length, 1);
  assert.strictEqual(parsed[0].unitSlug, 'ugc-unit-4-communication');
  assert.strictEqual(parsed[0].options.find((o) => o.is_correct)?.option_key, 'B');
  assert.ok(parsed[0].explanation.includes('1. Shannon and Weaver'));
  assert.ok(parsed[0].explanation.includes('2. Schramm'));
});

test('9. Phase 2 expanded UGC NET starter bank has >= 36 verified PYQs & Layer-1 cards across all 10 units', () => {
  const src = fs.readFileSync(path.resolve('src/lib/services/ugcNetData.ts'), 'utf8');
  const expectedNoteIds = [
    'ugc-note-1',
    'ugc-note-2',
    'ugc-note-3',
    'ugc-note-4',
    'ugc-note-5',
    'ugc-note-6a',
    'ugc-note-6b',
    'ugc-note-7',
    'ugc-note-8',
    'ugc-note-9',
    'ugc-note-10',
  ];
  for (const id of expectedNoteIds) {
    assert.ok(src.includes(`id: '${id}'`), `Missing Layer-1 note ${id}`);
  }
  assert.ok(src.includes("id: 'ugc-net-p1-di-rc-clinic'"), 'Missing DI/RC Split-Pane Clinic test');
  const qIds = [...src.matchAll(/id:\s*'(ugc-q-[^']+)'/g)].map((m) => m[1]);
  assert.ok(qIds.length >= 36, `Expected >= 36 UGC NET starter questions, found ${qIds.length}`);
});
