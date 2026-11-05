import { Question } from '@/types/database';
import { INITIAL_TOPICS, INITIAL_CHAPTERS } from './mockData';

export interface SubjectCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
}

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  {
    id: 'os',
    slug: 'os',
    title: 'Operating Systems',
    shortTitle: 'OS',
    description: 'Process management, CPU scheduling, deadlocks, virtual memory & paging',
    accentColor: '#fb7185',
  },
  {
    id: 'networks',
    slug: 'networks',
    title: 'Computer Networks',
    shortTitle: 'Networks',
    description: 'OSI/TCP-IP models, IP addressing, subnets, switching, transmission media & security',
    accentColor: '#38bdf8',
  },
  {
    id: 'dbms',
    slug: 'dbms',
    title: 'Database Management Systems',
    shortTitle: 'DBMS',
    description: 'Relational model, normalization (1NF-4NF), SQL joins, ACID transactions & keys',
    accentColor: '#818cf8',
  },
  {
    id: 'dsa',
    slug: 'dsa',
    title: 'Programming & Data Structures',
    shortTitle: 'C++ / DSA',
    description: 'C++ OOP, pointers, arrays, stacks, queues, linked lists, trees & binary search',
    accentColor: '#a855f7',
  },
  {
    id: 'coa',
    slug: 'coa',
    title: 'Computer Organization & Architecture',
    shortTitle: 'COA',
    description: 'Microprocessor 8085/8086, cache memory hierarchy, logic gates, PLA/PAL & ALU',
    accentColor: '#e879f9',
  },
  {
    id: 'se-web',
    slug: 'se-web',
    title: 'Software Engineering & Web Technologies',
    shortTitle: 'SE & Web',
    description: 'SDLC models, Agile/Scrum, testing types, HTML/CSS, JavaScript & client-server architecture',
    accentColor: '#34d399',
  },
  {
    id: 'art-of-teaching',
    slug: 'art-of-teaching',
    title: 'Art of Teaching (Pedagogy)',
    shortTitle: 'Pedagogy',
    description: 'Bloom taxonomy, teaching methods, microteaching cycle, lesson planning & CCE evaluation',
    accentColor: '#f43f5e',
  },
  {
    id: 'other-skills',
    slug: 'other-skills',
    title: 'Other Skills & General Aptitude',
    shortTitle: 'Other Skills',
    description: 'Bihar GK, environmental science, mathematical aptitude & logical reasoning',
    accentColor: '#f97316',
  },
];

// Pre-build O(1) lookup tables
const topicToChapterId: Record<string, string> = {};
INITIAL_TOPICS.forEach((t) => {
  topicToChapterId[t.id] = t.chapter_id;
});

const chapterIdToSlug: Record<string, string> = {};
INITIAL_CHAPTERS.forEach((c) => {
  chapterIdToSlug[c.id] = c.slug;
});

/**
 * Returns the exact subject category ID for any question.
 * Zero cross-subject leakage guarantee.
 */
export function getSubjectKeyForQuestion(q: Question): string {
  if (!q.topic_id) return 'other-skills';
  const chapterId = topicToChapterId[q.topic_id];
  if (!chapterId) return 'other-skills';
  const slug = chapterIdToSlug[chapterId];
  if (!slug) return 'other-skills';

  if (slug === 'os') return 'os';
  if (slug === 'networks') return 'networks';
  if (slug === 'dbms') return 'dbms';
  if (slug === 'dsa') return 'dsa';
  if (slug === 'coa') return 'coa';
  if (slug === 'se-web') return 'se-web';
  if (['teaching-learning-process', 'blooms-taxonomy', 'teaching-methods', 'evaluation-assessment'].includes(slug)) {
    return 'art-of-teaching';
  }
  if (['gk-bihar', 'evs', 'math-aptitude', 'logical-reasoning'].includes(slug)) {
    return 'other-skills';
  }
  return 'other-skills';
}

export function getSubjectTitleForQuestion(q: Question): string {
  const key = getSubjectKeyForQuestion(q);
  const found = SUBJECT_CATEGORIES.find((s) => s.id === key);
  return found ? found.title : 'General';
}

