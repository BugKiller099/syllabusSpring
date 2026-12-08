import test from 'node:test';
import assert from 'node:assert';

const BASE_URL = 'http://localhost:3000';

test('PYQ Explorer page loads with Analytics tab and Question Detailed Analysis triggers', async () => {
  const res = await fetch(`${BASE_URL}/pyq-explorer`);
  assert.strictEqual(res.status, 200, 'PYQ Explorer route must return HTTP 200');

  const html = await res.text();

  // Sub-tabs & CuriousBytes tabs
  assert.ok(html.includes('Analysis &amp; Intelligence') || html.includes('Analysis & Intelligence'), 'Must feature Analysis & Intelligence tab');
  assert.ok(html.includes('Year-wise full tests'), 'Must feature Year-wise full tests sub-tab');
  assert.ok(html.includes('Subject-wise'), 'Must feature Subject-wise sub-tab');
  assert.ok(html.includes('PYQ Deep Analytics'), 'Must feature PYQ Deep Analytics sub-tab');

  // Question Detailed View trigger button
  assert.ok(html.includes('Detailed Analysis &amp; Audit') || html.includes('Detailed Analysis & Audit'), 'Must feature Detailed Analysis & Audit button on question cards');
  assert.ok(html.includes('Show Solution &amp; Notes') || html.includes('Show Solution & Notes'), 'Must feature Show Solution button');
});

test('Analytics page embeds complete Empirical Intelligence View', async () => {
  const res = await fetch(`${BASE_URL}/analytics`);
  assert.strictEqual(res.status, 200, 'Analytics route must return HTTP 200');

  const html = await res.text();

  // Core intelligence sections
  assert.ok(html.includes('Past Year Questions (PYQ) Empirical Analysis &amp; Intelligence') || html.includes('Past Year Questions (PYQ) Empirical Analysis & Intelligence'), 'Must display PYQ empirical intelligence header');
  assert.ok(html.includes('Subject Weightage Distribution'), 'Must include Subject Weightage Distribution');
  assert.ok(html.includes('Shift-to-Shift Subject Evolution'), 'Must include Shift-to-Shift Subject Evolution');
  assert.ok(html.includes('Cognitive Depth &amp; Taxonomy Breakdown') || html.includes('Cognitive Depth & Taxonomy Breakdown'), 'Must include Cognitive Depth & Taxonomy');
  assert.ok(html.includes('4-Option (STET) vs 5-Option (BPSC) Mechanics'), 'Must include 4-Option vs 5-Option mechanics');
  assert.ok(html.includes('More than one of the above'), 'Must include Option D trap analysis');
  assert.ok(html.includes('None of the above'), 'Must include Option E trap analysis');
  assert.ok(html.includes('Complete Shift &amp; Examination Heatmap Matrix') || html.includes('Complete Shift & Examination Heatmap Matrix'), 'Must include Complete Shift Heatmap Matrix');
  assert.ok(html.includes('High-Yield Concept Frequency Ranking (100% Recurrence Index)'), 'Must include High-Yield Concept Frequency Ranking');
  assert.ok(html.includes('Database Normalization'), 'Must include Rank 1 Normalization');
  assert.ok(html.includes('CPU Scheduling Algorithms'), 'Must include Rank 2 CPU Scheduling');
});

test('Dual Exam Scope Filter is functional and rendered', async () => {
  const res = await fetch(`${BASE_URL}/analytics`);
  const html = await res.text();

  assert.ok(html.includes('All Official Papers (1,049 Qs)'), 'Must include All Official Papers scope');
  assert.ok(html.includes('Bihar STET Paper II (749 Qs)'), 'Must include Bihar STET scope');
  assert.ok(html.includes('BPSC TRE 1.0 / 2.0 / 3.0 (300 Qs)'), 'Must include BPSC TRE scope');
});
