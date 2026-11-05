import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

// Parse subjects from INITIAL_QUESTIONS
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

const subjectCounts = {};
for (const q of questions) {
  const s = q.subject_name || q.subject || 'Uncategorized';
  subjectCounts[s] = (subjectCounts[s] || 0) + 1;
}

console.log('Total questions:', questions.length);
console.log('Subject counts:', JSON.stringify(subjectCounts, null, 2));

const shiftCounts = {};
for (const q of questions) {
  const shift = q.source?.source_title || 'Unknown';
  shiftCounts[shift] = (shiftCounts[shift] || 0) + 1;
}
console.log('Shift counts:', JSON.stringify(shiftCounts, null, 2));

