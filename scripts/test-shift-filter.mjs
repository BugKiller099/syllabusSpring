import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');
const questions = JSON.parse(content.slice(content.indexOf('export const INITIAL_QUESTIONS: Question[] = ') + 45, content.indexOf('export const INITIAL_TESTS: Test[] = ')).trim().replace(/;$/, ''));

function getShiftQuestions(shiftKey) {
  if (shiftKey === 'stet-2024-nov07-s1') {
    return questions.filter(q => q.source?.source_title?.includes('07-Nov Shift 1'));
  }
  if (shiftKey === 'stet-2024-nov04-s2') {
    return questions.filter(q => q.source?.source_title?.includes('04-Nov Shift 2'));
  }
  if (shiftKey === 'stet-2024-nov03-s2') {
    return questions.filter(q => q.source?.source_title?.includes('03-Nov Shift 2'));
  }
  if (shiftKey === 'stet-2024-nov03-s1') {
    return questions.filter(q => q.source?.source_title?.includes('03-Nov Shift 1'));
  }
  if (shiftKey === 'stet-2023-sep12-s1') {
    return questions.filter(q => q.source?.source_title?.includes('12-Sep-2023'));
  }
  return questions.slice(0, 150);
}

['stet-2024-nov07-s1', 'stet-2024-nov04-s2', 'stet-2024-nov03-s2', 'stet-2024-nov03-s1', 'stet-2023-sep12-s1'].forEach(id => {
  const qs = getShiftQuestions(id);
  console.log(id, '->', qs.length, 'questions');
});

