import {
  Exam,
  ExamPaper,
  Subject,
  Chapter,
  Topic,
  Question,
  RevisionNote,
  Test,
} from '@/types/database';
import { BPSC_240_PGT_CS_QUESTIONS } from './bpscTreQuestions';

// ============================================================================
// 1. BPSC TRE 4.0 EXAM DEFINITION
// ============================================================================
export const BPSC_EXAM: Exam = {
  id: 'bpsc-tre-4-0-pgt-cs',
  name: 'BPSC TRE 4.0 (Computer Science PGT)',
  slug: 'bpsc-tre-4-0',
  description:
    'Bihar Public Service Commission Teacher Recruitment Examination (TRE 4.0) for Higher Secondary (Classes 11–12) Computer Science teachers. 150 Marks, 3-Part pattern with signature 5-Option MCQs.',
  status: 'published',
  created_at: '2026-11-08T00:00:00.000Z',
  updated_at: '2026-11-08T00:00:00.000Z',
};

// ============================================================================
// 2. BPSC TRE 4.0 EXAM PAPERS
// ============================================================================
export const BPSC_PAPERS: ExamPaper[] = [
  {
    id: 'bpsc-tre-4-paper-p3',
    exam_id: 'bpsc-tre-4-0-pgt-cs',
    name: 'Higher Secondary (Classes 11–12) — PGT Computer Science',
    paper_code: 'BPSC-TRE-4-PGT-CS',
    total_marks: 150,
    duration_minutes: 150,
    question_count: 150,
    pattern_metadata: {
      sections: [
        {
          name: 'Part I: Language Qualifying (English 8 Qs + Hindi 22 Qs)',
          marks: 30,
          questions: 30,
        },
        {
          name: 'Part II: General Studies (Math, Science, History & Geography)',
          marks: 40,
          questions: 40,
        },
        {
          name: 'Part III: Core Computer Science (Senior Secondary / Post-Graduation)',
          marks: 80,
          questions: 80,
        },
      ],
      negative_marking: false,
      marks_per_question: 1,
    },
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
];

// ============================================================================
// 3. BPSC TRE 4.0 SUBJECTS (3 Distinct Parts)
// ============================================================================
export const BPSC_SUBJECTS: Subject[] = [
  {
    id: 'bpsc-sub-cs-core',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    name: 'Part III: Core Computer Science (80 Marks)',
    slug: 'bpsc-computer-science-core',
    description:
      'Discipline-specific Computer Science covering DBMS, DSA, Networks, C++/Python, OS, COA, SE, and Emerging AI/Cloud technologies (80 Questions).',
    sort_order: 1,
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-sub-general-studies',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    name: 'Part II: General Studies (40 Marks)',
    slug: 'bpsc-general-studies',
    description:
      'Elementary Mathematics, Mental Ability, General Science, Indian National Movement with Bihar focus, and Geography (40 Questions). Decisive merit component.',
    sort_order: 2,
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-sub-language',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    name: 'Part I: Language Qualifying (30 Marks)',
    slug: 'bpsc-language-qualifying',
    description:
      'English (8 Questions) and Hindi Language (22 Questions). Mandatory qualifying section requiring at least 30% marks (9/30) to qualify.',
    sort_order: 3,
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
];

// ============================================================================
// 4. BPSC TRE 4.0 CHAPTERS
// ============================================================================
export const BPSC_CHAPTERS: Chapter[] = [
  // --- Core Computer Science Chapters (Part III) ---
  {
    id: 'bpsc-chap-dbms',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Database Management Systems & SQL',
    slug: 'bpsc-dbms-sql',
    description:
      'Relational Algebra, SQL DDL/DML/DCL, Normalization (1NF through BCNF), Transaction Processing, ACID properties, and Concurrency Control.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-dsa',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Data Structures & Algorithms (DSA)',
    slug: 'bpsc-data-structures-algorithms',
    description:
      'Stacks, Queues, Linked Lists, Binary Search Trees, AVL Trees, Hashing, Graph Traversals (BFS/DFS), and Asymptotic Time Complexities.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-cn',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Computer Networks & Network Security',
    slug: 'bpsc-computer-networks-security',
    description:
      'OSI & TCP/IP Reference Models, IPv4/IPv6 Addressing, CIDR Subnetting, Routing Protocols, Sockets, and Cryptography/Firewalls.',
    sort_order: 3,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-prog',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Object-Oriented Programming (C++ & Python)',
    slug: 'bpsc-oop-cpp-python',
    description:
      'Classes, Inheritance, Polymorphism, Virtual Functions, Pointers, Memory Management, Python Built-in Types, and List Comprehensions.',
    sort_order: 4,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-os',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Operating Systems & Concurrency',
    slug: 'bpsc-operating-systems',
    description:
      'Process Management, CPU Scheduling Algorithms, Synchronization, Deadlocks, Virtual Memory Paging, TLB, Thrashing, and Disk Scheduling.',
    sort_order: 5,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-coa',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Computer Organization & Digital Logic (COA)',
    slug: 'bpsc-coa-digital-logic',
    description:
      'Boolean Algebra, K-Maps, Combinational & Sequential Circuits, Flip-Flops, Multiplexers, PLA, Booth’s Multiplier, and Cache Mapping.',
    sort_order: 6,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-se',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Software Engineering & Web Technologies',
    slug: 'bpsc-software-eng-web',
    description:
      'SDLC Lifecycle Models, Agile/Scrum, Software Testing, Cyclomatic Complexity, HTML5/CSS, JavaScript, and Web Architectures.',
    sort_order: 7,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-emerging',
    subject_id: 'bpsc-sub-cs-core',
    name: 'Emerging Trends: AI, Cloud Computing & IoT',
    slug: 'bpsc-emerging-trends-computing',
    description:
      'Supervised vs Unsupervised Machine Learning, Cloud Delivery Models (IaaS, PaaS, SaaS), IoT Protocols, and Cyber Ethics/IT Act 2000.',
    sort_order: 8,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // --- General Studies Chapters (Part II) ---
  {
    id: 'bpsc-chap-math',
    subject_id: 'bpsc-sub-general-studies',
    name: 'Elementary Mathematics & Mental Ability',
    slug: 'bpsc-elementary-math-reasoning',
    description:
      'Number Systems, Ratios, Percentages, Profit & Loss, Algebraic Expressions, Mensuration (Cylinders, Spheres), and Logical Reasoning.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-science',
    subject_id: 'bpsc-sub-general-studies',
    name: 'General Science (Physics, Chemistry & Biology)',
    slug: 'bpsc-general-science',
    description:
      'Electricity, Ohm’s Law, Resistance networks, Chemical Reactions, Cell Biology, Human Physiology, and Environmental Science.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-history',
    subject_id: 'bpsc-sub-general-studies',
    name: 'Indian National Movement & Bihar Heritage',
    slug: 'bpsc-national-movement-bihar-history',
    description:
      '1857 Revolt, Champaran Satyagraha, Quit India Movement, Role of Veer Kunwar Singh, Dr. Rajendra Prasad, and Modern Indian History.',
    sort_order: 3,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-geography',
    subject_id: 'bpsc-sub-general-studies',
    name: 'Indian Geography & Environment',
    slug: 'bpsc-geography-environment',
    description:
      'Physical Geography of India and Bihar, River Systems (Ganga, Son, Gandak), Climate, Soil, Natural Resources, and Ecology.',
    sort_order: 4,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // --- Language Qualifying Chapters (Part I) ---
  {
    id: 'bpsc-chap-english',
    subject_id: 'bpsc-sub-language',
    name: 'General English (8 Questions)',
    slug: 'bpsc-general-english',
    description:
      'Articles, Prepositions, Tenses, Vocabulary, Synonyms/Antonyms, and Reading Comprehension.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-chap-hindi',
    subject_id: 'bpsc-sub-language',
    name: 'General Hindi (22 Questions)',
    slug: 'bpsc-general-hindi',
    description:
      'Varna Vichar, Sandhi, Samas, Tatsam/Tadbhav, Paryayvachi/Vilom Shabd, Muhavare, and Hindi Vyakaran.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
];

// ============================================================================
// 5. BPSC TRE 4.0 TOPICS
// ============================================================================
export const BPSC_TOPICS: Topic[] = [
  // DBMS Topics
  {
    id: 'bpsc-top-relational-algebra',
    chapter_id: 'bpsc-chap-dbms',
    name: 'Relational Algebra & Tuple Calculus',
    slug: 'relational-algebra-tuple-calculus',
    description: 'Selection, Projection, Cartesian Product, Joins, and Division operators.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-normalization',
    chapter_id: 'bpsc-chap-dbms',
    name: 'Normalization (1NF, 2NF, 3NF, BCNF) & Dependencies',
    slug: 'normalization-functional-dependencies',
    description: 'Functional dependencies, Candidate keys, Lossless decomposition, and Dependency preservation.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-sql-queries',
    chapter_id: 'bpsc-chap-dbms',
    name: 'SQL Joins, Aggregate Functions & Subqueries',
    slug: 'sql-joins-aggregates-subqueries',
    description: 'INNER/OUTER Joins, GROUP BY, HAVING, and Correlated Subqueries.',
    sort_order: 3,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // DSA Topics
  {
    id: 'bpsc-top-trees-bst',
    chapter_id: 'bpsc-chap-dsa',
    name: 'Binary Search Trees & Tree Traversals',
    slug: 'binary-search-trees-traversals',
    description: 'Inorder, Preorder, Postorder reconstructions, BST properties, Catalan numbers, and AVL height balance.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-stacks-queues',
    chapter_id: 'bpsc-chap-dsa',
    name: 'Stacks, Queues & Expression Evaluation',
    slug: 'stacks-queues-expression-evaluation',
    description: 'Infix to Postfix conversion, Stack evaluation, Circular Queues, and Deque.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-asymptotics',
    chapter_id: 'bpsc-chap-dsa',
    name: 'Asymptotic Analysis & Sorting Algorithms',
    slug: 'asymptotic-analysis-sorting-algorithms',
    description: 'Big-O, Big-Omega, Theta bounds, Merge Sort, Quick Sort, and Binary Search analysis.',
    sort_order: 3,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // Computer Networks Topics
  {
    id: 'bpsc-top-osi-tcpip',
    chapter_id: 'bpsc-chap-cn',
    name: 'OSI Reference Model & TCP/IP Architecture',
    slug: 'osi-reference-model-tcpip',
    description: '7-Layer OSI functions, Encapsulation, TCP 3-way handshake, and Port vs Socket concepts.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-subnetting-cidr',
    chapter_id: 'bpsc-chap-cn',
    name: 'IPv4 Addressing, Subnetting & CIDR Calculation',
    slug: 'ipv4-addressing-subnetting-cidr',
    description: 'Classful addressing, Subnet masks, Host ranges, Broadcast addresses, and CIDR slash notation.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // Operating Systems Topics
  {
    id: 'bpsc-top-virtual-memory-paging',
    chapter_id: 'bpsc-chap-os',
    name: 'Virtual Memory, Paging, TLB & Thrashing',
    slug: 'virtual-memory-paging-tlb-thrashing',
    description: 'Page offset calculations, Page tables, TLB hits/misses, Inverted page tables, and Thrashing.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-disk-scheduling',
    chapter_id: 'bpsc-chap-os',
    name: 'Disk Scheduling Algorithms & Head Movements',
    slug: 'disk-scheduling-algorithms',
    description: 'FCFS, SSTF, SCAN, C-SCAN, LOOK, and Total Head Movement calculations.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // COA Topics
  {
    id: 'bpsc-top-digital-circuits',
    chapter_id: 'bpsc-chap-coa',
    name: 'Combinational Logic, Multiplexers & PLA',
    slug: 'combinational-logic-multiplexers-pla',
    description: 'Half-Adders, Full-Adders, Multiplexers, Decoders, Programmable Logic Arrays (PLA), and ROM.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-number-arithmetic',
    chapter_id: 'bpsc-chap-coa',
    name: 'Number Systems, Booth’s Algorithm & Error Codes',
    slug: 'number-systems-booths-algorithm-error-codes',
    description: 'Base conversions, Signed 2’s complement, Booth’s multiplication, BCD arithmetic, and CRC/Hamming codes.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // Programming & OOP Topics (C++ & Python)
  {
    id: 'bpsc-top-cpp-oop',
    chapter_id: 'bpsc-chap-prog',
    name: 'C++ Object-Oriented Programming, Pointers & Inheritance',
    slug: 'cpp-oop-pointers-inheritance',
    description: 'Classes, Objects, Constructors, Virtual Functions, Scope Resolution, Templates, and Memory Management.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-python-programming',
    chapter_id: 'bpsc-chap-prog',
    name: 'Python Data Structures, Slicing & Standard Libraries',
    slug: 'python-data-structures-slicing',
    description: 'Lists, Tuples, Dictionaries, Comprehensions, File I/O, and Pandas/NumPy fundamentals.',
    sort_order: 2,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },

  // Software Engineering & Web Topics
  {
    id: 'bpsc-top-se-web',
    chapter_id: 'bpsc-chap-se',
    name: 'SDLC Models, Software Testing & Web Technologies',
    slug: 'sdlc-testing-web-technologies',
    description: 'Waterfall, Agile, Black-Box/White-Box Testing, Cohesion/Coupling, HTML5, CSS, and JavaScript.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },

  // Emerging Trends Topics
  {
    id: 'bpsc-top-ai-ml',
    chapter_id: 'bpsc-chap-emerging',
    name: 'Artificial Intelligence & Machine Learning Paradigms',
    slug: 'ai-machine-learning-paradigms',
    description: 'Supervised vs Unsupervised learning, Decision Trees, K-Means Clustering, and Neural Networks.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },

  // General Studies Topics
  {
    id: 'bpsc-top-math-arithmetic',
    chapter_id: 'bpsc-chap-math',
    name: 'Ratios, Proportions, Profit-Loss & Algebra',
    slug: 'math-ratios-profit-loss-algebra',
    description: 'Inverse proportion, Percentages, Discount calculations, Exponents, and Mensuration.',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-top-physics-circuits',
    chapter_id: 'bpsc-chap-science',
    name: 'Electric Current, Resistance & Power',
    slug: 'physics-circuits-resistance-power',
    description: 'Ohm’s law, Series and parallel resistor networks, Power dissipation ($P = I^2R = V^2/R$).',
    sort_order: 1,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
];

// ============================================================================
// 6. AUTHENTIC 5-OPTION BPSC CLASS 11-12 (PGT) CS QUESTIONS (240 VERIFIED PYQs)
// ============================================================================
// Curated KaTeX step-by-step proofs overlaid onto high-yield TRE 3.0 items
const CURATED_EXPLANATIONS: Record<string, string> = {
  'bpsc-q-tre3-74':
    '**Official BPSC Final Key: (C) 16**\n\nFor any logic gate with $n$ binary inputs, the total number of distinct input combinations (words/rows) in its truth table is:\n$$2^n$$\nFor $n = 4$ inputs: $2^4 = 16$ rows.',
  'bpsc-q-tre3-78':
    '**Official BPSC Final Key: (D) More than one of the above**\n\nPROM (Programmable ROM), EPROM (Erasable Programmable ROM), and MROM (Masked ROM) are all valid types of Read-Only Memory. Because multiple options are correct, BPSC requires selecting **Option (D)**.',
  'bpsc-q-tre3-84':
    '**Official BPSC Final Key: (E) None of the above**\n\nBinary Coded Decimal (BCD) represents decimal digits $0$ through $9$ using 4 bits ($0000_2$ to $1001_2$). The maximum single digit in BCD is **$9$**, which is not among (A) 2, (B) 10, or (C) 15 — triggering **Option (E)**.',
  'bpsc-q-tre3-97':
    '**Official BPSC Final Key: (C) 14**\n\nThe number of structurally distinct Binary Search Trees (BSTs) possible with $n$ distinct keys is given by the $n$-th **Catalan Number**:\n$$C_n = \\frac{1}{n+1}\\binom{2n}{n} = \\frac{(2n)!}{(n+1)!n!}$$\nFor $n = 4$: $C_4 = \\frac{8!}{5!4!} = 14$.',
  'bpsc-q-tre3-147':
    '**Official BPSC Final Key: (A) Decision Tree**\n\n- **Decision Tree:** Supervised Learning (uses labeled training data).\n- **K-Means Clustering:** Unsupervised Learning (discovers unlabeled clusters).\n- **Reinforcement Learning:** Agent-environment reward maximization.',
};

export const BPSC_QUESTIONS: Question[] = BPSC_240_PGT_CS_QUESTIONS.map((q) => {
  const richContent = CURATED_EXPLANATIONS[q.id];
  if (!richContent || !q.explanation) return q;
  return {
    ...q,
    explanation: {
      ...q.explanation,
      content: richContent,
    },
  };
});

// ============================================================================
// 7. BPSC TESTS (Official Class 11-12 PGT Core CS Shift Papers — 240 Qs Total)
// ============================================================================
export const BPSC_TESTS: Test[] = [
  {
    id: 'bpsc-tre-3-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 3.0 (22-Jul-2024) Class 11–12 PGT Computer Science (80 Qs)',
    description:
      'Complete authentic 80 Core Computer Science questions (Q71–Q150, Set-E) from BPSC TRE 3.0 Higher Secondary (11–12) held on 22 July 2024 with 5-option format and Official Final Answer Key.',
    test_type: 'full_length',
    duration_minutes: 90,
    total_marks: 80,
    question_count: 80,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },
  {
    id: 'bpsc-tre-2-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 2.0 (15-Dec-2023) Class 11–12 PGT Computer Science (80 Qs)',
    description:
      'Complete authentic 80 Core Computer Science questions (Q71–Q150, Series-A) from BPSC TRE 2.0 Higher Secondary (11–12) held on 15 December 2023 with verified 5-option keys.',
    test_type: 'full_length',
    duration_minutes: 90,
    total_marks: 80,
    question_count: 80,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },
  {
    id: 'bpsc-tre-1-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 1.0 (26-Aug-2023) Class 11–12 PGT Computer Science (80 Qs)',
    description:
      'Complete authentic 80 Core Computer Science questions (Q41–Q120, Series-A) from BPSC TRE 1.0 Higher Secondary (11–12) held on 26 August 2023 with Official Final Answer Key.',
    test_type: 'full_length',
    duration_minutes: 90,
    total_marks: 80,
    question_count: 80,
    status: 'published',
    created_at: '2026-11-18T00:00:00.000Z',
    updated_at: '2026-11-18T00:00:00.000Z',
  },
];

// ============================================================================
// 8. BPSC HIGH-YIELD REVISION NOTES
// ============================================================================
export const BPSC_NOTES: RevisionNote[] = [
  {
    id: 'note-bpsc-5-options',
    topic_id: 'bpsc-top-trees-bst',
    title: 'BPSC 5-Option Architecture & Elimination Strategy Guide',
    content: `## Navigating BPSC's 5-Option MCQ Architecture

Unlike conventional national examinations that present 4 independent choices (A, B, C, D), BPSC uses its signature 5-choice pattern:
- **(A)** First plausible proposition
- **(B)** Second plausible proposition
- **(C)** Third plausible proposition
- **(D)** *More than one of the above* (*उपर्युक्त में से एक से अधिक*)
- **(E)** *None of the above* (*उपर्युक्त में से कोई नहीं*)

---

### 1. The Death of Conventional Elimination
In standard 4-option tests, ruling out two options increases guessing odds to 50%. In BPSC:
1. **Option (D) Trap:** If you discover that two options are correct, **Option (D)** is immediately the correct key! You do not need to check if all three are correct.
2. **Option (E) Trap:** If a question asks for a formula, exact number, or code output and every offered number is off by even 1, **Option (E)** is the answer!
3. **Rigorous Comprehensiveness:** Never stop reading at Option (A) even if Option (A) looks completely correct. You must verify Options (B) and (C) to ensure Option (D) does not supersede it!

---

### 2. Empirical Statistics Across TRE 1.0, 2.0, & 3.0
| Choice Key | Average Frequency | Typical Question Patterns |
| :---: | :---: | :--- |
| **(A), (B), (C)** | ~70–75% | Standard single-answer concepts, theoretical definitions, single outputs. |
| **(D)** | ~14–18% | Multiple properties (e.g. types of ROM, error detection codes, file operations). |
| **(E)** | ~10–12% | Numerical calculations with off-by-one foils, invalid ranges (e.g. maximum BCD digit), edge-case syntax failures. |
`,
    version: 1,
    status: 'published',
    generation_method: 'editorial_synthesis',
    created_by: null,
    reviewed_by: 'BPSC Editorial Team',
    approved_at: '2026-11-08T00:00:00.000Z',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'note-bpsc-formula-cheatsheet',
    topic_id: 'bpsc-top-virtual-memory-paging',
    title: 'High-Yield Memory, Paging & Disk Calculations Master Guide',
    content: `## High-Yield Mathematical Formulas for BPSC TRE CS

### 1. Virtual Memory & Paging Calculations
- **Page Offset Bits:**
  $$d = \\log_2(\\text{Page Size})$$
- **Number of Pages in Virtual Address Space:**
  $$\\text{Pages} = \\frac{\\text{Virtual Address Space Size}}{\\text{Page Size}}$$
- **Number of Frames in Physical Memory:**
  $$\\text{Frames} = \\frac{\\text{Physical Memory Size}}{\\text{Frame Size (Page Size)}}$$
- **Page Table Size:**
  $$\\text{Page Table Size} = \\text{Number of Pages} \\times \\text{Page Table Entry (PTE) Size}$$

---

### 2. Catalan Numbers & Tree Counts
The number of structurally unique Binary Search Trees (BST) on $n$ distinct keys:
$$C_n = \\frac{1}{n+1} \\binom{2n}{n} = \\frac{(2n)!}{(n+1)! \\cdot n!}$$

| Keys ($n$) | Unique BSTs ($C_n$) | Binary Trees with Unlabeled Nodes |
| :---: | :---: | :---: |
| 1 | 1 | 1 |
| 2 | 2 | 2 |
| 3 | 5 | 5 |
| 4 | **14** (BPSC TRE 3.0 Q97) | 14 |
| 5 | **42** | 42 |

If keys are labeled, total Binary Trees $= C_n \\times n!$.

---

### 3. Disk Scheduling Head Movement Formulas
- **FCFS:** Sequential absolute differences: $\\sum |\\text{req}_i - \\text{req}_{i-1}|$.
- **SSTF:** Greedy choice of minimal seek time from current position (susceptible to starvation).
- **SCAN (Elevator):** Moves in one direction to end of disk, reverses and services opposite requests.
`,
    version: 1,
    status: 'published',
    generation_method: 'editorial_synthesis',
    created_by: null,
    reviewed_by: 'BPSC Editorial Team',
    approved_at: '2026-11-08T00:00:00.000Z',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
];
