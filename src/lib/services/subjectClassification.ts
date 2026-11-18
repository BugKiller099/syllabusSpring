import { Question } from '@/types/database';
import { INITIAL_TOPICS, INITIAL_CHAPTERS } from './mockData';
import { BPSC_TOPICS, BPSC_CHAPTERS } from './bpscTreData';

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

// Pre-build O(1) lookup tables (combining STET & BPSC)
const topicToChapterId: Record<string, string> = {};
[...INITIAL_TOPICS, ...BPSC_TOPICS].forEach((t) => {
  topicToChapterId[t.id] = t.chapter_id;
});

const chapterIdToSlug: Record<string, string> = {};
[...INITIAL_CHAPTERS, ...BPSC_CHAPTERS].forEach((c) => {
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

  if (slug === 'os' || slug === 'bpsc-operating-systems') return 'os';
  if (slug === 'networks' || slug === 'bpsc-computer-networks-security') return 'networks';
  if (slug === 'dbms' || slug === 'bpsc-dbms-sql') return 'dbms';
  if (
    slug === 'dsa' ||
    slug === 'bpsc-data-structures-algorithms' ||
    slug === 'bpsc-oop-cpp-python' ||
    slug === 'bpsc-emerging-trends-computing'
  )
    return 'dsa';
  if (slug === 'coa' || slug === 'bpsc-coa-digital-logic') return 'coa';
  if (slug === 'se-web' || slug === 'bpsc-software-eng-web') return 'se-web';
  if (['teaching-learning-process', 'blooms-taxonomy', 'teaching-methods', 'evaluation-assessment'].includes(slug)) {
    return 'art-of-teaching';
  }
  if (
    [
      'gk-bihar',
      'evs',
      'math-aptitude',
      'logical-reasoning',
      'bpsc-elementary-math-reasoning',
      'bpsc-general-science',
      'bpsc-national-movement-bihar-history',
      'bpsc-geography-environment',
      'bpsc-general-english',
      'bpsc-general-hindi',
    ].includes(slug)
  ) {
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
    id: 'bpsc-tre-3-full',
    year: 2024,
    shiftTitle: 'BPSC TRE 3.0 (22-Jul-2024 PGT 11–12)',
    shortLabel: 'TRE 3.0 (2024)',
    durationMinutes: 90,
    questionCount: 80,
    isAuthentic: true,
    statusBadge: 'BPSC 11–12 • 80 CS Qs',
    filterShiftPattern: 'TRE 3.0',
    description: 'All 80 authentic Core Computer Science questions (Q71–Q150, Set-E) from BPSC TRE 3.0 Higher Secondary (Classes 11–12) held on 22 July 2024 with 5-option format and Official Final Answer Key.',
  },
  {
    id: 'bpsc-tre-2-full',
    year: 2023,
    shiftTitle: 'BPSC TRE 2.0 (15-Dec-2023 PGT 11–12)',
    shortLabel: 'TRE 2.0 (2023)',
    durationMinutes: 90,
    questionCount: 80,
    isAuthentic: true,
    statusBadge: 'BPSC 11–12 • 80 CS Qs',
    filterShiftPattern: 'TRE 2.0',
    description: 'All 80 authentic Core Computer Science questions (Q71–Q150, Series-A) from BPSC TRE 2.0 Higher Secondary (Classes 11–12) held on 15 December 2023 with verified answer keys.',
  },
  {
    id: 'bpsc-tre-1-full',
    year: 2023,
    shiftTitle: 'BPSC TRE 1.0 (26-Aug-2023 PGT 11–12)',
    shortLabel: 'TRE 1.0 (2023)',
    durationMinutes: 90,
    questionCount: 80,
    isAuthentic: true,
    statusBadge: 'BPSC 11–12 • 80 CS Qs',
    filterShiftPattern: 'TRE 1.0',
    description: 'All 80 authentic Core Computer Science questions (Q41–Q120, Series-A) from BPSC TRE 1.0 Higher Secondary (Classes 11–12) held on 26 August 2023 with Official Final Answer Key.',
  },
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
