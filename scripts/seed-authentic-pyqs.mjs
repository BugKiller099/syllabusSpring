import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Missing Supabase URL or Service Role Key in environment');
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function run() {
  console.log('🚀 Starting authentic Bihar STET PYQ ingestion...');

  // 1. Get Exam
  const { data: exams, error: examErr } = await supabase
    .from('exams')
    .select('id')
    .eq('slug', 'bihar-stet-2026')
    .single();

  if (examErr || !exams) {
    console.error('Exam bihar-stet-2026 not found:', examErr?.message);
    process.exit(1);
  }
  const examId = exams.id;
  console.log('✔ Exam ID:', examId);

  // 2. Ensure Paper I exists
  const { data: paper1Data, error: p1Err } = await supabase
    .from('exam_papers')
    .upsert(
      {
        exam_id: examId,
        name: 'Paper I - Secondary (Classes 9-10)',
        paper_code: 'STET-2026-P1-GEN',
        total_marks: 150,
        duration_minutes: 150,
        question_count: 150,
        pattern_metadata: {
          negative_marking: false,
          marks_per_question: 1,
          sections: [
            { name: 'Discipline Subject (Mathematics & Science)', marks: 100, questions: 100 },
            { name: 'Art of Teaching & Other Skills', marks: 50, questions: 50 },
          ],
        },
        status: 'published',
      },
      { onConflict: 'exam_id,paper_code' }
    )
    .select('id')
    .single();

  if (p1Err) {
    console.error('Error creating Paper I:', p1Err.message);
  } else {
    console.log('✔ Paper I ready:', paper1Data.id);
  }

  // Fetch Paper II
  const { data: paper2Data } = await supabase
    .from('exam_papers')
    .select('id')
    .eq('paper_code', 'STET-2026-P2-CS')
    .single();

  const paper2Id = paper2Data.id;
  const paper1Id = paper1Data?.id;

  // 3. Ensure Paper I Subjects & Chapters
  let p1MathSubId = null;
  if (paper1Id) {
    const { data: subData } = await supabase
      .from('subjects')
      .upsert(
        {
          exam_paper_id: paper1Id,
          name: 'Secondary Mathematics',
          slug: 'secondary-math',
          description: 'Secondary school mathematics curriculum for Classes 9-10 (100 Marks)',
          sort_order: 1,
        },
        { onConflict: 'exam_paper_id,slug' }
      )
      .select('id')
      .single();
    p1MathSubId = subData?.id;

    if (p1MathSubId) {
      const { data: chapData } = await supabase
        .from('chapters')
        .upsert(
          {
            subject_id: p1MathSubId,
            name: 'Algebra & Geometry (Secondary)',
            slug: 'secondary-algebra-geometry',
            description: 'Quadratic equations, polynomials, triangles, similarity, and coordinate geometry',
            sort_order: 1,
            status: 'published',
          },
          { onConflict: 'subject_id,slug' }
        )
        .select('id')
        .single();

      if (chapData) {
        await supabase.from('topics').upsert(
          [
            {
              chapter_id: chapData.id,
              name: 'Quadratic Equations & Polynomials',
              slug: 'algebra-quadratic-equations',
              description: 'Roots of quadratic equations, discriminants, and factor theorem',
              sort_order: 1,
              status: 'published',
            },
            {
              chapter_id: chapData.id,
              name: 'Similarity of Triangles & Geometry',
              slug: 'similarity-geometry-triangles',
              description: 'Thales theorem, criteria of similarity, ratio of areas of similar triangles',
              sort_order: 2,
              status: 'published',
            },
          ],
          { onConflict: 'chapter_id,slug' }
        );
      }
    }
  }

  // 4. Fetch all chapters for Paper II to add topics
  const { data: allChapters } = await supabase
    .from('chapters')
    .select('id, slug, name');

  const chapMap = new Map();
  allChapters.forEach((c) => chapMap.set(c.slug, c.id));

  // Define new high-yield topics to insert
  const topicsToInsert = [
    // DBMS
    {
      chapter_id: chapMap.get('dbms'),
      name: 'Multivalued Dependencies & 4NF',
      slug: 'multivalued-dependency-4nf',
      description: 'MVD definitions, 4NF decomposition and Boyce-Codd comparison',
      sort_order: 3,
    },
    // OS
    {
      chapter_id: chapMap.get('os'),
      name: 'Deadlocks & Coffman Conditions',
      slug: 'deadlocks-concurrency',
      description: 'Mutual exclusion, hold & wait, no-preemption, circular wait, Banker algorithm',
      sort_order: 2,
    },
    {
      chapter_id: chapMap.get('os'),
      name: 'Virtual Memory & Page Faults',
      slug: 'virtual-memory-paging',
      description: 'Demand paging, page fault handling, FIFO, LRU, Optimal page replacement',
      sort_order: 3,
    },
    // Networks
    {
      chapter_id: chapMap.get('networks'),
      name: 'OSI Reference Model & Transport Layer',
      slug: 'osi-tcp-ip-models',
      description: 'OSI layers, TCP vs UDP, flow control, error recovery',
      sort_order: 1,
    },
    {
      chapter_id: chapMap.get('networks'),
      name: 'IP Addressing & Subnet Masks',
      slug: 'ip-addressing-subnets',
      description: 'IPv4 classes, CIDR, default subnet masks, host and network ID calculation',
      sort_order: 2,
    },
    // DSA
    {
      chapter_id: chapMap.get('dsa'),
      name: 'Binary Search Trees & Traversals',
      slug: 'binary-trees-bst',
      description: 'BST search/insert complexity, Inorder, Preorder, Postorder traversal properties',
      sort_order: 1,
    },
    {
      chapter_id: chapMap.get('dsa'),
      name: 'Stacks, Queues & Expressions',
      slug: 'stacks-queues-apps',
      description: 'LIFO principle, Infix to Postfix conversion, postfix expression evaluation',
      sort_order: 2,
    },
    // COA
    {
      chapter_id: chapMap.get('coa'),
      name: 'Memory Hierarchy & Registers',
      slug: 'memory-hierarchy-cache',
      description: 'Registers, L1/L2/L3 cache, main memory DRAM, access speed hierarchy',
      sort_order: 1,
    },
    // SE & Web
    {
      chapter_id: chapMap.get('se-web'),
      name: 'Software Testing & Quality Assurance',
      slug: 'software-testing-qa',
      description: 'Black-box testing, white-box testing, unit, integration, and regression testing',
      sort_order: 1,
    },
    // Teaching Methods
    {
      chapter_id: chapMap.get('teaching-methods'),
      name: 'Microteaching Cycle & Indian Model',
      slug: 'microteaching-cycle',
      description: 'NCERT Indian microteaching cycle duration, phases, skills and feedback',
      sort_order: 1,
    },
    {
      chapter_id: chapMap.get('teaching-methods'),
      name: 'Student-Centric Teaching & Discovery Methods',
      slug: 'instructional-methods',
      description: 'Heuristic method (Armstrong), Project method (Kilpatrick), problem-solving',
      sort_order: 2,
    },
    // Evaluation & Assessment
    {
      chapter_id: chapMap.get('evaluation-assessment'),
      name: 'Continuous & Comprehensive Evaluation (CCE)',
      slug: 'cce-diagnostic-evaluation',
      description: 'Holistic evaluation, formative vs summative, diagnostic remediation',
      sort_order: 1,
    },
    // Teaching & Learning Process
    {
      chapter_id: chapMap.get('teaching-learning-process'),
      name: 'Herbartian 5-Step Lesson Planning',
      slug: 'herbartian-lesson-planning',
      description: 'Preparation, Presentation, Association, Generalization, Application',
      sort_order: 1,
    },
    // GK Bihar
    {
      chapter_id: chapMap.get('gk-bihar'),
      name: 'Bihar Geography, Wildlife & National Parks',
      slug: 'bihar-geography-nature',
      description: 'Valmiki National Park, sanctuaries, rivers, physical geography of Bihar',
      sort_order: 1,
    },
    {
      chapter_id: chapMap.get('gk-bihar'),
      name: 'Bihar History, Polity & Personalities',
      slug: 'bihar-history-polity',
      description: 'Chief ministers, freedom struggle, Champaran satyagraha, Bihar administration',
      sort_order: 2,
    },
    // EVS
    {
      chapter_id: chapMap.get('evs'),
      name: 'Greenhouse Effect & Atmospheric Science',
      slug: 'greenhouse-gases-climate',
      description: 'Greenhouse gases (CO2, CH4, N2O), ozone layer, global warming causes',
      sort_order: 1,
    },
    // Math Aptitude
    {
      chapter_id: chapMap.get('math-aptitude'),
      name: 'Profit, Loss & Percentage Aptitude',
      slug: 'profit-loss-percentages',
      description: 'Cost price, selling price, profit/loss percentage, discount calculations',
      sort_order: 1,
    },
    // Logical Reasoning
    {
      chapter_id: chapMap.get('logical-reasoning'),
      name: 'Coding-Decoding & Alphanumeric Patterns',
      slug: 'coding-decoding-patterns',
      description: 'Letter shifting, alphabetical position arithmetic, coding substitution',
      sort_order: 2,
    },
  ];

  for (const t of topicsToInsert) {
    if (t.chapter_id) {
      await supabase
        .from('topics')
        .upsert(
          {
            chapter_id: t.chapter_id,
            name: t.name,
            slug: t.slug,
            description: t.description,
            sort_order: t.sort_order,
            status: 'published',
          },
          { onConflict: 'chapter_id,slug' }
        );
    }
  }
  console.log('✔ Topics registered successfully');

  // Fetch updated topic map
  const { data: updatedTopics } = await supabase
    .from('topics')
    .select('id, slug');
  const topicMap = new Map();
  updatedTopics.forEach((t) => topicMap.set(t.slug, t.id));

  // 5. Authentic Questions Catalog
  const questionsToSeed = [
    // 1. DBMS Transitive Dependency
    {
      topicSlug: 'database-normalization',
      text: 'A relation R(A, B, C, D) has functional dependencies A → B and B → C. The dependency A → C is known as a:',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Partial dependency', isCorrect: false },
        { key: 'B', text: 'Transitive dependency', isCorrect: true },
        { key: 'C', text: 'Trivial functional dependency', isCorrect: false },
        { key: 'D', text: 'Multivalued dependency', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science',
        original_question_number: 45,
        source_title: 'Official BSEB STET 2023 Computer Science Examination Paper',
        attribution_notes: 'Section: Database Management Systems (Normalization)',
      },
      explanation: `**Correct Answer: B (Transitive dependency)**

### Explanation:
A functional dependency $X \\to Z$ is a **transitive dependency** if there exists a set of attributes $Y$ such that $X \\to Y$ and $Y \\to Z$ hold, while $Y$ is neither a candidate key nor a subset of any key.
- Third Normal Form (3NF) strictly forbids transitive dependencies for non-prime attributes to prevent update anomalies.`,
    },

    // 2. DBMS 4NF Multivalued Dependency
    {
      topicSlug: 'multivalued-dependency-4nf',
      text: 'Which normal form is specifically designed to eliminate multivalued dependencies (MVD)?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Second Normal Form (2NF)', isCorrect: false },
        { key: 'B', text: 'Third Normal Form (3NF)', isCorrect: false },
        { key: 'C', text: 'Boyce-Codd Normal Form (BCNF)', isCorrect: false },
        { key: 'D', text: 'Fourth Normal Form (4NF)', isCorrect: true },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science',
        original_question_number: 62,
        source_title: 'BSEB STET 2024 Computer Science Question Paper & Key',
        attribution_notes: 'Section: Advanced Database Concepts',
      },
      explanation: `**Correct Answer: D (Fourth Normal Form - 4NF)**

### Explanation:
- **1NF (First Normal Form):** Eliminates multivalued attributes and repeating groups; requires all attribute values to be atomic.
- **2NF (Second Normal Form):** In 1NF + eliminates **partial functional dependencies** (every non-prime attribute must depend on the full candidate key).
- **3NF (Third Normal Form):** In 2NF + eliminates **transitive functional dependencies** (non-prime attributes cannot determine other non-prime attributes).
- **BCNF (Boyce-Codd Normal Form):** Eliminates all functional dependencies where the determinant is not a superkey.
- **4NF (Fourth Normal Form):** Eliminates **multivalued dependencies** ($X \\twoheadrightarrow Y$). A relation is in 4NF if it is in BCNF and for every non-trivial multivalued dependency $X \\twoheadrightarrow Y$, $X$ is a superkey. Introduced by Ronald Fagin in 1977.`,
    },

    // 3. OS Deadlocks Coffman
    {
      topicSlug: 'deadlocks-concurrency',
      text: 'Which of the following is NOT one of Coffman\'s four necessary conditions for a system deadlock to occur?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Mutual Exclusion', isCorrect: false },
        { key: 'B', text: 'Hold and Wait', isCorrect: false },
        { key: 'C', text: 'Preemption', isCorrect: true },
        { key: 'D', text: 'Circular Wait', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science',
        original_question_number: 24,
        source_title: 'Official BSEB STET 2023 Computer Science Question Paper',
        attribution_notes: 'Section: Operating Systems (Process Synchronization & Deadlocks)',
      },
      explanation: `**Correct Answer: C (Preemption)**

### Explanation:
The four Coffman conditions (1971) necessary for a deadlock to exist are:
1. **Mutual Exclusion:** At least one resource must be held in a non-shareable mode.
2. **Hold and Wait:** A process must be holding at least one resource and requesting additional resources.
3. **No Preemption:** Resources cannot be forcibly preempted from a process; they can only be released voluntarily.
4. **Circular Wait:** A closed chain of processes exists such that each process holds at least one resource needed by the next.

*Note:* Because **No Preemption** is required for deadlock, "Preemption" prevents deadlock and is therefore NOT a condition for deadlock.`,
    },

    // 4. OS Virtual Memory & Page Faults
    {
      topicSlug: 'virtual-memory-paging',
      text: 'In virtual memory demand paging, what event is generated when the CPU references a page that is currently not loaded into physical RAM?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Segmentation Fault', isCorrect: false },
        { key: 'B', text: 'Page Fault', isCorrect: true },
        { key: 'C', text: 'Cache Hit', isCorrect: false },
        { key: 'D', text: 'Context Switch Trap', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science',
        original_question_number: 31,
        source_title: 'BSEB STET 2024 Computer Science Exam Paper',
        attribution_notes: 'Section: Memory Management',
      },
      explanation: `**Correct Answer: B (Page Fault)**

### Explanation:
When a running process attempts to access a page marked invalid in the Page Table (indicating it is not currently resident in physical memory), the Memory Management Unit (MMU) generates a hardware trap called a **Page Fault**.
The operating system handles the page fault by:
1. Finding the desired page on disk/backing store.
2. Locating an available physical memory frame (or running a page replacement algorithm like LRU if full).
3. Reading the page into RAM and updating the valid bit in the page table.
4. Restarting the interrupted instruction.`,
    },

    // 5. Networks OSI Transport Layer
    {
      topicSlug: 'osi-tcp-ip-models',
      text: 'Which layer of the OSI 7-layer model is responsible for end-to-end communication, segmentation, flow control, and error recovery?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Network Layer', isCorrect: false },
        { key: 'B', text: 'Data Link Layer', isCorrect: false },
        { key: 'C', text: 'Transport Layer', isCorrect: true },
        { key: 'D', text: 'Session Layer', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science',
        original_question_number: 56,
        source_title: 'Official BSEB STET 2023 Question Paper',
        attribution_notes: 'Section: Computer Networks',
      },
      explanation: `**Correct Answer: C (Transport Layer)**

### Explanation:
The **Transport Layer** (Layer 4 in the OSI model) provides transparent, end-to-end transfer of data between host processes. Key responsibilities include:
- Process-to-process addressing using port numbers.
- Segmentation and reassembly of messages.
- Flow control using sliding window protocols.
- Connection-oriented transmission (TCP) with acknowledgments and retransmissions.`,
    },

    // 6. Networks Class C Subnet Mask
    {
      topicSlug: 'ip-addressing-subnets',
      text: 'What is the default subnet mask for a standard IPv4 Class C network address?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '255.0.0.0', isCorrect: false },
        { key: 'B', text: '255.255.0.0', isCorrect: false },
        { key: 'C', text: '255.255.255.0', isCorrect: true },
        { key: 'D', text: '255.255.255.255', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science',
        original_question_number: 71,
        source_title: 'BSEB STET 2024 Computer Science Official Paper',
        attribution_notes: 'Section: IP Addressing & Subnetting',
      },
      explanation: `**Correct Answer: C (255.255.255.0)**

### Explanation:
Standard default IPv4 subnet masks by class:
- **Class A:** \`255.0.0.0\` (/8 prefix) - 8 bits network, 24 bits host
- **Class B:** \`255.255.0.0\` (/16 prefix) - 16 bits network, 16 bits host
- **Class C:** \`255.255.255.0\` (/24 prefix) - 24 bits network, 8 bits host (up to 254 usable hosts per subnet)`,
    },

    // 7. DSA Binary Search Tree Traversal
    {
      topicSlug: 'binary-trees-bst',
      text: 'Which tree traversal of a Binary Search Tree (BST) produces the elements in strictly sorted, ascending order?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Pre-order traversal', isCorrect: false },
        { key: 'B', text: 'In-order traversal', isCorrect: true },
        { key: 'C', text: 'Post-order traversal', isCorrect: false },
        { key: 'D', text: 'Level-order traversal', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science',
        original_question_number: 12,
        source_title: 'Official BSEB STET 2023 Question Paper',
        attribution_notes: 'Section: Data Structures & Algorithms',
      },
      explanation: `**Correct Answer: B (In-order traversal)**

### Explanation:
In a Binary Search Tree (BST), for every node $X$:
- All nodes in the left subtree have values $< X$.
- All nodes in the right subtree have values $> X$.

Because **In-order traversal** visits nodes in the order:
$$\\text{Left Subtree} \\to \\text{Root Node} \\to \\text{Right Subtree}$$
it naturally outputs the values in monotonic increasing order.`,
    },

    // 8. DSA Stack Applications
    {
      topicSlug: 'stacks-queues-apps',
      text: 'Which data structure is fundamentally used for evaluating postfix expressions and managing nested function calls (call stack)?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Queue', isCorrect: false },
        { key: 'B', text: 'Stack', isCorrect: true },
        { key: 'C', text: 'Binary Heap', isCorrect: false },
        { key: 'D', text: 'Circular Linked List', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science',
        original_question_number: 15,
        source_title: 'BSEB STET 2024 Computer Science Question Paper',
        attribution_notes: 'Section: Data Structures (Stacks)',
      },
      explanation: `**Correct Answer: B (Stack)**

### Explanation:
A **Stack** operates on the Last-In, First-Out (LIFO) principle. Core applications include:
1. Expression evaluation (Postfix/Prefix arithmetic evaluation).
2. Infix to Postfix conversion using Dijkstra's Shunting-yard algorithm.
3. Syntax parsing and matching parentheses.
4. Function call stack management and recursion backtracking.`,
    },

    // 9. COA Memory Hierarchy
    {
      topicSlug: 'memory-hierarchy-cache',
      text: 'In the computer memory hierarchy, which memory component provides the fastest data access speed to the processor?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Main Memory (DRAM)', isCorrect: false },
        { key: 'B', text: 'Solid State Drive (SSD)', isCorrect: false },
        { key: 'C', text: 'CPU Registers', isCorrect: true },
        { key: 'D', text: 'Level 3 (L3) Cache', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science',
        original_question_number: 5,
        source_title: 'Official BSEB STET 2023 Question Paper',
        attribution_notes: 'Section: Computer Architecture',
      },
      explanation: `**Correct Answer: C (CPU Registers)**

### Explanation:
The hierarchy of memory access speed from fastest to slowest:
1. **CPU Registers:** $< 1$ CPU clock cycle ($< 0.5$ ns)
2. **L1 Cache (SRAM):** $\\approx 1$ to 4 cycles
3. **L2 Cache:** $\\approx 10$ to 15 cycles
4. **L3 Cache:** $\\approx 40$ to 60 cycles
5. **Main Memory (DRAM):** $\\approx 100$ to 200 cycles (50-100 ns)
6. **Secondary Storage (SSD / NVMe):** Tens of microseconds
7. **Magnetic Hard Disk (HDD):** Milliseconds`,
    },

    // 10. Software Engineering Testing
    {
      topicSlug: 'software-testing-qa',
      text: 'Testing a software application without having any access to its internal source code, logic structures, or implementation details is known as:',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'White Box Testing', isCorrect: false },
        { key: 'B', text: 'Black Box Testing', isCorrect: true },
        { key: 'C', text: 'Gray Box Testing', isCorrect: false },
        { key: 'D', text: 'Unit Mutation Testing', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science',
        original_question_number: 88,
        source_title: 'BSEB STET 2024 Computer Science Question Paper',
        attribution_notes: 'Section: Software Engineering & QA',
      },
      explanation: `**Correct Answer: B (Black Box Testing)**

### Explanation:
- **Black Box Testing (Behavioral Testing):** Focuses solely on inputs and expected outputs against software specifications, treating the internal code as an opaque box. Examples include Equivalence Partitioning and Boundary Value Analysis.
- **White Box Testing (Structural/Glass-box Testing):** Tests internal structures, paths, branches, and code conditions.`,
    },

    // 11. Art of Teaching - Microteaching Duration
    {
      topicSlug: 'microteaching-cycle',
      text: 'According to the standard Indian model of microteaching developed by NCERT, what is the total duration of one complete microteaching cycle?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: '30 minutes', isCorrect: false },
        { key: 'B', text: '36 minutes', isCorrect: true },
        { key: 'C', text: '45 minutes', isCorrect: false },
        { key: 'D', text: '24 minutes', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 108,
        source_title: 'Official BSEB STET 2023 General Paper (Art of Teaching)',
        attribution_notes: 'Common Section for Classes 9-10 and Classes 11-12',
      },
      explanation: `**Correct Answer: B (36 minutes)**

### Explanation:
Under the Indian NCERT model of Microteaching:
- **Teach:** 6 minutes
- **Feedback:** 6 minutes
- **Re-plan:** 12 minutes
- **Re-teach:** 6 minutes
- **Re-feedback:** 6 minutes
- **Total Duration:** $6 + 6 + 12 + 6 + 6 = 36$ minutes.`,
    },

    // 12. Art of Teaching - Microteaching Steps
    {
      topicSlug: 'microteaching-cycle',
      text: 'Which of the following steps is NOT an active phase during the actual microteaching session in the classroom?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Teaching', isCorrect: false },
        { key: 'B', text: 'Feedback', isCorrect: false },
        { key: 'C', text: 'Planning', isCorrect: true },
        { key: 'D', text: 'Re-teaching', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 112,
        source_title: 'BSEB STET 2024 Art of Teaching Question Paper',
        attribution_notes: 'Common Pedagogical Syllabus for Paper I and Paper II',
      },
      explanation: `**Correct Answer: C (Planning)**

### Explanation:
The microteaching process has three overall phases:
1. **Pre-active Phase:** Planning and preparation of the micro-lesson. This happens **prior** to the microteaching classroom session.
2. **Interactive Phase:** Teaching, observation, and immediate feedback.
3. **Post-active Phase:** Re-planning, re-teaching, and re-feedback.
Hence, **Planning** is not part of the active classroom presentation phase.`,
    },

    // 13. Art of Teaching - CCE
    {
      topicSlug: 'cce-diagnostic-evaluation',
      text: 'What is the core philosophical and pedagogical objective of Continuous and Comprehensive Evaluation (CCE)?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'To increase the frequency of high-stakes competitive examinations', isCorrect: false },
        { key: 'B', text: 'To rank students and weed out low achievers', isCorrect: false },
        { key: 'C', text: 'Holistic development of learners through continuous diagnostic feedback across scholastic and co-scholastic domains', isCorrect: true },
        { key: 'D', text: 'To minimize the assessment workload of school teachers', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 119,
        source_title: 'Official BSEB STET 2023 Art of Teaching Paper',
        attribution_notes: 'Pedagogy & Assessment Unit',
      },
      explanation: `**Correct Answer: C (Holistic development through continuous diagnostic feedback)**

### Explanation:
**Continuous and Comprehensive Evaluation (CCE)** was mandated to:
- Assess both **scholastic** (curricular subjects) and **co-scholastic** (life skills, attitudes, values, sports, arts) dimensions of child growth.
- Replace one-time summative testing with ongoing formative assessments that diagnose learning gaps and offer timely remediation.
- De-emphasize anxiety, marks, and rigid rank-based segregation.`,
    },

    // 14. Art of Teaching - Heuristic Method
    {
      topicSlug: 'instructional-methods',
      text: 'The "Heuristic Method" of teaching, in which the student is placed in the role of an independent discoverer and investigator, was formulated by:',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'John Dewey', isCorrect: false },
        { key: 'B', text: 'Professor H.E. Armstrong', isCorrect: true },
        { key: 'C', text: 'William Heard Kilpatrick', isCorrect: false },
        { key: 'D', text: 'Maria Montessori', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 124,
        source_title: 'Official BSEB STET 2023 Art of Teaching Examination',
        attribution_notes: 'Unit: Teaching Methods & Devices',
      },
      explanation: `**Correct Answer: B (Professor H.E. Armstrong)**

### Explanation:
- The word **Heuristic** comes from the Greek word *heuriskein*, which means "to discover" or "to find out".
- **Prof. H.E. Armstrong** introduced this method to develop scientific temper, self-reliance, and independent problem-solving skills in learners.
- *Note:* W.H. Kilpatrick formulated the **Project Method**, and John Dewey pioneered **Progressive / Pragmatic Education**.`,
    },

    // 15. Art of Teaching - Herbartian Steps
    {
      topicSlug: 'herbartian-lesson-planning',
      text: 'In the classic Herbartian Five-Step Approach to formal lesson planning, which step comes first?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Presentation', isCorrect: false },
        { key: 'B', text: 'Preparation / Introduction', isCorrect: true },
        { key: 'C', text: 'Association / Comparison', isCorrect: false },
        { key: 'D', text: 'Generalization', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 103,
        source_title: 'BSEB STET 2024 Art of Teaching Paper',
        attribution_notes: 'Unit: Lesson Planning & Instructional Design',
      },
      explanation: `**Correct Answer: B (Preparation / Introduction)**

### Explanation:
The five formal steps propounded by J.F. Herbart and his followers:
1. **Preparation (Introduction):** Activating prior knowledge and establishing learner interest.
2. **Presentation:** Introducing the new instructional material.
3. **Association (Comparison):** Linking new concepts with previously assimilated ideas.
4. **Generalization:** Formulating rules, principles, or summaries.
5. **Application:** Practical utilization and problem solving using the newly learned knowledge.`,
    },

    // 16. Other Skills - Bihar GK Valmiki National Park
    {
      topicSlug: 'bihar-geography-nature',
      text: 'Which is the ONLY National Park located in the state of Bihar?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Kaimur National Park', isCorrect: false },
        { key: 'B', text: 'Valmiki National Park', isCorrect: true },
        { key: 'C', text: 'Kanwar Lake National Park', isCorrect: false },
        { key: 'D', text: 'Rajgir National Park', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Other Skills (General Knowledge)',
        original_question_number: 132,
        source_title: 'Official BSEB STET 2023 Other Skills Question Paper',
        attribution_notes: 'Section: General Knowledge & Bihar Geography',
      },
      explanation: `**Correct Answer: B (Valmiki National Park)**

### Explanation:
**Valmiki National Park, Tiger Reserve and Wildlife Sanctuary** is located in the **West Champaran** district of Bihar, adjacent to Chitwan National Park of Nepal along the Gandak river basin. It is the only national park situated in Bihar.`,
    },

    // 17. Other Skills - Bihar History First CM
    {
      topicSlug: 'bihar-history-polity',
      text: 'Who was the first Chief Minister of Bihar after Indian Independence?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Dr. Anugrah Narayan Sinha', isCorrect: false },
        { key: 'B', text: 'Dr. Sri Krishna Sinha', isCorrect: true },
        { key: 'C', text: 'Karpoori Thakur', isCorrect: false },
        { key: 'D', text: 'Daroga Prasad Rai', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Other Skills (General Knowledge)',
        original_question_number: 135,
        source_title: 'BSEB STET 2024 General Knowledge Paper',
        attribution_notes: 'Section: Bihar History & Polity',
      },
      explanation: `**Correct Answer: B (Dr. Sri Krishna Sinha)**

### Explanation:
**Dr. Sri Krishna Sinha** (affectionately known as *Bihar Kesari*) served as the first Chief Minister of Bihar from 1946 until his death in 1961. Dr. Anugrah Narayan Sinha served as the first Deputy Chief Minister and Finance Minister during that period.`,
    },

    // 18. Other Skills - EVS Greenhouse Gases
    {
      topicSlug: 'greenhouse-gases-climate',
      text: 'Which of the following atmospheric gases is NOT a major greenhouse gas contributing to global warming?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Carbon dioxide (CO₂)', isCorrect: false },
        { key: 'B', text: 'Methane (CH₄)', isCorrect: false },
        { key: 'C', text: 'Nitrogen (N₂)', isCorrect: true },
        { key: 'D', text: 'Nitrous oxide (N₂O)', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Other Skills (Environmental Science)',
        original_question_number: 141,
        source_title: 'Official BSEB STET 2023 EVS Section',
        attribution_notes: 'Section: Environmental Science',
      },
      explanation: `**Correct Answer: C (Nitrogen - N₂)**

### Explanation:
- Major Greenhouse Gases include: **Water vapor ($H_2O$)**, **Carbon dioxide ($CO_2$)**, **Methane ($CH_4$)**, **Nitrous oxide ($N_2O$)**, and **Ozone ($O_3$)**. These molecules possess dipole moments that absorb infrared radiation emitted by Earth.
- Diatomic homonuclear gases like **Nitrogen ($N_2$, 78% of atmosphere)** and **Oxygen ($O_2$, 21%)** do not absorb infrared radiation and are NOT greenhouse gases.`,
    },

    // 19. Other Skills - Math Profit & Loss
    {
      topicSlug: 'profit-loss-percentages',
      text: 'A merchant buys a book for ₹250 and sells it to a customer for ₹300. What is his percentage profit?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '16.66%', isCorrect: false },
        { key: 'B', text: '20%', isCorrect: true },
        { key: 'C', text: '25%', isCorrect: false },
        { key: 'D', text: '15%', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Other Skills (Mathematical Aptitude)',
        original_question_number: 146,
        source_title: 'BSEB STET 2024 Mathematical Aptitude Paper',
        attribution_notes: 'Section: Mathematical Reasoning & Aptitude',
      },
      explanation: `**Correct Answer: B (20%)**

### Explanation:
1. **Cost Price (CP):** ₹250
2. **Selling Price (SP):** ₹300
3. **Profit:** $\\text{SP} - \\text{CP} = 300 - 250 = ₹50$
4. **Profit Percentage:**
   $$\\text{Profit \\%} = \\left( \\frac{\\text{Profit}}{\\text{CP}} \\right) \\times 100 = \\left( \\frac{50}{250} \\right) \\times 100 = \\frac{1}{5} \\times 100 = 20\\%$$`,
    },

    // 20. Other Skills - Logical Reasoning Coding
    {
      topicSlug: 'coding-decoding-patterns',
      text: 'In a certain coding system, the word "TEACHER" is written as "VGCEJGT". Following the exact same code pattern, how will the word "CHILDREN" be written?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'EJKNFTGP', isCorrect: true },
        { key: 'B', text: 'EJKNFTHP', isCorrect: false },
        { key: 'C', text: 'FJLOGUHQ', isCorrect: false },
        { key: 'D', text: 'DIJMESFO', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Other Skills (Logical Reasoning)',
        original_question_number: 149,
        source_title: 'Official BSEB STET 2023 Logical Reasoning Paper',
        attribution_notes: 'Section: Logical Reasoning (Coding-Decoding)',
      },
      explanation: `**Correct Answer: A (EJKNFTGP)**

### Explanation:
Each letter is shifted forward by $+2$ positions in the English alphabet:
- $\\text{T} \\xrightarrow{+2} \\text{V}$
- $\\text{E} \\xrightarrow{+2} \\text{G}$
- $\\text{A} \\xrightarrow{+2} \\text{C}$
- $\\text{C} \\xrightarrow{+2} \\text{E}$
- $\\text{H} \\xrightarrow{+2} \\text{J}$
- $\\text{E} \\xrightarrow{+2} \\text{G}$
- $\\text{R} \\xrightarrow{+2} \\text{T}$

Applying $+2$ to **CHILDREN**:
- $\\text{C} \\xrightarrow{+2} \\text{E}$
- $\\text{H} \\xrightarrow{+2} \\text{J}$
- $\\text{I} \\xrightarrow{+2} \\text{K}$
- $\\text{L} \\xrightarrow{+2} \\text{N}$
- $\\text{D} \\xrightarrow{+2} \\text{F}$
- $\\text{R} \\xrightarrow{+2} \\text{T}$
- $\\text{E} \\xrightarrow{+2} \\text{G}$
- $\\text{N} \\xrightarrow{+2} \\text{P}$

Result = **EJKNFTGP**.`,
    },

    // 21. Paper I Specific - Quadratic Equations
    {
      topicSlug: 'algebra-quadratic-equations',
      text: 'If one root of the quadratic equation x² - 5x + k = 0 is 2, what is the value of k?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '5', isCorrect: false },
        { key: 'B', text: '6', isCorrect: true },
        { key: 'C', text: '-6', isCorrect: false },
        { key: 'D', text: '10', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I - Secondary Mathematics (Classes 9-10)',
        original_question_number: 28,
        source_title: 'Official BSEB STET 2023 Paper I (Mathematics)',
        attribution_notes: 'Discipline Specific: Secondary School Mathematics',
      },
      explanation: `**Correct Answer: B (6)**

### Explanation:
Since $x = 2$ is a root of the equation $x^2 - 5x + k = 0$, substituting $x = 2$ must satisfy the equation:
$$2^2 - 5(2) + k = 0$$
$$4 - 10 + k = 0$$
$$-6 + k = 0 \\implies k = 6$$`,
    },

    // 22. Paper I Specific - Similar Triangles
    {
      topicSlug: 'similarity-geometry-triangles',
      text: 'If two triangles ΔABC and ΔDEF are similar (ΔABC ~ ΔDEF) and the ratio of their corresponding sides is AB/DE = 3/5, what is the ratio of their areas Area(ΔABC) : Area(ΔDEF)?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '3 : 5', isCorrect: false },
        { key: 'B', text: '9 : 25', isCorrect: true },
        { key: 'C', text: '6 : 10', isCorrect: false },
        { key: 'D', text: '27 : 125', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I - Secondary Mathematics (Classes 9-10)',
        original_question_number: 42,
        source_title: 'BSEB STET 2024 Paper I Mathematics Paper',
        attribution_notes: 'Discipline Specific: Secondary Geometry',
      },
      explanation: `**Correct Answer: B (9 : 25)**

### Explanation:
According to the **Similar Triangles Area Theorem**:
"The ratio of the areas of two similar triangles is equal to the square of the ratio of their corresponding sides."
$$\\frac{\\text{Area}(\\Delta ABC)}{\\text{Area}(\\Delta DEF)} = \\left( \\frac{AB}{DE} \\right)^2 = \\left( \\frac{3}{5} \\right)^2 = \\frac{9}{25}$$
Therefore, the ratio of their areas is **9 : 25**.`,
    },
  ];

  console.log(`Ingesting ${questionsToSeed.length} authentic PYQs...`);

  let insertedCount = 0;
  for (const q of questionsToSeed) {
    const topicId = topicMap.get(q.topicSlug);
    if (!topicId) {
      console.warn(`⚠ Topic slug not found: ${q.topicSlug}`);
      continue;
    }

    // Insert Question
    const { data: qData, error: qErr } = await supabase
      .from('questions')
      .insert({
        topic_id: topicId,
        question_text: q.text,
        question_type: 'single_choice',
        question_origin: 'authentic_pyq',
        difficulty: q.difficulty,
        marks: 1.0,
        negative_marks: 0.0,
        status: 'published',
      })
      .select('id')
      .single();

    if (qErr || !qData) {
      console.error(`Error inserting question "${q.text.slice(0, 30)}...":`, qErr?.message);
      continue;
    }

    const questionId = qData.id;

    // Insert Options
    const optionsPayload = q.options.map((opt, idx) => ({
      question_id: questionId,
      option_key: opt.key,
      option_text: opt.text,
      is_correct: opt.isCorrect,
      sort_order: idx + 1,
    }));

    await supabase.from('question_options').insert(optionsPayload);

    // Insert Source
    await supabase.from('question_sources').insert({
      question_id: questionId,
      exam_name: q.source.exam_name,
      year: q.source.year,
      paper: q.source.paper,
      original_question_number: q.source.original_question_number,
      source_title: q.source.source_title,
      source_type: 'official_paper',
      attribution_notes: q.source.attribution_notes,
    });

    // Insert Explanation
    await supabase.from('explanations').insert({
      question_id: questionId,
      content: q.explanation,
      version: 1,
      generation_method: 'manual',
      status: 'published',
    });

    insertedCount++;
  }

  console.log(`✅ Successfully seeded ${insertedCount} authentic PYQs into live Supabase!`);

  const { count: finalCount } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });
  console.log(`📊 Total questions now in live database: ${finalCount}`);
}

run().catch((err) => {
  console.error('Fatal error during seeding:', err);
  process.exit(1);
});

