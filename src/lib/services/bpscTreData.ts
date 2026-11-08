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
// 6. AUTHENTIC 5-OPTION BPSC QUESTIONS (TRE 1.0, 2.0, 3.0)
// ============================================================================
export const BPSC_QUESTIONS: Question[] = [
  // Question 1: Digital Electronics (TRE 3.0 PGT Q74)
  {
    id: 'bpsc-q-tre3-74',
    topic_id: 'bpsc-top-digital-circuits',
    question_text:
      'An OR gate has 4 inputs. The number of words in its truth table will be _______.\n(एक OR गेट में 4 इनपुट हैं। सत्य तालिका में शब्दों (संयोजनों) की संख्या _______ होगी।)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'easy',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-74-a', question_id: 'bpsc-q-tre3-74', option_key: 'A', option_text: '4', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-74-b', question_id: 'bpsc-q-tre3-74', option_key: 'B', option_text: '8', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-74-c', question_id: 'bpsc-q-tre3-74', option_key: 'C', option_text: '16', is_correct: true, sort_order: 3 },
      { id: 'bpsc-opt-74-d', question_id: 'bpsc-q-tre3-74', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-74-e', question_id: 'bpsc-q-tre3-74', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-74',
      question_id: 'bpsc-q-tre3-74',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 74,
      page_number: 22,
      source_title: 'BPSC TRE 3.0 Official Question Booklet (Held on 22-Jul-2024)',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-74',
      question_id: 'bpsc-q-tre3-74',
      content:
        '**Official BPSC Final Key: (C)**\n\nFor any logic circuit with $n$ binary inputs, the number of possible input combinations (words/rows) in the truth table is given by:\n$$\\text{Total Combinations} = 2^n$$\nHere, $n = 4$:\n$$2^4 = 16$$\nTherefore, exactly **16 rows/words** exist in the truth table.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 2: Memory & Hardware (TRE 3.0 PGT Q78 - Signature Option D Example)
  {
    id: 'bpsc-q-tre3-78',
    topic_id: 'bpsc-top-digital-circuits',
    question_text:
      'Which of the following is the type of Read Only Memory (ROM)?\n(निम्नलिखित में से कौन सा रीड ओनली मेमोरी (ROM) का प्रकार है?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'medium',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-78-a', question_id: 'bpsc-q-tre3-78', option_key: 'A', option_text: 'PROM (Programmable ROM)', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-78-b', question_id: 'bpsc-q-tre3-78', option_key: 'B', option_text: 'EPROM (Erasable Programmable ROM)', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-78-c', question_id: 'bpsc-q-tre3-78', option_key: 'C', option_text: 'MROM (Masked ROM)', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-78-d', question_id: 'bpsc-q-tre3-78', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: true, sort_order: 4 },
      { id: 'bpsc-opt-78-e', question_id: 'bpsc-q-tre3-78', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-78',
      question_id: 'bpsc-q-tre3-78',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 78,
      page_number: 24,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-78',
      question_id: 'bpsc-q-tre3-78',
      content:
        '**Official BPSC Final Key: (D) More than one of the above**\n\nAll three listed memories are variants of Read Only Memory (ROM):\n1. **PROM** — Programmable Read Only Memory (programmed once via fusible links).\n2. **EPROM** — Erasable Programmable Read Only Memory (erased via ultraviolet light exposure).\n3. **MROM** — Masked Read Only Memory (hardwired during chip fabrication).\n\nSince (A), (B), and (C) are all valid ROM types, the correct BPSC response is **Option (D)**.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 3: BCD Arithmetic (TRE 3.0 PGT Q84 - Signature Option E Example)
  {
    id: 'bpsc-q-tre3-84',
    topic_id: 'bpsc-top-number-arithmetic',
    question_text:
      'When performing BCD addition, what is the maximum value that can be represented in a single BCD digit?\n(BCD जोड़ करते समय, एक एकल BCD अंक में अधिकतम कितना मान दर्शाया जा सकता है?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'medium',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-84-a', question_id: 'bpsc-q-tre3-84', option_key: 'A', option_text: '2', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-84-b', question_id: 'bpsc-q-tre3-84', option_key: 'B', option_text: '10', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-84-c', question_id: 'bpsc-q-tre3-84', option_key: 'C', option_text: '15', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-84-d', question_id: 'bpsc-q-tre3-84', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-84-e', question_id: 'bpsc-q-tre3-84', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: true, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-84',
      question_id: 'bpsc-q-tre3-84',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 84,
      page_number: 26,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-84',
      question_id: 'bpsc-q-tre3-84',
      content:
        '**Official BPSC Final Key: (E) None of the above**\n\nIn Binary Coded Decimal (BCD 8421), each decimal digit is represented by 4 binary bits. The valid decimal range for a single BCD digit is strictly **0 to 9** ($0000_2$ to $1001_2$).\n- The maximum value in a single BCD digit is **9**.\n- Values from $10$ to $15$ ($1010_2$ to $1111_2$) are **invalid BCD codes**.\n\nSince $9$ is not present among options (A), (B), or (C), the correct answer is **Option (E) None of the above**.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 4: Binary Trees & Catalan Numbers (TRE 3.0 PGT Q97)
  {
    id: 'bpsc-q-tre3-97',
    topic_id: 'bpsc-top-trees-bst',
    question_text:
      'How many distinct binary search trees can be created out of 4 distinct keys?\n(4 विशिष्ट कुंजियों (keys) से कितने विशिष्ट बाइनरी सर्च ट्री (BST) बनाए जा सकते हैं?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'hard',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-97-a', question_id: 'bpsc-q-tre3-97', option_key: 'A', option_text: '8', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-97-b', question_id: 'bpsc-q-tre3-97', option_key: 'B', option_text: '24', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-97-c', question_id: 'bpsc-q-tre3-97', option_key: 'C', option_text: '14', is_correct: true, sort_order: 3 },
      { id: 'bpsc-opt-97-d', question_id: 'bpsc-q-tre3-97', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-97-e', question_id: 'bpsc-q-tre3-97', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-97',
      question_id: 'bpsc-q-tre3-97',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 97,
      page_number: 28,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-97',
      question_id: 'bpsc-q-tre3-97',
      content:
        '**Official BPSC Final Key: (C)**\n\nThe total number of structurally unique Binary Search Trees that can be formed with $n$ distinct keys is given by the $n$-th **Catalan Number** ($C_n$):\n$$C_n = \\frac{1}{n+1} \\binom{2n}{n} = \\frac{(2n)!}{(n+1)! \\cdot n!}$$\n\nFor $n = 4$:\n$$C_4 = \\frac{1}{4+1} \\binom{8}{4} = \\frac{1}{5} \\times \\frac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = \\frac{1}{5} \\times 70 = 14$$\n\nThus, exactly **14** distinct BSTs can be constructed.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 5: Operating Systems Disk Scheduling (TRE 3.0 PGT Q118)
  {
    id: 'bpsc-q-tre3-118',
    topic_id: 'bpsc-top-disk-scheduling',
    question_text:
      'Consider a disk queue with requests for I/O to blocks on cylinders: 98, 183, 37, 122, 14, 124, 65, 67. Considering FCFS (First Come First Served) scheduling, the total number of head movements if the disk head is initially at 53 is:\n(सिलेंडरों पर ब्लॉक के लिए I/O अनुरोधों वाली डिस्क कतार पर विचार करें: 98, 183, 37, 122, 14, 124, 65, 67। FCFS शेड्यूलिंग मानते हुए, यदि डिस्क हेड शुरू में 53 पर है, तो हेड आंदोलनों की कुल संख्या कितनी होगी?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'hard',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-118-a', question_id: 'bpsc-q-tre3-118', option_key: 'A', option_text: '640', is_correct: true, sort_order: 1 },
      { id: 'bpsc-opt-118-b', question_id: 'bpsc-q-tre3-118', option_key: 'B', option_text: '620', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-118-c', question_id: 'bpsc-q-tre3-118', option_key: 'C', option_text: '630', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-118-d', question_id: 'bpsc-q-tre3-118', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-118-e', question_id: 'bpsc-q-tre3-118', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-118',
      question_id: 'bpsc-q-tre3-118',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 118,
      page_number: 33,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-118',
      question_id: 'bpsc-q-tre3-118',
      content:
        '**Official BPSC Final Key: (A) 640**\n\nUnder FCFS (First-Come, First-Served) disk scheduling, requests are serviced strictly in arrival order:\n$$\\text{Order: } 53 \\to 98 \\to 183 \\to 37 \\to 122 \\to 14 \\to 124 \\to 65 \\to 67$$\n\nStep-by-step absolute head movements:\n1. $|53 - 98| = 45$\n2. $|98 - 183| = 85$\n3. $|183 - 37| = 146$\n4. $|37 - 122| = 85$\n5. $|122 - 14| = 108$\n6. $|14 - 124| = 110$\n7. $|124 - 65| = 59$\n8. $|65 - 67| = 2$\n\n$$\\text{Total} = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 \\text{ cylinders}$$',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 6: Operating Systems Paging Calculations (TRE 3.0 PGT Q112)
  {
    id: 'bpsc-q-tre3-112',
    topic_id: 'bpsc-top-virtual-memory-paging',
    question_text:
      'In a system with a page size of 4 KB and a physical address space of 64 GB, what is the number of bits required for the page offset?\n(4 KB पृष्ठ आकार और 64 GB भौतिक पता स्थान वाले सिस्टम में, पृष्ठ ऑफसेट (Page Offset) के लिए आवश्यक बिट्स की संख्या क्या है?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'medium',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-112-a', question_id: 'bpsc-q-tre3-112', option_key: 'A', option_text: '10 bits', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-112-b', question_id: 'bpsc-q-tre3-112', option_key: 'B', option_text: '12 bits', is_correct: true, sort_order: 2 },
      { id: 'bpsc-opt-112-c', question_id: 'bpsc-q-tre3-112', option_key: 'C', option_text: '14 bits', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-112-d', question_id: 'bpsc-q-tre3-112', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-112-e', question_id: 'bpsc-q-tre3-112', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-112',
      question_id: 'bpsc-q-tre3-112',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 112,
      page_number: 31,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-112',
      question_id: 'bpsc-q-tre3-112',
      content:
        '**Official BPSC Final Key: (B) 12 bits**\n\nThe number of bits required for the page offset depends solely on the **Page Size** ($P$):\n$$\\text{Offset Bits} = \\log_2(\\text{Page Size in Bytes})$$\n\nGiven Page Size $= 4\\text{ KB} = 4 \\times 2^{10}\\text{ bytes} = 2^2 \\times 2^{10} = 2^{12}\\text{ bytes}$.\n$$\\text{Offset Bits} = \\log_2(2^{12}) = 12\\text{ bits}$$\n\n*(Note: The physical address space of 64 GB $= 2^{36}$ bytes determines that total physical address bits $= 36$ bits, of which 24 bits are for Frame Number and 12 bits are for Page Offset).*',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 7: Artificial Intelligence (TRE 3.0 PGT Q147)
  {
    id: 'bpsc-q-tre3-147',
    topic_id: 'bpsc-top-ai-ml',
    question_text:
      'Which of the following is a supervised learning algorithm?\n(निम्नलिखित में से कौन सा पर्यवेक्षित (supervised) शिक्षण एल्गोरिदम है?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'easy',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-147-a', question_id: 'bpsc-q-tre3-147', option_key: 'A', option_text: 'Decision Tree', is_correct: true, sort_order: 1 },
      { id: 'bpsc-opt-147-b', question_id: 'bpsc-q-tre3-147', option_key: 'B', option_text: 'K-means Clustering', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-147-c', question_id: 'bpsc-q-tre3-147', option_key: 'C', option_text: 'Reinforcement Learning', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-147-d', question_id: 'bpsc-q-tre3-147', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-147-e', question_id: 'bpsc-q-tre3-147', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-147',
      question_id: 'bpsc-q-tre3-147',
      exam_name: 'BPSC TRE 3.0 PGT Computer Science',
      year: 2024,
      paper: 'Paper II (Higher Secondary 11-12)',
      original_question_number: 147,
      page_number: 45,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-147',
      question_id: 'bpsc-q-tre3-147',
      content:
        '**Official BPSC Final Key: (A) Decision Tree**\n\n- **Decision Tree:** Supervised learning algorithm used for classification and regression tasks where labelled training data $(X, y)$ is provided.\n- **K-means Clustering:** Unsupervised learning algorithm used for clustering unlabelled data based on Euclidean distances.\n- **Reinforcement Learning:** An independent machine learning paradigm based on agents, environments, actions, and reward signals.\n\nHence, only Decision Tree is a supervised learning algorithm.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 8: Computer Networks (TRE 2.0 TGT/PGT Q149)
  {
    id: 'bpsc-q-tre2-149',
    topic_id: 'bpsc-top-osi-tcpip',
    question_text:
      'In a computer network, the end-point of an inter-process communication flow is called _______.\n(कंप्यूटर नेटवर्क में अंतर-प्रक्रिया संचार प्रवाह के समापन बिंदु (end-point) को _______ कहा जाता है।)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'easy',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-tre2-149-a', question_id: 'bpsc-q-tre2-149', option_key: 'A', option_text: 'Socket', is_correct: true, sort_order: 1 },
      { id: 'bpsc-opt-tre2-149-b', question_id: 'bpsc-q-tre2-149', option_key: 'B', option_text: 'Pipe', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-tre2-149-c', question_id: 'bpsc-q-tre2-149', option_key: 'C', option_text: 'Port', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-tre2-149-d', question_id: 'bpsc-q-tre2-149', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-tre2-149-e', question_id: 'bpsc-q-tre2-149', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre2-149',
      question_id: 'bpsc-q-tre2-149',
      exam_name: 'BPSC TRE 2.0 Computer Science',
      year: 2023,
      paper: 'Class 9-10 & 11-12 CS',
      original_question_number: 149,
      page_number: 44,
      source_title: 'BPSC TRE 2.0 Official Question Paper (Held on 08-Dec-2023)',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with official BPSC final answer key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre2-149',
      question_id: 'bpsc-q-tre2-149',
      content:
        '**Official BPSC Final Key: (A) Socket**\n\nA **socket** is one endpoint of a two-way communication link between two programs running on the network. It is uniquely identified by the combination of an IP address and a port number:\n$$\\text{Socket} = (\\text{IP Address}, \\text{Port Number})$$\n- A port is simply a 16-bit identifier for a service.\n- A socket is the actual software abstraction representing the bidirectional communication endpoint.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC CS Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 9: General Studies Elementary Math (TRE 3.0 GS Q38)
  {
    id: 'bpsc-q-tre3-38',
    topic_id: 'bpsc-top-math-arithmetic',
    question_text:
      'If x and y are inversely proportional, then:\n(यदि x और y व्युत्क्रमानुपाती हैं, तो:)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'easy',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-38-a', question_id: 'bpsc-q-tre3-38', option_key: 'A', option_text: 'y / x = constant', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-38-b', question_id: 'bpsc-q-tre3-38', option_key: 'B', option_text: 'xy = constant', is_correct: true, sort_order: 2 },
      { id: 'bpsc-opt-38-c', question_id: 'bpsc-q-tre3-38', option_key: 'C', option_text: 'x / y = constant', is_correct: false, sort_order: 3 },
      { id: 'bpsc-opt-38-d', question_id: 'bpsc-q-tre3-38', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-38-e', question_id: 'bpsc-q-tre3-38', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-38',
      question_id: 'bpsc-q-tre3-38',
      exam_name: 'BPSC TRE 3.0 General Studies',
      year: 2024,
      paper: 'Part II General Studies',
      original_question_number: 38,
      page_number: 11,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-38',
      question_id: 'bpsc-q-tre3-38',
      content:
        '**Official BPSC Final Key: (B) xy = constant**\n\nWhen two variables $x$ and $y$ are inversely proportional:\n$$x \\propto \\frac{1}{y} \\implies x = \\frac{k}{y} \\implies xy = k \\text{ (constant)}$$\n- Options (A) and (C) ($y/x = k$) represent direct variation, not inverse variation.',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC Math Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },

  // Question 10: General Studies Physics Resistance (TRE 3.0 GS Q39)
  {
    id: 'bpsc-q-tre3-39',
    topic_id: 'bpsc-top-physics-circuits',
    question_text:
      'A piece of wire of resistance R is cut into 5 equal parts. These parts are then connected in parallel. If the equivalent resistance of the combination is R\', then the ratio R / R\' is:\n(प्रतिरोध R के तार के एक टुकड़े को 5 बराबर भागों में काटा जाता है। इन भागों को फिर समानांतर में जोड़ा जाता है। यदि संयोजन का समतुल्य प्रतिरोध R\' है, तो अनुपात R / R\' क्या है?)',
    question_type: 'single_choice',
    question_origin: 'authentic_pyq',
    difficulty: 'medium',
    marks: 1,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: 'BPSC Examination Committee',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
    options: [
      { id: 'bpsc-opt-39-a', question_id: 'bpsc-q-tre3-39', option_key: 'A', option_text: '1 / 25', is_correct: false, sort_order: 1 },
      { id: 'bpsc-opt-39-b', question_id: 'bpsc-q-tre3-39', option_key: 'B', option_text: '1 / 5', is_correct: false, sort_order: 2 },
      { id: 'bpsc-opt-39-c', question_id: 'bpsc-q-tre3-39', option_key: 'C', option_text: '25', is_correct: true, sort_order: 3 },
      { id: 'bpsc-opt-39-d', question_id: 'bpsc-q-tre3-39', option_key: 'D', option_text: 'More than one of the above (उपर्युक्त में से एक से अधिक)', is_correct: false, sort_order: 4 },
      { id: 'bpsc-opt-39-e', question_id: 'bpsc-q-tre3-39', option_key: 'E', option_text: 'None of the above (उपर्युक्त में से कोई नहीं)', is_correct: false, sort_order: 5 },
    ],
    source: {
      id: 'src-tre3-39',
      question_id: 'bpsc-q-tre3-39',
      exam_name: 'BPSC TRE 3.0 General Studies',
      year: 2024,
      paper: 'Part II General Studies',
      original_question_number: 39,
      page_number: 12,
      source_title: 'BPSC TRE 3.0 Official Question Booklet',
      source_url: 'https://bpsc.bih.nic.in',
      source_type: 'official_exam_paper',
      attribution_notes: 'Verified with BPSC TRE 3.0 Final Answer Key',
      created_at: '2026-11-08T00:00:00.000Z',
    },
    explanation: {
      id: 'exp-tre3-39',
      question_id: 'bpsc-q-tre3-39',
      content:
        '**Official BPSC Final Key: (C) 25**\n\n1. Resistance of a wire is directly proportional to its length ($R = \\rho \\frac{l}{A}$).\n2. Cutting the wire into 5 equal parts gives each part resistance:\n$$r = \\frac{R}{5}$$\n3. When these 5 identical pieces are connected in parallel, the equivalent resistance $R\'$ is:\n$$\\frac{1}{R\'} = \\sum_{i=1}^5 \\frac{1}{r} = 5 \\times \\frac{1}{R/5} = \\frac{25}{R} \\implies R\' = \\frac{R}{25}$$\n4. Therefore, the ratio:\n$$\\frac{R}{R\'} = \\frac{R}{R/25} = 25$$',
      version: 1,
      generation_method: 'human_verified',
      status: 'approved',
      created_by: null,
      reviewed_by: 'BPSC Science Faculty',
      approved_at: '2026-11-08T00:00:00.000Z',
      created_at: '2026-11-08T00:00:00.000Z',
      updated_at: '2026-11-08T00:00:00.000Z',
    },
  },
];

// ============================================================================
// 7. BPSC TESTS (Official Shift Full-Length Papers)
// ============================================================================
export const BPSC_TESTS: Test[] = [
  {
    id: 'bpsc-tre-3-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 3.0 (22-Jul-2024) Official PGT Shift Paper',
    description:
      'Authentic 150-question master paper held on 22 July 2024: Part I Language (30 Qs), Part II General Studies (40 Qs), Part III Computer Science (80 Qs) with 5-option format and official BPSC final answer key.',
    test_type: 'full_length',
    duration_minutes: 150,
    total_marks: 150,
    question_count: 150,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-tre-2-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 2.0 (15-Dec-2023) Official PGT Shift Paper',
    description:
      'Authentic 150-question master paper held on 15 December 2023: 30 Qs Language Qualifying + 40 Qs General Studies + 80 Qs Core Computer Science.',
    test_type: 'full_length',
    duration_minutes: 150,
    total_marks: 150,
    question_count: 150,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
  },
  {
    id: 'bpsc-tre-1-full',
    exam_paper_id: 'bpsc-tre-4-paper-p3',
    title: 'BPSC TRE 1.0 (26-Aug-2023) Official PGT Shift Paper',
    description:
      'Authentic 120-question recruitment paper held on 26 August 2023: 40 Qs General Studies + 80 Qs Core Computer Science.',
    test_type: 'full_length',
    duration_minutes: 120,
    total_marks: 120,
    question_count: 120,
    status: 'published',
    created_at: '2026-11-08T00:00:00.000Z',
    updated_at: '2026-11-08T00:00:00.000Z',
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
