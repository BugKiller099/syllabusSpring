import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:3000';

test('BPSC TRE 4.0 - Hub page returns HTTP 200 and renders key components', async () => {
  const res = await fetch(`${BASE_URL}/bpsc-tre`);
  assert.strictEqual(res.status, 200, 'Expected /bpsc-tre to return HTTP 200');
  
  const text = await res.text();
  assert.ok(text.includes('BPSC TRE 4.0'), 'Expected page to include "BPSC TRE 4.0"');
  assert.ok(text.includes('150 Marks'), 'Expected page to mention 150 Marks');
  assert.ok(text.includes('Part I'), 'Expected page to mention Part I');
  assert.ok(text.includes('Part II'), 'Expected page to mention Part II');
  assert.ok(text.includes('Part III'), 'Expected page to mention Part III');
  assert.ok(text.includes('5 Options') || text.includes('5-Option'), 'Expected page to highlight 5 Options');
  assert.ok(text.includes('TRE 3.0'), 'Expected page to reference TRE 3.0');
});

test('BPSC TRE 4.0 - Dynamic Syllabus Explorer route /exams/bpsc-tre-4-0 returns HTTP 200', async () => {
  const res = await fetch(`${BASE_URL}/exams/bpsc-tre-4-0`);
  assert.strictEqual(res.status, 200, 'Expected /exams/bpsc-tre-4-0 to return HTTP 200');
  
  const text = await res.text();
  assert.ok(text.includes('BPSC TRE 4.0'), 'Expected page to include BPSC TRE 4.0');
  assert.ok(text.includes('Core Computer Science'), 'Expected page to list Core Computer Science');
});

test('Exams Catalog /exams lists both Bihar STET and BPSC TRE 4.0', async () => {
  const res = await fetch(`${BASE_URL}/exams`);
  assert.strictEqual(res.status, 200, 'Expected /exams to return HTTP 200');
  
  const text = await res.text();
  assert.ok(text.includes('Bihar STET 2026'), 'Expected catalog to list Bihar STET 2026');
  assert.ok(text.includes('BPSC TRE 4.0'), 'Expected catalog to list BPSC TRE 4.0');
});

test('Home page features BPSC TRE 4.0 dual-track entry point', async () => {
  const res = await fetch(`${BASE_URL}/`);
  assert.strictEqual(res.status, 200, 'Expected / to return HTTP 200');
  
  const text = await res.text();
  assert.ok(text.includes('BPSC TRE 4.0'), 'Expected home page to feature BPSC TRE 4.0');
  assert.ok(text.includes('/bpsc-tre'), 'Expected home page to link to /bpsc-tre');
});

test('Verified BPSC PYQ PDFs are present in pyq_folder/Bpsetre4', () => {
  const bpscDir = path.resolve('pyq_folder/Bpsetre4');
  assert.ok(fs.existsSync(bpscDir), 'Expected pyq_folder/Bpsetre4 to exist');
  
  const files = fs.readdirSync(bpscDir);
  assert.ok(
    files.some((f) => f.includes('BPSC-TRE-3.0-PGT-Computer-Science-Paper-Held-On-22-Jul-2024.pdf')),
    'Expected TRE 3.0 question booklet'
  );
  assert.ok(
    files.some((f) => f.includes('BPSC-TRE-3.0-Computer-Science-Final-Answer-Key-2024.pdf')),
    'Expected TRE 3.0 official answer key'
  );
  assert.ok(
    files.some((f) => f.includes('BPSC-TRE-2.0-PGT-Computer-Science-Paper-Held-On-15-Dec-2023.pdf')),
    'Expected TRE 2.0 question booklet'
  );
  assert.ok(
    files.some((f) => f.includes('BPSC-TRE-1.0-PGT-Computer-Science-Paper-Held-On-26-Aug-2023.pdf')),
    'Expected TRE 1.0 question booklet'
  );
  assert.ok(
    files.some((f) => f.includes('verification_report.json')),
    'Expected verification_report.json'
  );
});

