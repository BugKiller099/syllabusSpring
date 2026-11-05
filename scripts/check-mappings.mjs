import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

const topicsMatch = content.match(/export const INITIAL_TOPICS: Topic\[\] = (\[[\s\S]*?\]);/);
const subjectsMatch = content.match(/export const INITIAL_SUBJECTS: Subject\[\] = (\[[\s\S]*?\]);/);
const chaptersMatch = content.match(/export const INITIAL_CHAPTERS: Chapter\[\] = (\[[\s\S]*?\]);/);

const topics = JSON.parse(topicsMatch[1]);
const subjects = JSON.parse(subjectsMatch[1]);
const chapters = JSON.parse(chaptersMatch[1]);

const chapterMap = Object.fromEntries(chapters.map(c => [c.id, c]));
const subjectMap = Object.fromEntries(subjects.map(s => [s.id, s]));

console.log('--- SUBJECTS ---');
subjects.forEach(s => console.log(s.id, s.title, s.slug));

console.log('--- TOPICS TO SUBJECT ---');
topics.forEach(t => {
  const ch = chapterMap[t.chapter_id];
  const sub = ch ? subjectMap[ch.subject_id] : null;
  console.log(t.id, '->', t.title, '-> Subject:', sub?.title, sub?.slug);
});

