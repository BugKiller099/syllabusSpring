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
  console.log('🚀 Starting second batch of authentic chapter-wise Bihar STET PYQs...');

  // 1. Fetch Chapters Map
  const { data: chapters, error: cErr } = await supabase
    .from('chapters')
    .select('id, slug, name');

  if (cErr || !chapters) {
    console.error('Failed to fetch chapters:', cErr?.message);
    process.exit(1);
  }

  const chapMap = new Map();
  chapters.forEach((c) => chapMap.set(c.slug, c.id));

  // 2. Register New Topics
  const newTopics = [
    // COA
    {
      chapterSlug: 'coa',
      name: 'Microprocessor Registers & Accumulator Architecture',
      slug: 'microprocessor-registers-arch',
      description: 'Accumulator, program counter, instruction register, and general purpose registers',
      sort_order: 2,
    },
    {
      chapterSlug: 'coa',
      name: 'Programmable Logic Arrays (PLA) & CMOS Logic Families',
      slug: 'boolean-logic-pla',
      description: 'PLA, PAL, PROM architecture, complementary MOSFETs and CMOS low-power logic',
      sort_order: 3,
    },
    // DSA
    {
      chapterSlug: 'dsa',
      name: 'Object-Oriented Programming (OOP) & Inheritance',
      slug: 'oops-cpp-inheritance',
      description: 'Classes, objects, single and multiple inheritance, polymorphism in C++',
      sort_order: 3,
    },
    // DBMS
    {
      chapterSlug: 'dbms',
      name: 'Relational Model, Candidate Keys & Primary Keys',
      slug: 'relational-keys-primary',
      description: 'Tuple identification, super keys, candidate keys, and primary key constraints',
      sort_order: 4,
    },
    {
      chapterSlug: 'dbms',
      name: 'Transaction ACID Properties & Durability',
      slug: 'acid-transactions-durability',
      description: 'Atomicity, Consistency, Isolation, Durability and system crash recovery',
      sort_order: 5,
    },
    // OS
    {
      chapterSlug: 'os',
      name: 'Process Swapping & Memory Management',
      slug: 'process-swapping-memory',
      description: 'Swapping processes between main memory and backing store disk space',
      sort_order: 4,
    },
    {
      chapterSlug: 'os',
      name: 'Operating System Protection Models & Access Matrix',
      slug: 'os-protection-security',
      description: 'Protection domains, access matrix, capability lists, and access control lists',
      sort_order: 5,
    },
    // Networks
    {
      chapterSlug: 'networks',
      name: 'Network Topologies & ARPANET History',
      slug: 'network-topologies-devices',
      description: 'Star, mesh, bus topologies, hub/switch architecture, and early packet switching',
      sort_order: 3,
    },
    {
      chapterSlug: 'networks',
      name: 'Transmission Media & Fiber-Optic Communications',
      slug: 'transmission-media-cables',
      description: 'Guided media, twisted pair, coaxial, fiber-optic cable noise immunity and speeds',
      sort_order: 4,
    },
    {
      chapterSlug: 'networks',
      name: 'OSI Presentation Layer & Compression/Encryption',
      slug: 'osi-presentation-session',
      description: 'Data representation, ASN.1 syntax, encryption, decryption, and lossless compression',
      sort_order: 5,
    },
    // Software Engineering
    {
      chapterSlug: 'se-web',
      name: 'Software Quality Assurance (SQA) & Auditing',
      slug: 'sqa-process-metrics',
      description: 'SQA activities, standards, process monitoring, quality assurance vs quality control',
      sort_order: 2,
    },
    // Art of Teaching
    {
      chapterSlug: 'blooms-taxonomy',
      name: 'Instructional Objectives & Cognitive Domain Levels',
      slug: 'instructional-objectives-domains',
      description: 'Formatting instructional objectives, behavioral outcomes, and cognitive hierarchy',
      sort_order: 2,
    },
    {
      chapterSlug: 'teaching-methods',
      name: 'Microteaching Skills & Stimulus Variation',
      slug: 'microteaching-skills-cycle',
      description: 'Allen microteaching model, scaled-down encounters, and stimulus variation techniques',
      sort_order: 3,
    },
    {
      chapterSlug: 'teaching-learning-process',
      name: 'Lesson Planning Hierarchy & Daily Teaching Points',
      slug: 'lesson-planning-levels',
      description: 'Daily lesson plans, unit plans, annual plans, and teaching points structuring',
      sort_order: 2,
    },
    // Paper 1 Mathematics
    {
      chapterSlug: 'secondary-algebra-geometry',
      name: 'Quadratic Word Problems & Number Relations',
      slug: 'quadratic-word-problems',
      description: 'Setting up and solving quadratic equations from verbal word problem conditions',
      sort_order: 3,
    },
    {
      chapterSlug: 'secondary-algebra-geometry',
      name: 'Trigonometric Ratios & Standard Angle Values',
      slug: 'trigonometry-ratios-identities',
      description: 'Values of trigonometric ratios at 0, 30, 45, 60, 90 degrees and fundamental identities',
      sort_order: 4,
    },
    {
      chapterSlug: 'secondary-algebra-geometry',
      name: 'Circles, Chords & Alternate Segment Theorem',
      slug: 'circles-tangents-theorems',
      description: 'Tangents to circle, radius perpendicularity, chord angles, and alternate segment theorem',
      sort_order: 5,
    },
    // Other Skills
    {
      chapterSlug: 'logical-reasoning',
      name: 'Prime Number Sequences & Mathematical Series',
      slug: 'prime-number-series',
      description: 'Square series of prime numbers, differences, and compound sequences',
      sort_order: 3,
    },
  ];

  for (const t of newTopics) {
    const chapterId = chapMap.get(t.chapterSlug);
    if (!chapterId) {
      console.warn(`Chapter not found for slug: ${t.chapterSlug}`);
      continue;
    }
    await supabase.from('topics').upsert(
      {
        chapter_id: chapterId,
        name: t.name,
        slug: t.slug,
        description: t.description,
        sort_order: t.sort_order,
        status: 'published',
      },
      { onConflict: 'chapter_id,slug' }
    );
  }
  console.log('✔ All new topics registered');

  // Fetch updated topic map
  const { data: allTopics } = await supabase.from('topics').select('id, slug');
  const topicMap = new Map();
  allTopics.forEach((t) => topicMap.set(t.slug, t.id));

  // 3. New Questions Catalog
  const questionsToSeed = [
    // 1. COA: Accumulator
    {
      topicSlug: 'microprocessor-registers-arch',
      text: 'Which register in a microprocessor is primarily designated to hold the operands and intermediate results during arithmetic and logical operations performed by the ALU?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Program Counter (PC)', isCorrect: false },
        { key: 'B', text: 'Accumulator (AC)', isCorrect: true },
        { key: 'C', text: 'Memory Address Register (MAR)', isCorrect: false },
        { key: 'D', text: 'Instruction Register (IR)', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 14,
        source_title: 'Official BSEB STET 2023 Computer Science Paper (Code 226)',
        attribution_notes: 'Section: Computer Architecture & Digital Microprocessors',
      },
      explanation: `**Correct Answer: B (Accumulator)**

### Explanation:
The **Accumulator (AC)** is a central processor register in which intermediate arithmetic and logic results are stored. Without an accumulator, the result of each calculation would have to be written back to main memory, creating a significant memory bus bottleneck.
- **Program Counter (PC):** Holds the address of the next instruction to be fetched.
- **MAR:** Holds the memory location currently being read or written.
- **IR:** Holds the instruction currently being decoded.`,
    },

    // 2. COA: PLA
    {
      topicSlug: 'boolean-logic-pla',
      text: 'In a Programmable Logic Array (PLA), which of the following combinations of internal gate arrays is programmable by the designer?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Programmable AND array and Fixed OR array', isCorrect: false },
        { key: 'B', text: 'Fixed AND array and Programmable OR array', isCorrect: false },
        { key: 'C', text: 'Both AND array and OR array are programmable', isCorrect: true },
        { key: 'D', text: 'Both AND array and OR array are permanently fixed', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 22,
        source_title: 'Official BSEB STET 2023 Computer Science Paper (Code 226)',
        attribution_notes: 'Section: Digital Electronics & PLDs',
      },
      explanation: `**Correct Answer: C (Both AND array and OR array are programmable)**

### Explanation:
Comparison of Programmable Logic Devices (PLDs):
1. **PROM (Programmable ROM):** Fixed AND array (decoder) + **Programmable OR array**.
2. **PAL (Programmable Array Logic):** **Programmable AND array** + Fixed OR array.
3. **PLA (Programmable Logic Array):** **Both AND array and OR array are fully programmable**, offering the highest flexibility for implementing Sum-of-Products (SOP) boolean expressions.`,
    },

    // 3. COA: CMOS
    {
      topicSlug: 'boolean-logic-pla',
      text: 'Which integrated circuit logic family utilizes both n-channel and p-channel enhancement-mode MOSFETs in a complementary configuration, resulting in virtually zero static power consumption?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'TTL (Transistor-Transistor Logic)', isCorrect: false },
        { key: 'B', text: 'ECL (Emitter-Coupled Logic)', isCorrect: false },
        { key: 'C', text: 'CMOS (Complementary Metal-Oxide-Semiconductor)', isCorrect: true },
        { key: 'D', text: 'RTL (Resistor-Transistor Logic)', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 29,
        source_title: 'BSEB STET 2023 Computer Science Paper (Code 226)',
        attribution_notes: 'Section: Logic Families & Semiconductor Devices',
      },
      explanation: `**Correct Answer: C (CMOS)**

### Explanation:
**CMOS** pairs an NMOS transistor with a PMOS transistor. Because one transistor is always turned OFF when the other is turned ON, there is no direct path from supply voltage ($V_{DD}$) to ground in steady state. This eliminates static power dissipation and gives CMOS its exceptionally high noise immunity and low power footprint.`,
    },

    // 4. DSA: C++ Inheritance
    {
      topicSlug: 'oops-cpp-inheritance',
      text: 'In Object-Oriented Programming (C++), what fundamental concept enables a derived class to reuse and extend the attributes and member functions of an existing base class?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Encapsulation', isCorrect: false },
        { key: 'B', text: 'Data Abstraction', isCorrect: false },
        { key: 'C', text: 'Inheritance', isCorrect: true },
        { key: 'D', text: 'Polymorphism', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 37,
        source_title: 'BSEB STET 2024 Computer Science Question Paper (Code 226)',
        attribution_notes: 'Section: Object-Oriented Programming with C++',
      },
      explanation: `**Correct Answer: C (Inheritance)**

### Explanation:
- **Inheritance:** Enables code reusability by allowing a child class to inherit fields and methods from a parent class (\`class Derived : public Base\`).
- **Encapsulation:** Bundling data and functions together into a single unit (class) while restricting direct outside access.
- **Abstraction:** Hiding complex implementation details and showing only essential features.
- **Polymorphism:** Ability of an entity to take multiple forms (e.g., function overloading, virtual functions).`,
    },

    // 5. DBMS: Primary Key
    {
      topicSlug: 'relational-keys-primary',
      text: 'In relational database modeling, an attribute or minimal candidate key chosen to uniquely identify each tuple (record) in a relation and strictly prohibited from containing NULL values is known as the:',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Foreign Key', isCorrect: false },
        { key: 'B', text: 'Primary Key', isCorrect: true },
        { key: 'C', text: 'Secondary Index Key', isCorrect: false },
        { key: 'D', text: 'Surrogate Key', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 44,
        source_title: 'Official BSEB STET 2023 Paper II (Code 226)',
        attribution_notes: 'Section: Relational Integrity Constraints',
      },
      explanation: `**Correct Answer: B (Primary Key)**

### Explanation:
According to the **Entity Integrity Rule**:
1. Every relation must have a designated **Primary Key**.
2. No attribute of a primary key can be **NULL**, because a null value cannot uniquely identify a physical tuple.
- *Foreign Key* enforces referential integrity by referencing a candidate/primary key in another table.`,
    },

    // 6. DBMS: Durability
    {
      topicSlug: 'acid-transactions-durability',
      text: 'Which ACID property of database transactions ensures that once a transaction successfully commits, its modifications are permanently recorded in non-volatile storage and survive any subsequent system or hardware failure?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Atomicity', isCorrect: false },
        { key: 'B', text: 'Consistency', isCorrect: false },
        { key: 'C', text: 'Isolation', isCorrect: false },
        { key: 'D', text: 'Durability', isCorrect: true },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 52,
        source_title: 'BSEB STET 2024 Paper II Computer Science',
        attribution_notes: 'Section: Transaction Processing & Recovery',
      },
      explanation: `**Correct Answer: D (Durability)**

### Explanation:
The ACID properties:
- **Atomicity (All-or-Nothing):** Entire transaction succeeds or is completely rolled back.
- **Consistency:** Database transitions from one valid state satisfying all integrity constraints to another.
- **Isolation:** Concurrently executing transactions do not interfere with each other.
- **Durability (Permanence):** Committed updates are written to Write-Ahead Logs (WAL) and disk, guaranteeing survival across power outages or operating system crashes.`,
    },

    // 7. OS: Swapping
    {
      topicSlug: 'process-swapping-memory',
      text: 'The operating system mechanism of temporarily moving an entire suspended or idle process from main physical RAM to secondary storage (swap disk) to free memory for other active processes is termed:',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Thrashing', isCorrect: false },
        { key: 'B', text: 'Swapping', isCorrect: true },
        { key: 'C', text: 'Paging', isCorrect: false },
        { key: 'D', text: 'Fragmentation', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 28,
        source_title: 'Official BSEB STET 2023 Paper II (Code 226)',
        attribution_notes: 'Section: Operating Systems (Memory Management)',
      },
      explanation: `**Correct Answer: B (Swapping)**

### Explanation:
**Swapping** is managed by the Medium-Term Scheduler:
- **Swap-out:** Moving an entire process from physical memory to the swap space on secondary disk.
- **Swap-in:** Bringing the process back into main memory when CPU resources become available.
*Note:* Paging operates at the granularity of individual fixed-size pages, whereas traditional swapping operates on the entire process address space.`,
    },

    // 8. OS: Access Matrix Model
    {
      topicSlug: 'os-protection-security',
      text: 'In operating system security architecture, what formal conceptual model uses rows to represent protection domains and columns to represent system resources (objects) to define precise access rights?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'Access Matrix Model', isCorrect: true },
        { key: 'B', text: 'Resource Allocation Graph', isCorrect: false },
        { key: 'C', text: 'Wait-For Graph', isCorrect: false },
        { key: 'D', text: 'Peterson\'s Algorithm', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 33,
        source_title: 'Official BSEB STET 2023 Paper II (Code 226)',
        attribution_notes: 'Section: OS Security & Protection',
      },
      explanation: `**Correct Answer: A (Access Matrix Model)**

### Explanation:
The **Access Matrix Model** is a mathematical abstraction for computer protection:
- **Rows:** Protection Domains (Users, Processes).
- **Columns:** Objects (Files, Devices, Memory regions).
- **Entries $\\text{Matrix}[i, j]$:** Set of access rights (e.g., Read, Write, Execute).
When implemented by column, it yields **Access Control Lists (ACLs)**; when implemented by row, it yields **Capabilities**.`,
    },

    // 9. Networks: Star Topology
    {
      topicSlug: 'network-topologies-devices',
      text: 'Which physical network topology connects all peripheral nodes through dedicated point-to-point links directly to a central networking device such as a multi-port switch or hub?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Ring Topology', isCorrect: false },
        { key: 'B', text: 'Bus Topology', isCorrect: false },
        { key: 'C', text: 'Star Topology', isCorrect: true },
        { key: 'D', text: 'Mesh Topology', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 67,
        source_title: 'BSEB STET 2024 Computer Science Paper (Code 226)',
        attribution_notes: 'Section: Computer Networks (LAN Topologies)',
      },
      explanation: `**Correct Answer: C (Star Topology)**

### Explanation:
In a **Star Topology**:
- Each network host is connected via a dedicated cable to a central hub or switch.
- Failure of a single host cable affects only that host, not the entire network.
- It is the predominant topology used in modern Ethernet LANs (10BASE-T, 100BASE-TX, 1000BASE-T).`,
    },

    // 10. Networks: Fiber Optic Cable
    {
      topicSlug: 'transmission-media-cables',
      text: 'Which physical transmission medium transmits data as modulated light pulses through glass or plastic cores, offering the highest bandwidth capacity and total immunity to Electromagnetic Interference (EMI)?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Unshielded Twisted Pair (UTP)', isCorrect: false },
        { key: 'B', text: 'Coaxial Cable', isCorrect: false },
        { key: 'C', text: 'Fiber-Optic Cable', isCorrect: true },
        { key: 'D', text: 'Shielded Twisted Pair (STP)', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 73,
        source_title: 'Official BSEB STET 2023 Paper II (Code 226)',
        attribution_notes: 'Section: Physical Transmission Media',
      },
      explanation: `**Correct Answer: C (Fiber-Optic Cable)**

### Explanation:
**Fiber-optic cables** guide light using the physical principle of **Total Internal Reflection**.
Key advantages:
1. Extremely high data transfer rates (Gbps to Tbps).
2. Transmission over dozens of kilometers without repeaters.
3. Total electrical insulation: zero susceptibility to lightning, radio interference, or electromagnetic crosstalk.`,
    },

    // 11. Networks: Presentation Layer
    {
      topicSlug: 'osi-presentation-session',
      text: 'In the OSI 7-layer architectural model, which layer handles syntactic representation, data encryption/decryption, character set conversion (e.g., ASCII to EBCDIC), and data compression?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Transport Layer', isCorrect: false },
        { key: 'B', text: 'Session Layer', isCorrect: false },
        { key: 'C', text: 'Presentation Layer', isCorrect: true },
        { key: 'D', text: 'Application Layer', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 78,
        source_title: 'Official BSEB STET 2023 Paper II (Code 226)',
        attribution_notes: 'Section: OSI Reference Model Layers',
      },
      explanation: `**Correct Answer: C (Presentation Layer)**

### Explanation:
The **Presentation Layer (Layer 6)** acts as the translator for the network:
- **Translation:** Interoperability between different data representations.
- **Encryption:** Protecting confidential information before transmission (SSL/TLS cryptographic presentation).
- **Compression:** Reducing data size to optimize transmission bandwidth.`,
    },

    // 12. Networks: ARPANET
    {
      topicSlug: 'network-topologies-devices',
      text: 'Which pioneering packet-switching network funded by the US Department of Defense officially adopted TCP/IP on January 1, 1983 ("Flag Day"), creating the technical origin of the modern Internet?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'ARPANET', isCorrect: true },
        { key: 'B', text: 'BITNET', isCorrect: false },
        { key: 'C', text: 'NSFNET', isCorrect: false },
        { key: 'D', text: 'ALOHANET', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 82,
        source_title: 'BSEB STET 2024 Computer Science Paper (Code 226)',
        attribution_notes: 'Section: Internet History & Protocol Origins',
      },
      explanation: `**Correct Answer: A (ARPANET)**

### Explanation:
**ARPANET** (Advanced Research Projects Agency Network) was created in 1969. On January 1, 1983, it replaced the older NCP (Network Control Program) with **TCP/IP**, marking the official technical birth of the Internet.`,
    },

    // 13. Software Engineering: SQA
    {
      topicSlug: 'sqa-process-metrics',
      text: 'What is the primary objective of Software Quality Assurance (SQA) throughout the Software Development Life Cycle (SDLC)?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: 'To rewrite poor source code written by junior programmers', isCorrect: false },
        { key: 'B', text: 'To systematically monitor, audit, and improve software engineering processes and methodologies to ensure quality standards', isCorrect: true },
        { key: 'C', text: 'To manually test every line of source code before each production release', isCorrect: false },
        { key: 'D', text: 'To estimate financial salaries for software developers', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper II - Computer Science (Code 226)',
        original_question_number: 95,
        source_title: 'BSEB STET 2024 Paper II (Code 226)',
        attribution_notes: 'Section: Software Engineering & Quality Management',
      },
      explanation: `**Correct Answer: B (To systematically monitor, audit, and improve processes and methodologies)**

### Explanation:
- **Software Quality Assurance (SQA)** is a **process-oriented, preventative** discipline. It ensures that the development process follows verified standards, procedures, and audits to prevent bugs from occurring.
- **Software Quality Control (QC)**, by contrast, is **product-oriented** (testing) and focuses on identifying defects in the actual finished software product.`,
    },

    // 14. Art of Teaching: Bloom's Taxonomy Objectives
    {
      topicSlug: 'instructional-objectives-domains',
      text: 'Bloom\'s Taxonomy of Educational Objectives is primarily utilized by educators for which essential pedagogical purpose?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Formulating, categorizing, and structuring clear instructional learning objectives', isCorrect: true },
        { key: 'B', text: 'Determining school fee schedules and physical plant budgets', isCorrect: false },
        { key: 'C', text: 'Enforcing disciplinary classroom punishment measures', isCorrect: false },
        { key: 'D', text: 'Purchasing hardware equipment for science laboratories', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 104,
        source_title: 'Official BSEB STET 2023 Art of Teaching Paper',
        attribution_notes: 'Common Section: Pedagogical Objectives',
      },
      explanation: `**Correct Answer: A (Formulating, categorizing, and structuring instructional learning objectives)**

### Explanation:
Benjamin Bloom (1956) and Anderson/Krathwohl (2001) established Bloom's Taxonomy to help curriculum designers and classroom teachers specify what learners are expected to know, understand, and perform across Cognitive, Affective, and Psychomotor domains.`,
    },

    // 15. Art of Teaching: Microteaching Core Characteristics
    {
      topicSlug: 'microteaching-skills-cycle',
      text: 'Which of the following sets of parameters accurately characterizes a standard Microteaching session developed for teacher training?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Large class size (40–60 pupils), full syllabus, and 45-minute lecture duration', isCorrect: false },
        { key: 'B', text: 'Scaled-down class size (5–10 pupils), single targeted teaching skill, and short duration (5–10 minutes)', isCorrect: true },
        { key: 'C', text: 'Unsupervised classroom delivery with zero feedback mechanism', isCorrect: false },
        { key: 'D', text: 'Exclusively self-study without any peer or supervisor observation', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 110,
        source_title: 'Official BSEB STET 2023 Art of Teaching Paper',
        attribution_notes: 'Unit: Microteaching & Teacher Education',
      },
      explanation: `**Correct Answer: B (Scaled-down class size, single skill, and short duration)**

### Explanation:
**Microteaching** (pioneered by Dwight W. Allen at Stanford University in 1963) is defined as a "scaled-down teaching encounter in class size and class time":
- Class size: 5 to 10 peers/students.
- Duration: 5 to 10 minutes.
- Scope: 1 specific instructional skill (e.g., Blackboard writing, Questioning, Stimulus variation).`,
    },

    // 16. Art of Teaching: Stimulus Variation
    {
      topicSlug: 'microteaching-skills-cycle',
      text: 'When a teacher purposefully alters vocal pitch, pauses for dramatic effect, uses body gestures, and moves purposefully across the room to capture and maintain student engagement, which microteaching skill is demonstrated?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Skill of Probing Questions', isCorrect: false },
        { key: 'B', text: 'Skill of Stimulus Variation', isCorrect: true },
        { key: 'C', text: 'Skill of Reinforcement', isCorrect: false },
        { key: 'D', text: 'Skill of Closure', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 115,
        source_title: 'BSEB STET 2024 Art of Teaching Paper',
        attribution_notes: 'Section: Core Microteaching Skills',
      },
      explanation: `**Correct Answer: B (Skill of Stimulus Variation)**

### Explanation:
The **Skill of Stimulus Variation** involves behaviors intended to minimize pupil boredom and maximize attentiveness:
1. Teacher movement (kinetic movement).
2. Teacher gestures (hand and facial expressions).
3. Changes in speech pattern (volume, tone, speed).
4. Focusing behaviors (verbal and gestural highlighting).
5. Pausing (silence to provoke reflection).`,
    },

    // 17. Art of Teaching: Re-planning Step
    {
      topicSlug: 'microteaching-cycle',
      text: 'In the standard microteaching cycle (Teach → Feedback → ? → Re-teach → Re-feedback), what is the immediate sequential step taken by the trainee teacher upon receiving feedback from observers?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Re-planning', isCorrect: true },
        { key: 'B', text: 'Re-teaching', isCorrect: false },
        { key: 'C', text: 'Summative Testing', isCorrect: false },
        { key: 'D', text: 'Peer Assessment', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 118,
        source_title: 'Official BSEB STET 2023 Art of Teaching Paper',
        attribution_notes: 'Section: Microteaching Cycle Stages',
      },
      explanation: `**Correct Answer: A (Re-planning)**

### Explanation:
The complete Indian NCERT Microteaching Cycle:
1. **Teach** (6 min)
2. **Feedback** (6 min)
3. **Re-planning** (12 min) - Trainee redesigns the micro-lesson based on observer critique
4. **Re-teach** (6 min)
5. **Re-feedback** (6 min)
Total = **36 minutes**.`,
    },

    // 18. Art of Teaching: Lesson Plan Level
    {
      topicSlug: 'lesson-planning-levels',
      text: 'Which educational planning document provides a detailed, structured outline of teaching-learning activities, objectives, and evaluation items intended specifically for a single instructional class period (40–45 minutes)?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'Annual Scheme of Work (Year Plan)', isCorrect: false },
        { key: 'B', text: 'Unit Plan', isCorrect: false },
        { key: 'C', text: 'Daily Lesson Plan', isCorrect: true },
        { key: 'D', text: 'Curriculum Framework', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Art of Teaching',
        original_question_number: 106,
        source_title: 'BSEB STET 2024 Art of Teaching Paper',
        attribution_notes: 'Section: Instructional Planning & Delivery',
      },
      explanation: `**Correct Answer: C (Daily Lesson Plan)**

### Explanation:
- **Curriculum:** Broad national or state policy framework for an entire stage of education.
- **Year Plan:** Macro allocation of weeks and months across subjects for the academic session.
- **Unit Plan:** Cluster of related lessons around a unified central theme.
- **Daily Lesson Plan:** Micro-level roadmap designed for a single class session with specific behavioral objectives and activities.`,
    },

    // 19. Paper I Math: Sum and Product Word Problem
    {
      topicSlug: 'quadratic-word-problems',
      text: 'The sum of two natural numbers is 27 and their product is 182. What are the two numbers?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '12 and 15', isCorrect: false },
        { key: 'B', text: '13 and 14', isCorrect: true },
        { key: 'C', text: '11 and 16', isCorrect: false },
        { key: 'D', text: '10 and 17', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I - Secondary Mathematics (Classes 9-10)',
        original_question_number: 31,
        source_title: 'Official BSEB STET 2023 Paper I Mathematics',
        attribution_notes: 'Section: Quadratic Equations & Algebra',
      },
      explanation: `**Correct Answer: B (13 and 14)**

### Explanation:
Let the two numbers be $x$ and $y$.
Given:
1. $x + y = 27 \\implies y = 27 - x$
2. $x \\cdot y = 182$

Substitute $y$:
$$x(27 - x) = 182$$
$$27x - x^2 = 182$$
$$x^2 - 27x + 182 = 0$$

Factorize:
$$x^2 - 13x - 14x + 182 = 0$$
$$(x - 13)(x - 14) = 0 \\implies x = 13 \\text{ or } x = 14$$
Thus, the two numbers are **13 and 14**.`,
    },

    // 20. Paper I Math: Trigonometry Value
    {
      topicSlug: 'trigonometry-ratios-identities',
      text: 'What is the exact trigonometric equivalent value of the expression: (2 tan 30°) / (1 + tan² 30°)?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: 'sin 60°', isCorrect: true },
        { key: 'B', text: 'cos 60°', isCorrect: false },
        { key: 'C', text: 'tan 60°', isCorrect: false },
        { key: 'D', text: 'sin 30°', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I - Secondary Mathematics (Classes 9-10)',
        original_question_number: 48,
        source_title: 'BSEB STET 2024 Paper I Mathematics',
        attribution_notes: 'Section: Trigonometry Ratios & Identities',
      },
      explanation: `**Correct Answer: A (sin 60°)**

### Explanation:
Recall the standard double-angle identity:
$$\\sin(2\\theta) = \\frac{2 \\tan \\theta}{1 + \\tan^2 \\theta}$$
Substituting $\\theta = 30^\\circ$:
$$\\frac{2 \\tan 30^\\circ}{1 + \\tan^2 30^\\circ} = \\sin(2 \\times 30^\\circ) = \\sin 60^\\circ$$

Direct calculation:
$$\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$$
$$\\frac{2 \\cdot \\frac{1}{\\sqrt{3}}}{1 + \\left( \\frac{1}{\\sqrt{3}} \\right)^2} = \\frac{\\frac{2}{\\sqrt{3}}}{1 + \\frac{1}{3}} = \\frac{\\frac{2}{\\sqrt{3}}}{\\frac{4}{3}} = \\frac{2}{\\sqrt{3}} \\times \\frac{3}{4} = \\frac{\\sqrt{3}}{2} = \\sin 60^\\circ$$`,
    },

    // 21. Paper I Math: Circle Alternate Segment Theorem
    {
      topicSlug: 'circles-tangents-theorems',
      text: 'In a circle with center O, AC is a diameter and AB is a chord such that ∠ACB = 50°. If line AT is tangent to the circle at point A, what is the measure of ∠BAT?',
      difficulty: 'medium',
      options: [
        { key: 'A', text: '40°', isCorrect: false },
        { key: 'B', text: '50°', isCorrect: true },
        { key: 'C', text: '60°', isCorrect: false },
        { key: 'D', text: '90°', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2023,
        paper: 'Paper I - Secondary Mathematics (Classes 9-10)',
        original_question_number: 55,
        source_title: 'Official BSEB STET 2023 Paper I Mathematics',
        attribution_notes: 'Section: Geometry of Circles & Tangents',
      },
      explanation: `**Correct Answer: B (50°)**

### Explanation:
By the **Alternate Segment Theorem**:
"The angle between a tangent and a chord through the point of contact is equal to the angle subtended by the chord in the alternate segment."
Here:
- $AT$ is tangent at point $A$.
- $AB$ is the chord drawn from the point of contact $A$.
- $\\angle ACB$ is the angle subtended by chord $AB$ in the alternate segment.
Therefore:
$$\\angle BAT = \\angle ACB = 50^\\circ$$`,
    },

    // 22. Other Skills: Prime Squares Series
    {
      topicSlug: 'prime-number-series',
      text: 'Find the next missing number in the sequence: 4, 9, 25, 49, 121, ___ ?',
      difficulty: 'easy',
      options: [
        { key: 'A', text: '144', isCorrect: false },
        { key: 'B', text: '169', isCorrect: true },
        { key: 'C', text: '196', isCorrect: false },
        { key: 'D', text: '225', isCorrect: false },
      ],
      source: {
        exam_name: 'Bihar STET',
        year: 2024,
        paper: 'Paper I & II - Other Skills (Logical Reasoning)',
        original_question_number: 147,
        source_title: 'BSEB STET 2024 Logical Reasoning Section',
        attribution_notes: 'Section: Number Patterns & Series',
      },
      explanation: `**Correct Answer: B (169)**

### Explanation:
Examine the pattern:
- $2^2 = 4$
- $3^2 = 9$
- $5^2 = 25$
- $7^2 = 49$
- $11^2 = 121$

The base numbers are the sequence of consecutive **prime numbers**: $2, 3, 5, 7, 11$.
The next prime number after 11 is **13**.
$$13^2 = 169$$
Hence, the missing number is **169**.`,
    },
  ];

  console.log(`Ingesting ${questionsToSeed.length} additional authentic PYQs...`);

  let count = 0;
  for (const q of questionsToSeed) {
    const topicId = topicMap.get(q.topicSlug);
    if (!topicId) {
      console.warn(`⚠ Topic not found for slug: ${q.topicSlug}`);
      continue;
    }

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
      console.error(`Error inserting question: ${qErr?.message}`);
      continue;
    }

    const qId = qData.id;

    // Options
    const optPayload = q.options.map((opt, idx) => ({
      question_id: qId,
      option_key: opt.key,
      option_text: opt.text,
      is_correct: opt.isCorrect,
      sort_order: idx + 1,
    }));
    await supabase.from('question_options').insert(optPayload);

    // Source
    await supabase.from('question_sources').insert({
      question_id: qId,
      exam_name: q.source.exam_name,
      year: q.source.year,
      paper: q.source.paper,
      original_question_number: q.source.original_question_number,
      source_title: q.source.source_title,
      source_type: 'official_paper',
      attribution_notes: q.source.attribution_notes,
    });

    // Explanation
    await supabase.from('explanations').insert({
      question_id: qId,
      content: q.explanation,
      version: 1,
      generation_method: 'manual',
      status: 'published',
    });

    count++;
  }

  console.log(`✅ Successfully seeded ${count} additional authentic PYQs!`);

  const { count: totalCount } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });
  console.log(`📊 Total questions now in live database: ${totalCount}`);
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});

