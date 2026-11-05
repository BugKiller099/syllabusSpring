import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

const topicsMatch = content.match(/export const INITIAL_TOPICS: Topic\[\] = (\[[\s\S]*?\]);/);
const chaptersMatch = content.match(/export const INITIAL_CHAPTERS: Chapter\[\] = (\[[\s\S]*?\]);/);
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

const topics = JSON.parse(topicsMatch[1]);
const chapters = JSON.parse(chaptersMatch[1]);

const topicToChapter = Object.fromEntries(topics.map(t => [t.id, t.chapter_id]));
const chapterMap = Object.fromEntries(chapters.map(c => [c.id, c]));

function getSubjectKeyForQuestion(q) {
  const chId = topicToChapter[q.topic_id];
  const ch = chapterMap[chId];
  if (!ch) return 'other';
  const slug = ch.slug;
  if (slug === 'os') return 'os';
  if (slug === 'networks') return 'networks';
  if (slug === 'dbms') return 'dbms';
  if (slug === 'dsa') return 'dsa';
  if (slug === 'coa') return 'coa';
  if (slug === 'se-web') return 'se-web';
  if (['teaching-learning-process', 'blooms-taxonomy', 'teaching-methods', 'evaluation-assessment'].includes(slug)) return 'art-of-teaching';
  if (['gk-bihar', 'evs', 'math-aptitude', 'logical-reasoning'].includes(slug)) return 'other-skills';
  return 'other';
}

const counts = {};
questions.forEach(q => {
  const k = getSubjectKeyForQuestion(q);
  counts[k] = (counts[k] || 0) + 1;
});

console.log('Subject key counts:');
console.log(JSON.stringify(counts, null, 2));