export interface OfficialYearPaper {
  id: string;
  year: number;
  shiftTitle: string;
  shortLabel: string;
  durationMinutes: number;
  questionCount: number;
  isAuthentic: boolean;
  statusBadge: string;
  filterShiftPattern: string;
  description: string;
}

export const OFFICIAL_YEAR_PAPERS: OfficialYearPaper[] = [
  {
    id: 'stet-2024-nov07-s1',
    year: 2024,
    shiftTitle: '2024 (07-Nov Shift 1)',
    shortLabel: '07-Nov S1',
    durationMinutes: 150,
    questionCount: 140,
    isAuthentic: true,
    statusBadge: 'BSEB Official CBT',
    filterShiftPattern: '07-Nov Shift 1',
    description: 'Official Bihar STET Paper II exam administered on 07 November 2024 (Shift 1). Complete 140 questions with official keys.',
  },
  {
    id: 'stet-2024-nov04-s2',
    year: 2024,
    shiftTitle: '2024 (04-Nov Shift 2)',
    shortLabel: '04-Nov S2',
    durationMinutes: 150,
    questionCount: 145,
    isAuthentic: true,
    statusBadge: 'BSEB Official CBT',
    filterShiftPattern: '04-Nov Shift 2',
    description: 'Official Bihar STET Paper II exam administered on 04 November 2024 (Shift 2). Verified 145 questions across CS & Pedagogy.',
  },
  {
    id: 'stet-2024-nov03-s2',
    year: 2024,
    shiftTitle: '2024 (03-Nov Shift 2)',
    shortLabel: '03-Nov S2',
    durationMinutes: 150,
    questionCount: 138,
    isAuthentic: true,
    statusBadge: 'BSEB Official CBT',
    filterShiftPattern: '03-Nov Shift 2',
    description: 'Official Bihar STET Paper II exam administered on 03 November 2024 (Shift 2). Comprehensive coverage of syllabus domains.',
  },
  {
    id: 'stet-2024-nov03-s1',
    year: 2024,
    shiftTitle: '2024 (03-Nov Shift 1)',
    shortLabel: '03-Nov S1',
    durationMinutes: 150,
    questionCount: 134,
    isAuthentic: true,
    statusBadge: 'BSEB Official CBT',
    filterShiftPattern: '03-Nov Shift 1',
    description: 'Official Bihar STET Paper II exam administered on 03 November 2024 (Shift 1). High-yield computer science and pedagogical items.',
  },
  {
    id: 'stet-2023-sep12-s1',
    year: 2023,
    shiftTitle: '2023 (12-Sep Shift 1)',
    shortLabel: '12-Sep S1',
    durationMinutes: 150,
    questionCount: 139,
    isAuthentic: true,
    statusBadge: 'BSEB Official CBT',
    filterShiftPattern: '12-Sep-2023',
    description: 'Official Bihar STET Paper II CBT administered on 12 September 2023 (Shift 1). 139 authentic previous year questions.',
  },
  {
    id: 'stet-2020-reexam',
    year: 2020,
    shiftTitle: '2020 Re-Exam Archive',
    shortLabel: '2020 Archive',
    durationMinutes: 150,
    questionCount: 150,
    isAuthentic: false,
    statusBadge: 'High-Yield Mock',
    filterShiftPattern: '2020',
    description: 'Reconstructed 150-question paper matching BSEB 2020 Re-examination CBT standard and question distribution.',
  },
  {
    id: 'stet-2019-shift2',
    year: 2019,
    shiftTitle: '2019 Shift 2 Archive',
    shortLabel: '2019 Shift 2',
    durationMinutes: 150,
    questionCount: 150,
    isAuthentic: false,
    statusBadge: 'High-Yield Mock',
    filterShiftPattern: '2019',
    description: 'Full 150-minute practice simulation covering BSEB STET 2019 Computer Science Paper II curriculum.',
  },
  {
    id: 'stet-2019-paper2',
    year: 2019,
    shiftTitle: '2019 Official Paper 2',
    shortLabel: '2019 Paper 2',
    durationMinutes: 150,
    questionCount: 150,
    isAuthentic: false,
    statusBadge: 'High-Yield Mock',
    filterShiftPattern: '2019',
    description: 'Standard 150-mark simulation divided into 100 CS core concepts and 50 Pedagogy & General Skills marks.',
  },
];
