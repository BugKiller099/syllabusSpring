import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

const topicsMatch = content.match(/export const INITIAL_TOPICS: Topic\[\] = (\[[\s\S]*?\]);/);
const chaptersMatch = content.match(/export const INITIAL_CHAPTERS: Chapter\[\] = (\[[\s\S]*?\]);/);
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

const topics = JSON.parse(topicsMatch[1]);
const chapters = JSON.parse(chaptersMatch[1]);

const topicToChapter = Object.fromEntries(topics.map(t => [t.id, t.chapter_id]));
const chapterMap = Object.fromEntries(chapters.map(c => [c.id, c]));

let unmapped = 0;
for (const q of questions) {
  const chId = topicToChapter[q.topic_id];
  const ch = chapterMap[chId];
  if (!ch) {
    unmapped++;
    console.log('Unmapped question:', q.id, q.topic_id);
  }
}

console.log('Total unmapped questions:', unmapped, 'out of', questions.length);

