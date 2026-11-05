import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

const topicsMatch = content.match(/export const INITIAL_TOPICS: Topic\[\] = (\[[\s\S]*?\]);/);
const chaptersMatch = content.match(/export const INITIAL_CHAPTERS: Chapter\[\] = (\[[\s\S]*?\]);/);
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

const topics = JSON.parse(topicsMatch[1]);
const chapters = JSON.parse(chaptersMatch[1]);

const topicMap = Object.fromEntries(topics.map(t => [t.id, t]));
const chapterMap = Object.fromEntries(chapters.map(c => [c.id, c]));

const subjectCounts = {};
for (const q of questions) {
  const topic = topicMap[q.topic_id];
  const chapter = topic ? chapterMap[topic.chapter_id] : null;
  const chapterName = chapter ? chapter.name : 'Unknown';
  subjectCounts[chapterName] = (subjectCounts[chapterName] || 0) + 1;
}

console.log('Question distribution by Chapter (Subject):');
console.log(JSON.stringify(subjectCounts, null, 2));

