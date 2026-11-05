import test from 'node:test';
import assert from 'node:assert';
import http from 'http';
import { SHORT_NOTES_SUBJECTS } from '../src/lib/services/shortNotesData.js';
import { INITIAL_QUESTIONS } from '../src/lib/services/mockData.js';

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    });
    req.on('error', (err) => {
      resolve({ url, status: 500, error: err.message });
    });
    req.setTimeout(15000, () => {
      req.destroy();
      resolve({ url, status: 408, error: 'Timeout' });
    });
  });
}

test('All 17 units from official stat_syllabus.pdf are fully structured', () => {
  assert.strictEqual(
    SHORT_NOTES_SUBJECTS.length,
    17,
    'Expected exactly 17 units covering all 15 CS units + Pedagogy + General Skills'
  );

  const expectedSlugs = [
    'digital-logic',
    'coa',
    'dsa',
    'algorithms',
    'os',
    'dbms',
    'networks',
    'software-engineering',
    'oop-cpp',
    'web-tech',
    'toc',
    'iot',
    'artificial-intelligence',
    'e-commerce',
    'multimedia',
    'pedagogy',
    'general-skills',
  ];

  for (const slug of expectedSlugs) {
    const sub = SHORT_NOTES_SUBJECTS.find((s) => s.slug === slug);
    assert.ok(sub, `Subject '${slug}' must be present in SHORT_NOTES_SUBJECTS`);
    assert.ok(sub.topics.length > 0, `Subject '${slug}' must have at least 1 topic`);

    for (const topic of sub.topics) {
      assert.ok(topic.title, `Topic in '${slug}' must have a title`);
      assert.ok(topic.summary, `Topic in '${slug}' must have a summary`);
      assert.ok(topic.content.length > 100, `Topic in '${slug}' must have detailed content (>100 chars)`);
    }
  }
});

test('HTTP 200 on all 17 chapter notes routes', async () => {
  for (const sub of SHORT_NOTES_SUBJECTS) {
    const url = `http://localhost:3000/notes/${sub.slug}`;
    const res = await checkUrl(url);
    assert.strictEqual(
      res.status,
      200,
      `Expected HTTP 200 for ${url}, got ${res.status}`
    );
  }
});

