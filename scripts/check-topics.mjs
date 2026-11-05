import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

const topicCounts = {};
for (const q of questions) {
  const t = q.topic_id || 'no-topic';
  topicCounts[t] = (topicCounts[t] || 0) + 1;
}

console.log('Topic counts:', JSON.stringify(topicCounts, null, 2));

