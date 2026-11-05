import test from 'node:test';
import assert from 'node:assert';
import {
  SUBJECT_CATEGORIES,
  OFFICIAL_YEAR_PAPERS,
  getSubjectKeyForQuestion,
} from '../src/lib/services/subjectClassification.js';
import { INITIAL_QUESTIONS } from '../src/lib/services/mockData.js';
import { ContentService } from '../src/lib/services/contentService.js';

test('Subject isolation: Every question maps to a valid subject with zero cross-contamination', () => {
  const counts = {};
  for (const q of INITIAL_QUESTIONS) {
    const key = getSubjectKeyForQuestion(q);
    assert.ok(key, `Question ${q.id} must have a subject key`);
    counts[key] = (counts[key] || 0) + 1;
  }

  // Verify non-zero counts for all disciplines
  assert.strictEqual(counts['os'], 17, 'Operating Systems must have exactly 17 questions');
  assert.strictEqual(counts['networks'], 115, 'Networks must have exactly 115 questions');
  assert.strictEqual(counts['dbms'], 39, 'DBMS must have exactly 39 questions');
  assert.strictEqual(counts['coa'], 108, 'COA must have exactly 108 questions');
  assert.strictEqual(counts['dsa'], 379, 'DSA must have exactly 379 questions');
  assert.strictEqual(counts['se-web'], 38, 'SE & Web must have exactly 38 questions');
  assert.strictEqual(counts['art-of-teaching'], 44, 'Art of Teaching must have exactly 44 questions');
  assert.strictEqual(counts['other-skills'], 3, 'Other Skills must have exactly 3 questions');

  const totalSum = Object.values(counts).reduce((a, b) => a + b, 0);
  assert.strictEqual(totalSum, INITIAL_QUESTIONS.length, 'Sum of subject questions must equal total questions');
});

test('Year-wise full tests: 8 official BSEB papers exist with 150 min duration', () => {
  assert.strictEqual(OFFICIAL_YEAR_PAPERS.length, 8, 'There must be 8 official year papers matching the UI');
  for (const paper of OFFICIAL_YEAR_PAPERS) {
    assert.strictEqual(paper.durationMinutes, 150, `${paper.id} must be 150 minutes CBT`);
    assert.ok(paper.questionCount > 0, `${paper.id} must have positive question count`);
  }
});

test('ContentService resolves shift tests and authentic questions', async () => {
  const testObj = await ContentService.getTestById('stet-2024-nov07-s1');
  assert.ok(testObj, 'stet-2024-nov07-s1 must be resolved by ContentService');
  assert.strictEqual(testObj.duration_minutes, 150);

  const questions = await ContentService.getQuestionsForTest('stet-2024-nov07-s1');
  assert.ok(questions.length >= 140, '07-Nov Shift 1 must load at least 140 questions');
  // Verify all loaded questions belong to 07-Nov Shift 1
  for (const q of questions) {
    assert.ok(
      q.source?.source_title?.includes('07-Nov Shift 1'),
      `Question ${q.id} must belong to 07-Nov Shift 1`
    );
  }
});
