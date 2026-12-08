import { SubjectData } from '@/components/notes/SubjectNotesReader';

export const SHORT_NOTES_SUBJECTS: SubjectData[] = [
  // ===========================================================================
  // UNIT 1: DIGITAL LOGIC & NUMBER SYSTEMS (Syllabus Unit 1)
  // ===========================================================================
  {
    slug: 'digital-logic',
    name: 'Digital Logic & Number Systems',
    shortName: 'Digital Logic',
    category: 'CS',
    weightage: '8.5%',
    perPaper: '~12.0 questions per paper',
    topics: [
      {
        id: 'dl-1',
        number: '01',
        title: 'Number Systems, Binary Arithmetic & Codes',
        slug: 'number-systems-codes',
        readTime: '7 min',
        summary: 'Base conversions (Binary, Octal, Hexadecimal), 1s and 2s complement, BCD, ASCII, EBCDIC, and Gray code.',
        content: `### 1. Radix / Base Conversions
The value of a number in base $r$ is given by:
$$V = \\sum_{i=0}^{n-1} d_i \\times r^i + \\sum_{j=1}^{m} d_{-j} \\times r^{-j}$$

- **Decimal to Base-$r$:** Integer part divided repeatedly by $r$ (collect remainders bottom-up); fractional part multiplied repeatedly by $r$ (collect integer parts top-down).
- **Binary $\\leftrightarrow$ Octal:** Group binary bits in sets of $3$ ($2^3 = 8$) from the binary point outwards.
- **Binary $\\leftrightarrow$ Hexadecimal:** Group binary bits in sets of $4$ ($2^4 = 16$) from the binary point outwards.

---

### 2. Signed Representation & 2's Complement
For an $n$-bit signed system:
- **1's Complement:** Invert all bits ($0 \\to 1, 1 \\to 0$). Range: $[-(2^{n-1}-1), +(2^{n-1}-1)]$. Suffers from **dual representation of zero** ($+0$ and $-0$).
- **2's Complement:** $1\\text{'s complement} + 1$. Range: $[-2^{n-1}, +(2^{n-1}-1)]$. Exactly **one unique zero**.
- **Overflow Rule:** Addition of two positive numbers yields a negative result, OR addition of two negative numbers yields a positive result.
$$\\text{Overflow} = C_{in} \\oplus C_{out}$$

---

### 3. High-Yield Alphanumeric & Error Codes
| Code | Type | Key Characteristic | STET Exam Focus |
| :--- | :--- | :--- | :--- |
| **BCD (8421)** | Weighted | 4 bits per decimal digit ($0-9$). Invalid codes: $1010$ to $1111$ ($10-15$). | Add $0110_2$ ($6$) when sum $> 9$ or carry out. |
| **Excess-3** | Non-weighted | $\\text{BCD} + 0011_2$. Self-complementing code. | $9$'s complement obtained by bit inversion. |
| **Gray Code** | Unit-distance | Adjacent values differ by exactly **one bit** ($00, 01, 11, 10$). | Minimizes switching noise in shaft encoders & K-maps. |
| **Hamming Code** | Error-correcting | Parity check bits at positions $2^k$ ($1, 2, 4, 8\\dots$). | Single-bit error correction & double-bit detection. |
`,
      },
      {
        id: 'dl-2',
        number: '02',
        title: 'Boolean Algebra, Logic Gates & K-Maps',
        slug: 'boolean-logic-k-maps',
        readTime: '8 min',
        summary: 'De Morgan laws, Universal gates (NAND/NOR), SOP/POS canonical forms, 4-variable K-maps, and Don\'t Care conditions.',
        content: `### 1. Boolean Theorems & De Morgan's Laws
- **De Morgan's First Law:** $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$ (NOR is equivalent to Bubbled AND).
- **De Morgan's Second Law:** $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ (NAND is equivalent to Bubbled OR).
- **Consensus Theorem:** $AB + \\overline{A}C + BC = AB + \\overline{A}C$ (The term $BC$ is redundant).
- **Duality Principle:** Replace $+$ with $\\cdot$, $\\cdot$ with $+$, $0$ with $1$, and $1$ with $0$.

---

### 2. Universal Gates & Implementation Requirements
- **NAND and NOR** are **Universal Gates** because any boolean function can be realized using them alone.
- Minimum NAND gates required:
  - **NOT:** 1
  - **AND:** 2
  - **OR:** 3
  - **NOR:** 4
  - **XOR:** 4 ($A\\overline{B} + \\overline{A}B$)
  - **XNOR:** 5 (or 4 if inverted output available)

---

### 3. Karnaugh Maps (K-Maps) & Don't Care Conditions
- **Gray Code Ordering:** Rows and columns must be arranged as $00, 01, 11, 10$ to ensure adjacent cells differ by only one variable.
- **Grouping Hierarchy:** Octet ($8$ cells $\\to$ eliminates $3$ variables) $>$ Quad ($4$ cells $\\to$ eliminates $2$ variables) $>$ Pair ($2$ cells $\\to$ eliminates $1$ variable).
- **Don't Care ($d$ or $X$):** Grouped only when it helps create a larger group to minimize literals; never grouped in isolation.
`,
      },
      {
        id: 'dl-3',
        number: '03',
        title: 'Combinational Circuits, Adders & Multiplexers',
        slug: 'combinational-circuits-adders-mux',
        readTime: '7 min',
        summary: 'Half Adder, Full Adder, Carry Lookahead, Multiplexers (MUX), Decoders, Encoders, Priority Encoders, and PLAs/PLDs.',
        content: `### 1. Adders and Subtractors
- **Half Adder:** Sum $= A \\oplus B$, Carry $= A \\cdot B$. (Requires 1 XOR + 1 AND).
- **Full Adder:** Sum $= A \\oplus B \\oplus C_{in}$, Carry $= AB + BC_{in} + AC_{in}$. (Requires 2 Half Adders + 1 OR gate).
- **Carry Lookahead Adder (CLA):** Eliminates ripple carry delay. Generates carry signals in parallel:
  $$G_i = A_i B_i \\quad (\\text{Carry Generate}), \\quad P_i = A_i \\oplus B_i \\quad (\\text{Carry Propagate})$$

---

### 2. Multiplexers (MUX) & Decoders
- **Multiplexer ($2^n \\times 1$):** Data selector with $2^n$ data inputs, $n$ select lines, and $1$ output. An $n$-variable boolean function can be implemented with a $2^{n-1} \\times 1$ MUX.
- **Decoder ($n \\times 2^n$):** Converts $n$ binary inputs into $2^n$ unique minterm outputs.
- **Priority Encoder:** If multiple inputs are active high, output corresponds to the highest-priority input index.
- **PLA vs PAL vs ROM:**
  - **ROM:** Fixed AND array (full decoder), Programmable OR array.
  - **PAL:** Programmable AND array, Fixed OR array (faster).
  - **PLA:** Programmable AND array, Programmable OR array (most flexible).
`,
      },
      {
        id: 'dl-4',
        number: '04',
        title: 'Sequential Circuits, Flip-Flops & Counters',
        slug: 'sequential-circuits-flip-flops',
        readTime: '8 min',
        summary: 'Latches vs Flip-Flops, SR, JK, D, T excitation tables, Race-Around condition, Master-Slave, and Ripple vs Synchronous counters.',
        content: `### 1. Flip-Flop Characteristic & Excitation Equations
| Flip-Flop | Characteristic Equation | Excitation ($Q \\to Q_{next}$) | Key Trap / Focus |
| :--- | :--- | :--- | :--- |
| **SR** | $Q_{next} = S + \\overline{R}Q$ (Condition: $SR = 0$) | $0\\to 0: S=0, R=X$; $0\\to 1: S=1, R=0$; $1\\to 0: S=0, R=1$; $1\\to 1: S=X, R=0$ | $S=1, R=1$ is **Indeterminate / Forbidden** |
| **JK** | $Q_{next} = J\\overline{Q} + \\overline{K}Q$ | $0\\to 0: J=0, X$; $0\\to 1: J=1, X$; $1\\to 0: X, K=1$; $1\\to 1: X, K=0$ | $J=1, K=1$ toggles output ($Q_{next} = \\overline{Q}$) |
| **D** | $Q_{next} = D$ | $0\\to 0: D=0$; $0\\to 1: D=1$; $1\\to 0: D=0$; $1\\to 1: D=1$ | Delay / Transparent latch. Used in registers |
| **T** | $Q_{next} = T \\oplus Q$ | $0\\to 0: T=0$; $0\\to 1: T=1$; $1\\to 0: T=1$; $1\\to 1: T=0$ | Frequency divider ($T=1 \\implies f_{out} = f_{in}/2$) |

---

### 2. Race-Around Condition & Solutions
- Occurs in level-triggered JK flip-flops when $J=1, K=1$ and the clock pulse width $t_p > t_{pd}$ (propagation delay of the gate). The output oscillates uncontrollably.
- **Remedies:** Edge-triggering, using narrow pulses ($t_p < t_{pd}$), or **Master-Slave JK Flip-Flop**.

---

### 3. Counters Design
- **Asynchronous (Ripple) Counter:** Clock of stage $i+1$ is derived from output $Q_i$ of stage $i$. Propagation delay accumulates ($n \\times t_{pd}$).
- **Synchronous Counter:** Clock is applied simultaneously to all flip-flops. Maximum operating frequency is much higher.
- **Modulus ($MOD-N$):** Requires $n$ flip-flops where $2^{n-1} < N \\le 2^n$. Number of unused states $= 2^n - N$.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 2: COMPUTER ORGANIZATION & ARCHITECTURE (COA) (Syllabus Unit 2)
  // ===========================================================================
  {
    slug: 'coa',
    name: 'Computer Organization & Architecture',
    shortName: 'COA',
    category: 'CS',
    weightage: '10.6%',
    perPaper: '~15.6 questions per paper',
    topics: [
      {
        id: 'coa-1',
        number: '01',
        title: 'Memory Hierarchy, Cache Mapping & AMAT',
        slug: 'memory-hierarchy-cache',
        readTime: '8 min',
        summary: 'SRAM vs DRAM, Cache mapping (Direct, Fully Associative, Set-Associative), Hit ratio, and Average Memory Access Time.',
        content: `### 1. Memory Hierarchy Architecture
$$\\text{CPU Registers} \\to \\text{Cache (L1, L2, L3)} \\to \\text{Main Memory (RAM)} \\to \\text{Secondary Storage (SSD / HDD)}$$

- **SRAM (Static RAM):** 6 transistors/flip-flop, no refresh cycles, faster access ($1-5\\text{ ns}$), higher cost. Used in **Cache**.
- **DRAM (Dynamic RAM):** 1 transistor + 1 capacitor, requires periodic electrical refresh ($64\\text{ ms}$), higher density, lower cost. Used in **Main Memory**.

---

### 2. Cache Mapping Techniques
For Main Memory size $2^m$ bytes and Cache size $2^c$ bytes with block size $2^b$ bytes:
1. **Direct Mapping:** Block $j$ of memory maps to cache line $(j \\bmod N)$. Address split: $[\\text{Tag} \\mid \\text{Line Index} \\mid \\text{Block Offset}]$. Fast but high conflict misses.
2. **Fully Associative:** Block can place into **any** free line. Address split: $[\\text{Tag} \\mid \\text{Block Offset}]$. Zero conflict misses, but requires expensive parallel comparator hardware.
3. **$K$-Way Set-Associative:** Cache divided into sets of $K$ lines. Block maps to set $(j \\bmod S)$. Address split: $[\\text{Tag} \\mid \\text{Set Index} \\mid \\text{Block Offset}]$.

---

### 3. Performance & AMAT Formula
Average Memory Access Time (AMAT):
$$\\text{AMAT} = H \\cdot T_c + (1 - H) \\cdot (T_c + T_m)$$
where $H$ is cache hit ratio, $T_c$ is cache access time, and $T_m$ is memory miss penalty.
`,
      },
      {
        id: 'coa-2',
        number: '02',
        title: 'Instruction Cycles, Addressing Modes & Hazards',
        slug: 'addressing-modes-pipelining',
        readTime: '8 min',
        summary: 'Immediate, Direct, Indirect, Register, Indexed, Relative addressing modes, RISC vs CISC, and Pipelining hazards.',
        content: `### 1. High-Yield Addressing Modes Summary
| Mode | Effective Address (EA) | Example Syntax | STET Exam Focus |
| :--- | :--- | :--- | :--- |
| **Immediate** | Operand is within instruction | $\\text{MOV R1, \\#25}$ | Constant values; no memory reference needed |
| **Direct / Absolute** | $\\text{EA} = \\text{Address Field}$ | $\\text{LOAD R1, [1000]}$ | Single memory access |
| **Indirect** | $\\text{EA} = [\\text{Address Field}]$ | $\\text{LOAD R1, @1000}$ | Pointers; requires **two** memory accesses |
| **Register Indirect** | $\\text{EA} = [\\text{Register}]$ | $\\text{LOAD R1, (R2)}$ | Fast pointer dereferencing |
| **PC-Relative** | $\\text{EA} = \\text{PC} + \\text{Offset}$ | $\\text{JMP +12}$ | Position-independent code, conditional branching |
| **Indexed** | $\\text{EA} = \\text{Base} + \\text{Index Reg}$ | $\\text{MOV R1, 2000(IX)}$ | Array indexing and record access |

---

### 2. Pipelining & Pipeline Hazards
Ideal Speedup with $k$ stages and $n$ instructions:
$$S = \\frac{n \\cdot k}{k + n - 1} \\approx k \\quad (\\text{for } n \\gg k)$$

- **Structural Hazards:** Hardware resource conflict (e.g. unified memory accessed simultaneously for instruction fetch and data operand). Solution: Separate instruction & data caches (Harvard Architecture).
- **Data Hazards (RAW, WAR, WAW):** Instruction depends on result of a previous uncompleted instruction. Solution: **Operand Forwarding / Bypassing**, stalling (NOPs).
- **Control Hazards:** Caused by branch and jump instructions modifying the Program Counter. Solution: Branch prediction, Delayed branching.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 3: PROGRAMMING & DATA STRUCTURES (Syllabus Unit 3)
  // ===========================================================================
  {
    slug: 'dsa',
    name: 'Programming & Data Structures',
    shortName: 'Data Structures',
    category: 'CS',
    weightage: '11.5%',
    perPaper: '~17.0 questions per paper',
    topics: [
      {
        id: 'dsa-1',
        number: '01',
        title: 'Arrays, Row-Major / Column-Major & Sparse Matrices',
        slug: 'arrays-matrices-addressing',
        readTime: '7 min',
        summary: '1D & 2D array address formulas (Row-Major vs Column-Major), Sparse matrix 3-tuple representation, and polynomial addition.',
        content: `### 1. Array Address Derivation Formulas
For a 2D array $A[R_1\\dots R_2][C_1\\dots C_2]$ with element size $w$ and base address $B$:
- **Row-Major Order (C/C++):** Elements stored row by row.
$$\\text{Loc}(A[i][j]) = B + \\Big[ (i - R_1) \\times (C_2 - C_1 + 1) + (j - C_1) \\Big] \\times w$$
- **Column-Major Order (Fortran/MATLAB):** Elements stored column by column.
$$\\text{Loc}(A[i][j]) = B + \\Big[ (j - C_1) \\times (R_2 - R_1 + 1) + (i - R_1) \\Big] \\times w$$

---

### 2. Sparse Matrices
- A matrix where the majority of elements are zero.
- **3-Tuple Representation:** Each non-zero element is stored as $(Row, Column, Value)$. Saves significant memory when non-zero elements are $< 20\\%$.
`,
      },
      {
        id: 'dsa-2',
        number: '02',
        title: 'Stacks, Queues, Postfix Evaluation & Recursion',
        slug: 'stacks-queues-expressions',
        readTime: '8 min',
        summary: 'LIFO vs FIFO, Infix to Postfix conversion, Postfix evaluation algorithm, Circular queue full condition, and Deque.',
        content: `### 1. Stacks & Expression Evaluation
- **Stack (LIFO):** Primitive operations $\\text{Push}$ and $\\text{Pop}$ in $O(1)$.
- **Infix to Postfix Algorithm:** Uses an operator stack. Higher precedence operators popped before lower precedence; left-associative operators pop equal precedence operators.
- **Postfix Evaluation:**
  - Read token left to right.
  - If operand $\\to$ Push to stack.
  - If operator $\\to$ Pop $op_2$, pop $op_1$, compute $(op_1 \\text{ operator } op_2)$, and push result back.

---

### 2. Queues & Circular Queue Boundary Conditions
For array size $N$ with indices $0$ to $N-1$:
- **Linear Queue:** Suffer from false overflow when rear reaches $N-1$ even if front $> 0$.
- **Circular Queue:**
  - Initialize: $\\text{front} = -1, \\text{rear} = -1$.
  - **Full Condition:** $(\\text{rear} + 1) \\bmod N == \\text{front}$.
  - **Empty Condition:** $\\text{front} == -1$.
  - Next position: $\\text{pos} = (\\text{pos} + 1) \\bmod N$.
`,
      },
      {
        id: 'dsa-3',
        number: '03',
        title: 'Trees, BST, AVL Trees & Traversals',
        slug: 'trees-bst-avl-traversals',
        readTime: '8 min',
        summary: 'Binary Tree properties, Inorder, Preorder, Postorder traversals, BST insertion/deletion, and AVL balance factor rotations.',
        content: `### 1. Binary Tree Mathematical Properties
- Maximum nodes at level $i$: $2^i$ (root at level $0$).
- Maximum nodes in binary tree of height $h$: $2^{h+1} - 1$.
- Relation between leaves ($L$) and nodes with degree 2 ($n_2$):
$$L = n_2 + 1$$

---

### 2. Tree Traversals
- **In-order (Left, Root, Right):** Produces strictly monotonic **ascending sorted order** for any Binary Search Tree (BST).
- **Pre-order (Root, Left, Right):** Root processed first; useful for copying/serializing a tree.
- **Post-order (Left, Right, Root):** Children processed before root; useful for bottom-up cleanup/deletion.

---

### 3. AVL Trees (Height-Balanced BST)
- Balance Factor: $BF = \\text{Height}(\\text{Left Subtree}) - \\text{Height}(\\text{Right Subtree}) \\in \\{-1, 0, +1\\}$.
- **Rotations:**
  - **LL:** Right rotation.
  - **RR:** Left rotation.
  - **LR:** Left rotation on left child, then Right rotation on root.
  - **RL:** Right rotation on right child, then Left rotation on root.
- Worst-case Search, Insertion, Deletion time: strictly $O(\\log n)$.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 4: DESIGN & ANALYSIS OF ALGORITHMS (Syllabus Unit 4)
  // ===========================================================================
  {
    slug: 'algorithms',
    name: 'Design & Analysis of Algorithms',
    shortName: 'Algorithms',
    category: 'CS',
    weightage: '6.5%',
    perPaper: '~9.5 questions per paper',
    topics: [
      {
        id: 'algo-1',
        number: '01',
        title: 'Asymptotic Notations & Master Theorem',
        slug: 'asymptotic-notations-recurrences',
        readTime: '7 min',
        summary: 'Big-O, Omega, Theta definitions, Master Theorem cases, and recursion tree method for divide-and-conquer recurrences.',
        content: `### 1. Asymptotic Notations
- **Big-O ($O$):** Asymptotic Upper Bound. $f(n) = O(g(n))$ if $\\exists c > 0, n_0 \\ge 0$ such that $f(n) \\le c \\cdot g(n) \\; \\forall n \\ge n_0$.
- **Big-Omega ($\\Omega$):** Asymptotic Lower Bound. $f(n) \\ge c \\cdot g(n) \\; \\forall n \\ge n_0$.
- **Big-Theta ($\\Theta$):** Asymptotically Tight Bound. $c_1 g(n) \\le f(n) \\le c_2 g(n)$.

---

### 2. Master Theorem for Divide-and-Conquer
For recurrence $T(n) = a T(n/b) + f(n)$ where $a \\ge 1, b > 1$:
Let $c = \\log_b a$.
1. If $f(n) = O(n^{c - \\epsilon})$ for $\\epsilon > 0$, then $T(n) = \\Theta(n^{\\log_b a})$.
2. If $f(n) = \\Theta(n^c \\log^k n)$ for $k \\ge 0$, then $T(n) = \\Theta(n^{\\log_b a} \\log^{k+1} n)$.
3. If $f(n) = \\Omega(n^{c + \\epsilon})$ and regularity condition holds, then $T(n) = \\Theta(f(n))$.
`,
      },
      {
        id: 'algo-2',
        number: '02',
        title: 'Comparison of Sorting Algorithms & NP-Completeness',
        slug: 'sorting-complexities-np-complete',
        readTime: '8 min',
        summary: 'Time/Space complexities, Stability, In-place properties, Dynamic Programming vs Greedy, and P vs NP vs NP-Complete.',
        content: `### 1. Sorting Algorithms Complexity Matrix
| Algorithm | Best Time | Average Time | Worst Time | Space | Stable? | Method |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Exchanging |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Insertion (Best for small/nearly-sorted) |
| **Merge Sort** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(n)$ | Yes | Divide & Conquer |
| **Quick Sort** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ | No | Partitioning (Worst when already sorted) |
| **Heap Sort** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(1)$ | No | Selection via Binary Heap |

---

### 2. Complexity Classes & NP-Completeness
- **P:** Problems solvable in **polynomial time** $O(n^k)$ by a deterministic Turing Machine.
- **NP:** Problems verifiable in **polynomial time** by a deterministic Turing Machine (or solvable by a non-deterministic TM).
- **NP-Hard:** If any problem in NP can be polynomial-time reduced to it. Does not have to be in NP.
- **NP-Complete:** A problem $X$ is NP-Complete if:
  1. $X \\in \\text{NP}$
  2. Every problem $Y \\in \\text{NP}$ is polynomial-time reducible to $X$ ($Y \\le_p X$).
  - Classic Examples: 3-SAT, Traveling Salesperson (Decision), Hamiltonian Cycle, Vertex Cover, Clique, Subset Sum.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 5: OPERATING SYSTEMS (Syllabus Unit 5)
  // ===========================================================================
  {
    slug: 'os',
    name: 'Operating Systems',
    shortName: 'OS',
    category: 'CS',
    weightage: '14.2%',
    perPaper: '~21.0 questions per paper',
    topics: [
      {
        id: 'os-1',
        number: '01',
        title: 'Intro to OS, Dual Mode & Architecture',
        slug: 'intro-os-types',
        readTime: '6 min',
        summary: 'Operating system purpose, Kernel vs User dual mode, System calls and Monolithic vs Microkernel architecture.',
        content: `### 1. Dual-Mode Operation & System Calls
- **User Mode (Mode bit = 1):** Unprivileged instructions.
- **Kernel / Supervisor Mode (Mode bit = 0):** Privileged instructions (I/O execution, base/limit modification, interrupt management).
- When a user application requests an OS service, it triggers a **Trap / Software Interrupt / System Call**, transitioning mode bit from $1 \\to 0$.

---

### 2. Monolithic vs Microkernel
- **Monolithic Kernel:** All OS services (file system, VMM, device drivers, scheduler) run in single kernel space. High speed, but fault in one driver crashes whole system (e.g. Linux).
- **Microkernel:** Only absolute bare minimum (IPC, low-level scheduling, memory mapping) runs in kernel space; servers (file system, networking) run in user space. High modularity and stability (e.g. Mach, QNX).
`,
      },
      {
        id: 'os-2',
        number: '02',
        title: 'CPU Scheduling Algorithms & Metrics',
        slug: 'cpu-scheduling-algorithms',
        readTime: '8 min',
        summary: 'Preemptive vs Non-preemptive scheduling, Turnaround Time, Waiting Time, FCFS, SJF, SRTF, and Round Robin.',
        content: `### 1. Core Scheduling Performance Metrics
$$\\text{Turnaround Time (TAT)} = \\text{Completion Time} - \\text{Arrival Time}$$
$$\\text{Waiting Time (WT)} = \\text{Turnaround Time} - \\text{Burst Time}$$

---

### 2. High-Yield Scheduling Algorithms
| Algorithm | Preemption | Advantage | Classic Anomaly / Pitfall |
| :--- | :--- | :--- | :--- |
| **FCFS** | Non-preemptive | Simplicity | **Convoy Effect:** Short processes trapped behind CPU-intensive giant |
| **SJF** | Non-preemptive | Gives **minimum average waiting time** | Starvation of long jobs; burst time cannot be predicted |
| **Round Robin** | Preemptive | Optimal for time-sharing systems | If time quantum $q$ is huge $\\to$ FCFS; if $q$ tiny $\\to$ context switch thrashing |
`,
      },
      {
        id: 'os-3',
        number: '03',
        title: 'Deadlocks, Banker\'s Algorithm & Semaphores',
        slug: 'deadlocks-concurrency',
        readTime: '8 min',
        summary: 'Coffman 4 conditions, Deadlock prevention, Banker\'s safety algorithm, Semaphores, and Producer-Consumer problem.',
        content: `### 1. The 4 Coffman Conditions (Must hold simultaneously)
1. **Mutual Exclusion:** Resources cannot be shared.
2. **Hold and Wait:** Process holds one resource while waiting for another.
3. **No Preemption:** Resources cannot be forcibly taken from a process.
4. **Circular Wait:** Closed chain of processes where each waits for a resource held by the next.

---

### 2. Banker's Algorithm (Deadlock Avoidance)
- Computes whether a resource state is **Safe** by finding at least one valid sequence $\\langle P_1, P_2, \\dots, P_n \\rangle$.
- Vectors: $\\text{Need}[i][j] = \\text{Max}[i][j] - \\text{Allocation}[i][j]$.
- Resource request granted only if:
$$\\text{Request}_i \\le \\text{Need}_i \\quad \\text{AND} \\quad \\text{Request}_i \\le \\text{Available}$$
and the resulting hypothetical state remains in a Safe State.
`,
      },
      {
        id: 'os-4',
        number: '04',
        title: 'Virtual Memory, Paging & Page Replacement',
        slug: 'virtual-memory-paging',
        readTime: '8 min',
        summary: 'Paging, TLB, Page Faults, FIFO, LRU, Optimal replacement, Belady\'s Anomaly, and Thrashing working-set model.',
        content: `### 1. Paging & Translation Lookaside Buffer (TLB)
Effective Memory Access Time (EMAT):
$$\\text{EMAT} = h \\cdot (t_{\\text{TLB}} + t_m) + (1 - h) \\cdot (t_{\\text{TLB}} + 2 t_m)$$
where $h$ is TLB hit ratio, $t_{\\text{TLB}}$ is associative lookup time, and $t_m$ is main memory access time.

---

### 2. Page Replacement Algorithms & Belady's Anomaly
- **FIFO:** Replaces oldest page. Suffers from **Belady\'s Anomaly** (increasing page frames increases page faults for certain access strings).
- **Optimal (OPT / MIN):** Replaces page that will not be used for the longest future duration. Serves as theoretical benchmark.
- **LRU (Least Recently Used):** Replaces page unused for longest past duration. Stack algorithm; **immune** to Belady\'s Anomaly.
- **Thrashing:** Occurs when $\\sum \\text{Working Set Sizes} > \\text{Total RAM Frames}$, causing CPU to spend all time swapping pages.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 6: DATABASE MANAGEMENT SYSTEMS (DBMS) (Syllabus Unit 6)
  // ===========================================================================
  {
    slug: 'dbms',
    name: 'Database Management Systems',
    shortName: 'DBMS',
    category: 'CS',
    weightage: '11.9%',
    perPaper: '~17.6 questions per paper',
    topics: [
      {
        id: 'dbms-1',
        number: '01',
        title: '3-Level Architecture, Keys & ER Modeling',
        slug: 'dbms-architecture-keys-er',
        readTime: '7 min',
        summary: 'Physical, Logical, and View levels, Data independence, Super/Candidate/Primary/Foreign keys, and ER cardinalities.',
        content: `### 1. 3-Level ANSI-SPARC Architecture
1. **Physical / Internal Level:** Physical storage on disk, indexing, B-trees, file organization.
2. **Conceptual / Logical Level:** Logical structure of entire database (tables, attributes, relationships, constraints).
3. **External / View Level:** User-specific customized views.
- **Logical Data Independence:** Modifying logical schema without altering external views.
- **Physical Data Independence:** Modifying physical storage/indexing without altering logical schema.

---

### 2. Relational Key Constraints
- **Super Key:** Any set of attributes that uniquely identifies a tuple.
- **Candidate Key:** Minimal Super Key (no proper subset is a super key).
- **Primary Key:** Selected candidate key (cannot contain NULLs).
- **Foreign Key:** References candidate/primary key of another (or same) relation; enforces **Referential Integrity**.
`,
      },
      {
        id: 'dbms-2',
        number: '02',
        title: 'Normalization (1NF to 4NF) & Lossless Joins',
        slug: 'database-normalization',
        readTime: '8 min',
        summary: 'Functional dependencies, 1NF atomic values, 2NF partial dependencies, 3NF transitive dependencies, BCNF, and 4NF multivalued.',
        content: `### 1. Normal Forms Hierarchy
$$\\text{UNF} \\subset 1\\text{NF} \\subset 2\\text{NF} \\subset 3\\text{NF} \\subset \\text{BCNF} \\subset 4\\text{NF}$$

| Normal Form | Violated by / Eliminates | Formal Condition for $X \\to Y$ |
| :--- | :--- | :--- |
| **1NF** | Non-atomic attributes, repeating groups | All attribute values must be atomic / indivisible |
| **2NF** | **Partial functional dependency** (Prime $\\to$ Non-prime) | In 1NF + Every non-prime attribute is fully functionally dependent on every candidate key |
| **3NF** | **Transitive dependency** (Non-prime $\\to$ Non-prime) | For every non-trivial $X \\to Y$: Either **$X$ is a Super Key** OR **$Y$ is a Prime Attribute** |
| **BCNF** | Any determinant that is not a super key | For every non-trivial $X \\to Y$: **$X$ must strictly be a Super Key** |
| **4NF** | **Multivalued dependency** ($X \\twoheadrightarrow Y$) | For every non-trivial $X \\twoheadrightarrow Y$: $X$ must be a Super Key |

---

### 2. Decomposition Properties
- **Lossless-Join Decomposition:** $R_1 \\bowtie R_2 = R$. Condition:
$$(R_1 \\cap R_2) \\to R_1 \\quad \\text{OR} \\quad (R_1 \\cap R_2) \\to R_2$$
- **Dependency Preservation:** $F^+ = (F_1 \\cup F_2)^+$. BCNF decomposition cannot always preserve functional dependencies, but 3NF always can.
`,
      },
      {
        id: 'dbms-3',
        number: '03',
        title: 'Transactions, ACID Properties & Concurrency Control',
        slug: 'transactions-acid-concurrency',
        readTime: '8 min',
        summary: 'Atomicity, Consistency, Isolation, Durability, Serializability, 2-Phase Locking (2PL), Strict 2PL, and Timestamp ordering.',
        content: `### 1. ACID Properties
- **Atomicity:** All-or-nothing (managed by Recovery Manager using undo logs).
- **Consistency:** Preserves database invariants before and after transaction.
- **Isolation:** Execution of one transaction is unaware of concurrent transactions (managed by Concurrency Control Manager).
- **Durability:** Committed changes persist across system crashes (managed by redo logs / write-ahead logging).

---

### 2. Concurrency Control & Two-Phase Locking (2PL)
- **Basic 2PL:**
  1. **Growing Phase:** Locks acquired, no locks released.
  2. **Shrinking Phase:** Locks released, no locks acquired.
  - Guarantees **Conflict Serializability**, but can suffer from **Cascading Aborts** and **Deadlocks**.
- **Strict 2PL:** All exclusive (X) locks held until transaction commits. Guarantees **Strict Schedules** and prevents cascading rollbacks.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 7: COMPUTER NETWORKS & SECURITY (Syllabus Unit 7)
  // ===========================================================================
  {
    slug: 'networks',
    name: 'Computer Networks & Security',
    shortName: 'Networks',
    category: 'CS',
    weightage: '13.3%',
    perPaper: '~19.6 questions per paper',
    topics: [
      {
        id: 'net-1',
        number: '01',
        title: 'OSI vs TCP/IP Layers & Physical Media',
        slug: 'osi-tcp-ip-models',
        readTime: '7 min',
        summary: '7-layer OSI model responsibilities, TCP/IP 4-layer architecture, PDU names, Guided vs Unguided media, and Fiber Optic cables.',
        content: `### 1. OSI 7-Layer Hierarchy & Data Units (PDUs)
| Layer | Name | Primary Responsibility | Protocol Data Unit (PDU) |
| :--- | :--- | :--- | :--- |
| **7** | **Application** | User network interface, file transfer, mail | Message / Data |
| **6** | **Presentation** | Translation, Data Compression, **Encryption/Decryption** | Data |
| **5** | **Session** | Dialog control, session checkpointing & tokens | Data |
| **4** | **Transport** | End-to-end reliability, flow control, segmentation | Segment (TCP) / Datagram (UDP) |
| **3** | **Network** | Logical addressing, routing, subnet packet delivery | Packet |
| **2** | **Data Link** | Hop-to-hop node delivery, framing, MAC address | Frame |
| **1** | **Physical** | Bit transmission, voltage levels, transmission media | Bits |

---

### 2. Transmission Media
- **Twisted Pair:** Cancels electromagnetic interference (EMI) via wire twisting. Cat 5e/Cat 6.
- **Coaxial Cable:** BNC connectors, central core copper, outer braided shield.
- **Fiber-Optic Cable:** Light pulses transmitted through glass core via **Total Internal Reflection** ($n_{\\text{core}} > n_{\\text{cladding}}$). Highest bandwidth, zero electromagnetic interference.
`,
      },
      {
        id: 'net-2',
        number: '02',
        title: 'IP Addressing, Subnets & CIDR',
        slug: 'ip-addressing-subnets',
        readTime: '8 min',
        summary: 'IPv4 Class A, B, C ranges, CIDR notation, Subnet mask calculation, Network address, and Broadcast address.',
        content: `### 1. IPv4 Classful Addressing
| Class | First Byte Range | Leading Bits | Default Subnet Mask | Usable Networks | Hosts per Network |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Class A** | $1 - 126$ | $0$ | $255.0.0.0$ ($/8$) | $126$ | $2^{24} - 2 \\approx 16.7\\text{M}$ |
| **Class B** | $128 - 191$ | $10$ | $255.255.0.0$ ($/16$) | $16,384$ | $2^{16} - 2 = 65,534$ |
| **Class C** | $192 - 223$ | $110$ | $255.255.255.0$ ($/24$) | $2,097,152$ | $2^8 - 2 = 254$ |
| **Class D** | $224 - 239$ | $1110$ | N/A | Multicast Groups | N/A |
| **Class E** | $240 - 255$ | $1111$ | N/A | Reserved for Research | N/A |

> [!NOTE]
> Address $127.0.0.1$ is reserved for **Loopback / Localhost Testing**.

---

### 2. Subnetting & CIDR Calculation
For an IP address with prefix $/n$:
- Total addresses in block $= 2^{32 - n}$.
- **Usable Host Addresses:** $2^{32 - n} - 2$ (Subtracting Network Address and Direct Broadcast Address).
- **Network ID:** Bitwise AND of IP address and Subnet Mask.
- **Broadcast ID:** Host bits set to all $1$s.
`,
      },
      {
        id: 'net-3',
        number: '03',
        title: 'Transport Layer Protocols & Ports',
        slug: 'transport-tcp-udp-ports',
        readTime: '7 min',
        summary: 'TCP vs UDP, 3-Way Handshake, Flow control (Sliding Window), Congestion control, and standard well-known port numbers.',
        content: `### 1. TCP vs UDP Comparison
| Feature | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| :--- | :--- | :--- |
| **Connection** | Connection-Oriented (3-Way Handshake) | Connectionless |
| **Reliability** | Guaranteed delivery (ACK, retransmission) | Best-effort (Unreliable, packets may drop) |
| **Header Size** | $20 - 60$ bytes | Fixed $8$ bytes |
| **Use Cases** | Web (HTTP), Email (SMTP), File transfer (FTP) | Real-time audio/video, DNS, DHCP, VoIP |

---

### 2. Standard Well-Known Port Numbers
- **HTTP:** $80$ | **HTTPS:** $443$
- **DNS:** $53$ (UDP/TCP) | **DHCP:** $67/68$
- **FTP:** $20$ (Data), $21$ (Control)
- **SSH:** $22$ | **Telnet:** $23$
- **SMTP:** $25$ | **POP3:** $110$ | **IMAP:** $143$ | **SNMP:** $161$
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 8: SOFTWARE ENGINEERING & AGILE (Syllabus Unit 8)
  // ===========================================================================
  {
    slug: 'software-engineering',
    name: 'Software Engineering & Agile',
    shortName: 'Software Eng',
    category: 'CS',
    weightage: '6.1%',
    perPaper: '~9.0 questions per paper',
    topics: [
      {
        id: 'se-1',
        number: '01',
        title: 'SDLC Process Models & COCOMO Estimation',
        slug: 'sdlc-models-cocomo',
        readTime: '7 min',
        summary: 'Waterfall, Prototype, Spiral (Risk-driven), Agile Scrum, LOC & Function Points, and Boehm Basic COCOMO cost model.',
        content: `### 1. SDLC Process Models Comparison
- **Classical Waterfall:** Linear sequential phases. Inflexible; cannot accommodate changing requirements; working software delivered late.
- **Prototyping Model:** Ideal when client requirements are ambiguous or poorly defined.
- **Spiral Model (Boehm):** **Risk-driven model**. 4 quadrants (Planning, Risk Analysis, Engineering, Evaluation). Ideal for large-scale, high-risk systems.
- **Agile / Scrum:** Iterative incremental development with rapid sprints ($1-4$ weeks).

---

### 2. COCOMO Cost Estimation Model
Basic COCOMO Formula:
$$\\text{Effort} = a \\times (\\text{KLOC})^b \\quad [\\text{Person-Months}]$$
$$\\text{Development Time} = c \\times (\\text{Effort})^d \\quad [\\text{Months}]$$
- **Organic:** Small team, familiar domain ($a=2.4, b=1.05$).
- **Semi-Detached:** Medium team, mixed experience ($a=3.0, b=1.12$).
- **Embedded:** Strict constraints, hardware/software tight coupling ($a=3.6, b=1.20$).
`,
      },
      {
        id: 'se-2',
        number: '02',
        title: 'Software Testing, Metrics & Quality Models',
        slug: 'software-testing-qa-cmm',
        readTime: '7 min',
        summary: 'Black-box vs White-box testing, McCabe Cyclomatic Complexity, Coupling vs Cohesion, and SEI CMM 5 maturity levels.',
        content: `### 1. Black-Box vs White-Box Testing
- **Black-Box Testing (Functional):** Tester has no knowledge of internal code logic.
  - **Equivalence Partitioning:** Divide inputs into valid and invalid classes.
  - **Boundary Value Analysis (BVA):** Test edges (min, min+1, nominal, max-1, max).
- **White-Box Testing (Structural):** Tester evaluates internal code paths.
  - **McCabe Cyclomatic Complexity ($V(G)$):**
  $$V(G) = E - N + 2P = \\text{Predicate Nodes} + 1$$
  where $E$ is edges, $N$ is nodes, and $P$ is connected components.

---

### 2. Design Principles & SEI-CMM Levels
- **Cohesion (Maximize):** Degree to which elements inside a single module belong together (Functional cohesion is best).
- **Coupling (Minimize):** Degree of interdependence between different modules (Data coupling is best; Content coupling is worst).
- **SEI-CMM 5 Maturity Levels:**
  1. **Initial:** Ad-hoc, chaotic.
  2. **Repeatable:** Basic project management established.
  3. **Defined:** Standardized organization-wide engineering processes.
  4. **Managed:** Quantitative process measurement and metrics.
  5. **Optimizing:** Continuous improvement via proactive feedback.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 9: OBJECT-ORIENTED PROGRAMMING (OOP) (Syllabus Unit 9)
  // ===========================================================================
  {
    slug: 'oop-cpp',
    name: 'Object-Oriented Programming (C++)',
    shortName: 'OOP (C++)',
    category: 'CS',
    weightage: '8.0%',
    perPaper: '~12.0 questions per paper',
    topics: [
      {
        id: 'oop-1',
        number: '01',
        title: 'Core OOP Pillars, Classes & Constructors',
        slug: 'oop-pillars-constructors',
        readTime: '7 min',
        summary: 'Encapsulation, Data abstraction, Access specifiers, Constructors (Default, Parameterized, Copy), and Destructors.',
        content: `### 1. The Four Pillars of OOP
1. **Encapsulation:** Wrapping data and functions into a single unit (Class).
2. **Data Abstraction:** Exposing only essential interface while hiding implementation details.
3. **Inheritance:** Deriving properties of a parent base class into a child derived class.
4. **Polymorphism:** Ability of an entity to take multiple forms (Compile-time vs Run-time).

---

### 2. Constructors & Destructors
- **Default Constructor:** Takes no parameters. Generated automatically by compiler if no constructor is defined.
- **Copy Constructor:** Creates an object by copying an existing object: $\\text{ClassName}(\\text{const ClassName } \\&\\text{obj})$.
- **Destructor:** $\\sim\\text{ClassName}()$. Automatically invoked when object goes out of scope. Cannot take arguments or return values.
`,
      },
      {
        id: 'oop-2',
        number: '02',
        title: 'Inheritance, Polymorphism & Virtual Functions',
        slug: 'inheritance-polymorphism-virtual',
        readTime: '8 min',
        summary: 'Single/Multiple inheritance, Diamond problem, Virtual base class, Function overloading, and Pure virtual functions.',
        content: `### 1. The Diamond Problem & Virtual Base Class
- In multiple inheritance ($A \\to B, A \\to C$, and $B, C \\to D$), class $D$ inherits two copies of class $A$.
- **Solution:** Declare inheritance as **Virtual Base Class**:
\`\`\`cpp
class B : virtual public A { ... };
class C : virtual public A { ... };
class D : public B, public C { ... };
\`\`\`

---

### 2. Compile-Time vs Run-Time Polymorphism
- **Compile-Time (Static Binding):** Function Overloading, Operator Overloading. High execution speed.
- **Run-Time (Dynamic Binding):** Achieved using **Virtual Functions** and base class pointers/references.
- **Pure Virtual Function:** A function with no implementation:
\`\`\`cpp
virtual void display() = 0;
\`\`\`
- A class containing at least one pure virtual function is an **Abstract Class** and cannot be directly instantiated.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 10: WEB-BASED APPLICATION DEVELOPMENT (Syllabus Unit 10)
  // ===========================================================================
  {
    slug: 'web-tech',
    name: 'Web-Based Application Development',
    shortName: 'Web Technologies',
    category: 'CS',
    weightage: '5.0%',
    perPaper: '~7.5 questions per paper',
    topics: [
      {
        id: 'web-1',
        number: '01',
        title: 'HTML5, CSS3, DOM & Client-Side JavaScript',
        slug: 'html-css-js-dom',
        readTime: '7 min',
        summary: 'HTML5 semantic tags, CSS Box Model, JavaScript event-driven architecture, DOM manipulation, and AJAX.',
        content: `### 1. HTML5 Semantic Elements & CSS Box Model
- **HTML5 Elements:** \`<header>\`, \`<nav>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer>\`.
- **CSS Box Model:** From inside out:
$$\\text{Content} \\to \\text{Padding} \\to \\text{Border} \\to \\text{Margin}$$
  - \`box-sizing: border-box\` includes padding and border within the declared width/height.

---

### 2. Document Object Model (DOM) & JavaScript
- The browser parses HTML into an inverted hierarchical tree of node objects (DOM).
- Core methods: \`document.getElementById()\`, \`querySelector()\`, \`addEventListener()\`.
- **Event Bubbling:** Event travels upwards from target element to root document; **Event Capturing** travels downwards.
`,
      },
      {
        id: 'web-2',
        number: '02',
        title: 'Server-Side Web: PHP, Sessions & MySQL',
        slug: 'server-php-sessions-sql',
        readTime: '6 min',
        summary: 'PHP scripting, Sessions vs Cookies, Form handling (GET vs POST), XML vs JSON, and SQL database connectivity.',
        content: `### 1. GET vs POST & State Management
- **GET:** Appends form data to URL string. Cached by browser, length limited ($2048$ chars), unsuited for sensitive passwords.
- **POST:** Data sent inside HTTP message body. Not cached, no length limit, secure for sensitive data transmission.
- **Cookies vs Sessions:**
  - **Cookies:** Stored client-side in user browser; vulnerable to tampering.
  - **Sessions:** Stored server-side; client only holds an encrypted session identifier token (\`PHPSESSID\`).
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 11: THEORY OF COMPUTATION (TOC) (Syllabus Unit 11)
  // ===========================================================================
  {
    slug: 'toc',
    name: 'Theory of Computation (TOC)',
    shortName: 'TOC / Automata',
    category: 'CS',
    weightage: '5.5%',
    perPaper: '~8.0 questions per paper',
    topics: [
      {
        id: 'toc-1',
        number: '01',
        title: 'Finite Automata, Regular Expressions & Pumping Lemma',
        slug: 'fa-regular-languages-pumping',
        readTime: '8 min',
        summary: 'DFA vs NFA equivalence, Arden Theorem, Minimization of DFA, Pumping Lemma for Regular Languages, and Moore/Mealy machines.',
        content: `### 1. Deterministic vs Non-Deterministic Finite Automata
- **DFA (5-Tuple):** $(Q, \\Sigma, \\delta, q_0, F)$ where $\\delta: Q \\times \\Sigma \\to Q$. Exactly one transition per input symbol.
- **NFA:** $\\delta: Q \\times \\Sigma \\to 2^Q$. Multiple or zero transitions allowed.
- **Power Equivalence:** Every NFA can be converted to an equivalent DFA using **Subset Construction**. For an $n$-state NFA, the equivalent DFA has at most $2^n$ states.

---

### 2. Pumping Lemma for Regular Languages
If $L$ is regular, there exists a pumping length $p$ such that any string $s \\in L$ with $|s| \\ge p$ can be divided into $s = xyz$ satisfying:
1. $|y| > 0$
2. $|xy| \\le p$
3. $x y^i z \\in L \\quad \\forall i \\ge 0$
- Used strictly to **prove a language is NOT regular** (e.g. $L = \\{a^n b^n \\mid n \\ge 0\\}$).
`,
      },
      {
        id: 'toc-2',
        number: '02',
        title: 'Chomsky Hierarchy, CFG & Turing Machines',
        slug: 'chomsky-cfg-turing-machines',
        readTime: '8 min',
        summary: 'Type 0 to Type 3 languages, Context-Free Grammars, Pushdown Automata, Universal Turing Machine, and Halting Problem.',
        content: `### 1. The Chomsky Hierarchy
| Type | Language Class | Machine / Automaton | Production Rule Form |
| :--- | :--- | :--- | :--- |
| **Type 3** | **Regular** | Finite Automata (DFA/NFA) | $A \\to aB \\mid a$ |
| **Type 2** | **Context-Free** | Pushdown Automata (PDA) | $A \\to \\alpha \\quad (A \\in V_N)$ |
| **Type 1** | **Context-Sensitive**| Linear Bounded Automata (LBA) | $\\alpha \\to \\beta \\quad (|\\alpha| \\le |\\beta|)$ |
| **Type 0** | **Recursively Enumerable** | Turing Machine (TM) | $\\alpha \\to \\beta$ (No restrictions) |

---

### 2. Turing Machines & Undecidability
- **Halting Problem:** Given an arbitrary Turing Machine $M$ and input $w$, determine whether $M$ will halt on $w$. Proven **undecidable** by Alan Turing via diagonal reduction.
- **Post Correspondence Problem (PCP):** Undecidable for alphabets of size $\\ge 2$.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 12: INTERNET OF THINGS (IOT) (Syllabus Unit 12)
  // ===========================================================================
  {
    slug: 'iot',
    name: 'Internet of Things (IoT)',
    shortName: 'IoT',
    category: 'CS',
    weightage: '3.5%',
    perPaper: '~5.0 questions per paper',
    topics: [
      {
        id: 'iot-1',
        number: '01',
        title: 'IoT Architecture, Protocols & Standards',
        slug: 'iot-architecture-protocols',
        readTime: '6 min',
        summary: 'Four pillars of IoT, IEEE 802.15.4, Zigbee, MQTT, CoAP, RFID, SCADA, and Industrial IoT (Industry 4.0).',
        content: `### 1. Four Pillars & Architecture of IoT
- **Four Pillars:** RFID/Barcodes, Sensor networks, Smart objects, and Cloud/Virtualization middleware.
- **Physical Sensing Layer:** Sensors collect physical parameters (temperature, motion, light); actuators perform physical actions.
- **Network / Transport Layer:** 6LoWPAN, Zigbee, BLE, LoRaWAN, Cellular (5G/NB-IoT).
- **Application Layer:** MQTT, CoAP, HTTP/REST.

---

### 2. High-Yield IoT Protocols
- **MQTT (Message Queuing Telemetry Transport):** Lightweight **Publish/Subscribe** protocol over TCP. Designed for low bandwidth and high latency environments.
- **CoAP (Constrained Application Protocol):** Web transfer protocol over **UDP** designed for constrained nodes. Mirror of REST (GET, POST, PUT, DELETE).
- **Zigbee (IEEE 802.15.4):** Low-power, low data-rate wireless personal area network (WPAN) with mesh topology support.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 13: ARTIFICIAL INTELLIGENCE (Syllabus Unit 13)
  // ===========================================================================
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence & Expert Systems',
    shortName: 'AI & Expert Sys',
    category: 'CS',
    weightage: '4.0%',
    perPaper: '~6.0 questions per paper',
    topics: [
      {
        id: 'ai-1',
        number: '01',
        title: 'Search Strategies, Logic & Expert Systems',
        slug: 'ai-search-logic-expert-systems',
        readTime: '7 min',
        summary: 'Heuristic search (A*, Hill Climbing), First-Order Predicate Logic, Resolution, Forward vs Backward Chaining, and MYCIN.',
        content: `### 1. Informed (Heuristic) Search Strategies
- **Evaluation Function in $A^*$ Algorithm:**
$$f(n) = g(n) + h(n)$$
where $g(n)$ is the exact cost from start to node $n$, and $h(n)$ is the estimated heuristic cost to goal.
- $A^*$ is **admissible and optimal** if the heuristic is admissible ($h(n) \\le h^*(n)$, never overestimates true cost).
- **Hill Climbing:** Greedy local search moving strictly towards higher evaluation state. Suffers from **Local Maxima**, **Ridges**, and **Plateaus**.

---

### 2. Knowledge Inference & Expert Systems
- **Forward Chaining (Data-Driven):** Starts with known facts and applies inference rules to extract new facts until goal is achieved.
- **Backward Chaining (Goal-Driven):** Starts with goal and checks supporting facts recursively. Ideal for medical diagnosis.
- **Expert Systems:** Knowledge Base (rules) + Inference Engine + User Interface. Example: **MYCIN** (bacterial blood infection diagnosis using certainty factors), **DENDRAL** (molecular structure analysis).
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 14: FUNDAMENTALS OF E-COMMERCE & SECURITY (Syllabus Unit 14)
  // ===========================================================================
  {
    slug: 'e-commerce',
    name: 'Fundamentals of E-Commerce & Security',
    shortName: 'E-Commerce',
    category: 'CS',
    weightage: '3.0%',
    perPaper: '~4.5 questions per paper',
    topics: [
      {
        id: 'ec-1',
        number: '01',
        title: 'E-Commerce Models, Electronic Payments & Firewalls',
        slug: 'ecommerce-payments-security',
        readTime: '6 min',
        summary: 'B2B, B2C, C2C business models, Digital wallets, Smart cards, Cryptography (RSA, DES), Digital signatures, and Firewalls.',
        content: `### 1. E-Commerce Business Models & EDI
- **B2B (Business-to-Business):** Electronic Data Interchange (EDI) between enterprises.
- **B2C (Business-to-Consumer):** Retail websites (Amazon, Flipkart).
- **C2C (Consumer-to-Consumer):** Auction and classified portals (eBay, OLX).
- **EDI (Electronic Data Interchange):** Structured computer-to-computer exchange of standard business documents (purchase orders, invoices) without human paper intervention.

---

### 2. Cryptography & Security Mechanisms
- **Symmetric Key (Secret Key):** Same key used for encryption and decryption (DES, 3DES, AES). Fast, but secure key distribution is challenging.
- **Asymmetric Key (Public Key):** Key pair $(K_{public}, K_{private})$. Example: **RSA**.
- **Digital Signature:** Hash of message encrypted with sender's **Private Key**. Enforces **Authenticity, Integrity, and Non-Repudiation**.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 15: MULTIMEDIA SYSTEMS (Syllabus Unit 15)
  // ===========================================================================
  {
    slug: 'multimedia',
    name: 'Multimedia Systems & Animation',
    shortName: 'Multimedia',
    category: 'CS',
    weightage: '3.0%',
    perPaper: '~4.5 questions per paper',
    topics: [
      {
        id: 'mm-1',
        number: '01',
        title: 'Digital Audio, Video Standards & Animation',
        slug: 'multimedia-audio-video-animation',
        readTime: '6 min',
        summary: 'Nyquist sampling rate, MIDI vs Digital audio, Lossy vs Lossless compression, NTSC/PAL/SECAM video standards, and Morphing.',
        content: `### 1. Digital Audio & Nyquist Sampling
- **Nyquist-Shannon Sampling Theorem:** To reconstruct a signal without distortion (aliasing), the sampling frequency $f_s$ must be at least twice the maximum frequency component $f_{max}$:
$$f_s \\ge 2 \\cdot f_{max}$$
  - Human hearing: $20\\text{ Hz} - 20\\text{ kHz} \\implies f_s \\ge 40\\text{ kHz}$ (Audio CD sampling standard is $44.1\\text{ kHz}$).
- **MIDI (Musical Instrument Digital Interface):** Does not store sampled audio waves; stores musical commands (note on/off, pitch, velocity). Extremely small file size.

---

### 2. Image Compression & Video Standards
- **Lossless:** RLE (Run-Length Encoding), Huffman Coding, LZW. Reconstructed data is identical to original (PNG, GIF).
- **Lossy:** Discrete Cosine Transform (DCT) based. Discards psycho-visually redundant data (JPEG, MP3, MPEG).
- **Video Standards:**
  - **NTSC:** 525 lines, 30 frames/sec (used in North America, Japan).
  - **PAL:** 625 lines, 25 frames/sec (used in India, UK, Europe).
  - **Morphing:** Computer animation technique transforming one image into another through a smooth seamless transition.
`,
      },
    ],
  },

  // ===========================================================================
  // UNIT 16: ART OF TEACHING (PEDAGOGY) (Syllabus Unit II-A) - 30 MARKS
  // ===========================================================================
  {
    slug: 'pedagogy',
    name: 'Art of Teaching (Pedagogy)',
    shortName: 'Pedagogy',
    category: 'Pedagogy',
    weightage: '20.0%',
    perPaper: '~30.0 questions per paper (30 Marks Official Syllabus)',
    topics: [
      {
        id: 'ped-1',
        number: '01',
        title: 'Teaching & Learning: Meaning, Nature & Psychological Theories',
        slug: 'teaching-and-learning-process',
        readTime: '9 min',
        summary: 'Characteristics of learning (POS: Progressive, Orderly, Sequential), Learning vs Maturation, Thorndike primary laws, Dewey tri-polar model, and Metacognition.',
        content: `### 1. Concept & Characteristics of Teaching and Learning
- **Teaching (शिक्षण):** A goal-directed, triadic interactive process designed to bring about desirable, relatively permanent changes in the learner's cognitive, affective, and psychomotor behavior.
- **Learning (अधिगम):** A lifelong process resulting in **Progressive, Orderly, and Sequential (POS)** modification of behavior through experience, practice, and environmental interaction.

| Dimension | Growth (वृद्धि) | Development (विकास) | Maturation (परिपक्वता) | Learning (अधिगम) |
| :--- | :--- | :--- | :--- | :--- |
| **Nature** | Structural & Quantitative | Qualitative + Quantitative | Biological unfolding | Experiential / Behavioral |
| **Span** | Stops at physical maturity | Womb to Tomb (गर्भावस्था से कब्र तक) | Genetically pre-programmed | Lifelong, voluntary & continuous |
| **Measurement**| Direct (kg, cm, inches) | Assessed via behavioral milestones | Innate milestone timeline | Measured via problem-solving & mastery |
| **Dependency**| Hereditary basis | Heredity $\\times$ Environment | Highly Heredity-driven | Driven by Environmental interaction |

---

### 2. John Dewey's Tri-polar Process of Education
Education is an interactive, democratic social process comprising three interconnected poles:
1. **Teacher (शिक्षक):** The **Independent Variable (स्वतंत्र चर)** who plans, guides, and facilitates the learning ecosystem.
2. **Student (शिक्षार्थी):** The **Dependent Variable (आश्रित चर)** who actively constructs schemas through inquiry.
3. **Curriculum (पाठ्यक्रम):** The **Intervening Variable (मध्यस्थ चर)** acting as the substance of learning experiences.

---

### 3. Thorndike's Connectionism: 3 Primary Laws of Learning
Edward Lee Thorndike (Trial & Error Theory - बिल्ली पर प्रयोग) formulated three fundamental laws:
1. **Law of Readiness (तत्परता का नियम):** Learning is effective only when the learner is physically, mentally, and emotionally ready to receive instruction. Forcing learning causes frustration.
2. **Law of Exercise (अभ्यास का नियम):**
   - *Law of Use:* Connections are strengthened through active repetition, retrieval, and revision.
   - *Law of Disuse:* Connections weaken when practice ceases.
3. **Law of Effect (प्रभाव / संतोष का नियम):** Responses followed by satisfaction/success are reinforced; responses leading to annoyance/failure are extinguished. *(Foundation of B.F. Skinner's Operant Conditioning).*

---

### 4. Metacognition (परसंज्ञान / चिंतन का चिंतन)
- **Definition:** The awareness, analysis, and deliberate regulation of one's own cognitive processes (*"Thinking about thinking"*).
- **Core Components:**
  $$\\text{Planning (योजना)} \\to \\text{Monitoring (निगरानी / स्व-जाँच)} \\to \\text{Evaluating (मूल्यांकन)}$$
- **Classroom Impact:** Self-regulated learners identify their own comprehension gaps, choose appropriate study strategies (e.g., debugging logic or tracing recursion), and modify approaches when stuck.
`,
      },
      {
        id: 'ped-2',
        number: '02',
        title: "Teaching Objectives & Instructional Objectives (Bloom's Taxonomy)",
        slug: 'blooms-taxonomy-instructional-objectives',
        readTime: '8 min',
        summary: "Educational vs Behavioral objectives, Bloom's 3 domains (Head, Heart, Hand), Anderson & Krathwohl 2001 revised hierarchy, and action verbs.",
        content: `### 1. Educational Objectives vs Instructional Objectives
- **Educational Objectives (व्यापक शैक्षिक उद्देश्य):** Broad, long-term educational goals defined by national policy (e.g., developing scientific temper, critical thinking, democratic citizenship).
- **Instructional / Behavioral Objectives (विशिष्ट शिक्षण उद्देश्य):** Narrow, immediate, measurable outcomes expected at the end of a specific lesson (Robert Mager's format: Condition, Performance, Criterion).

---

### 2. Bloom's 3 Domains of Learning (The 3Hs)
Benjamin Bloom (1956) categorized human learning into three interconnected domains:
1. **Cognitive Domain (संज्ञानात्मक क्षेत्र):** Focuses on intellect and mental abilities (*Head*).
2. **Affective Domain (भावात्मक क्षेत्र):** Focuses on feelings, values, emotions, and attitudes (*Heart*).
3. **Psychomotor Domain (क्रियात्मक / मनोगत्यात्मक क्षेत्र):** Focuses on motor skills, hand-eye coordination, and physical manipulation (*Hand*).

---

### 3. Revised Bloom's Cognitive Taxonomy (Anderson & Krathwohl, 2001)
Replaced the original 1956 nouns with actionable active verbs:

$$\\text{Remember} \\to \\text{Understand} \\to \\text{Apply} \\to \\text{Analyze} \\to \\text{Evaluate} \\to \\mathbf{\\text{Create (Highest)}}$$

| Level | Cognitive Process | Key Action Verbs | STET Computer Science Example |
| :--- | :--- | :--- | :--- |
| **1. Remember** | Retrieving relevant knowledge from long-term memory | Define, Recall, List, State, Identify | Stating the full form of ACID or TCP/IP |
| **2. Understand**| Constructing meaning from instructional messages | Classify, Explain, Summarize, Paraphrase | Explaining why 3NF removes transitive dependencies |
| **3. Apply** | Carrying out or using a procedure in a given situation | Calculate, Execute, Implement, Solve | Computing Turnaround Time for Round Robin scheduling |
| **4. Analyze** | Breaking material into parts and determining relations | Differentiate, Compare, Deconstruct | Comparing TCP vs UDP headers and error handling |
| **5. Evaluate** | Making judgments based on explicit criteria/standards | Appraise, Critique, Judge, Justify | Critiquing whether QuickSort or MergeSort fits external memory |
| **6. Create** | Putting elements together to form a novel coherent whole | Design, Formulate, Construct, Program | Designing a normalized relational schema for university exams |

---

### 4. Affective & Psychomotor Domain Hierarchies
- **Affective Domain (Krathwohl, Bloom, Masia):**
  $$\\text{Receiving (आग्रहण)} \\to \\text{Responding (अनुक्रिया)} \\to \\text{Valuing (अनुमूल्यन)} \\to \\text{Organization (विचारणा)} \\to \\text{Characterization (चरित्रीकरण)}$$
- **Psychomotor Domain (R.H. Dave / Simpson):**
  $$\\text{Imitation (अनुकरण)} \\to \\text{Manipulation (हस्त-कौशल)} \\to \\text{Precision (परिशुद्धता)} \\to \\text{Articulation (स्पष्ट अभिव्यक्ति)} \\to \\text{Naturalization (स्वाभावीकरण)}$$
`,
      },
      {
        id: 'ped-3',
        number: '03',
        title: 'Teaching Methods: Teacher-Centered vs Child-Centered & Merits/Demerits',
        slug: 'teaching-methods-and-characteristics',
        readTime: '8 min',
        summary: 'Inductive vs Deductive methods, Heuristic method (Armstrong), Project method (Kilpatrick), Problem-solving, and Constructivist active learning.',
        content: `### 1. Teacher-Centered vs Learner-Centered Approaches

| Feature | Teacher-Centered Methods | Learner-Centered / Child-Centered Methods |
| :--- | :--- | :--- |
| **Philosophical Basis**| Idealism / Traditional Authoritarian | Pragmatism (John Dewey) / Constructivism |
| **Learner Role** | Passive receiver of factual information | Active explorer, experimenter, and problem solver |
| **Instruction Mode**| One-way lecture, textbook-bound recitation | Collaborative inquiry, projects, discovery labs |
| **Pace of Learning** | Uniform, dictated entirely by teacher | Differentiated, catering to individual differences |
| **Classroom Examples**| Formal Lecture, Demonstration, Direct Instruction | Heuristic, Project Method, Problem-Based Learning |

---

### 2. Inductive vs Deductive Teaching Methods

$$\\begin{aligned}
\\textbf{Inductive Method (आगमन विधि):} & \\quad \\text{Example} \\to \\text{Rule} \\quad | \\quad \\text{Concrete} \\to \\text{Abstract} \\quad | \\quad \\text{Specific} \\to \\text{General} \\\\
\\textbf{Deductive Method (निगमन विधि):} & \\quad \\text{Rule} \\to \\text{Example} \\quad | \\quad \\text{Abstract} \\to \\text{Concrete} \\quad | \\quad \\text{General} \\to \\text{Specific}
\\end{aligned}$$

- **Inductive Method (Francis Bacon):**
  - *Merits:* Fosters genuine conceptual understanding, child-friendly, builds reasoning power, minimizes rote memorization.
  - *Demerits:* Highly time-consuming, requires extensive syllabus pacing, not optimal for covering large factual syllabi quickly.
- **Deductive Method (Aristotle):**
  - *Merits:* Rapid syllabus completion, efficient formula application, excellent for quick mathematical problem drills.
  - *Demerits:* Encourages rote cramming (रटंत अधिगम), leaves learners passive, fails to cultivate investigative scientific attitude.

---

### 3. Major Child-Centered Methods
1. **Project Method (परियोजना विधि - William Heard Kilpatrick):**
   - Based on John Dewey's Pragmatism (*"Learning by Doing"* in a social environment).
   - **4 Essential Steps:**
     $$\\text{1. Purposing (उद्देश्य निर्धारण)} \\to \\text{2. Planning (योजना बनाना)} \\to \\text{3. Executing (क्रियान्वयन)} \\to \\text{4. Judging / Evaluating (मूल्यांकन)}$$
2. **Heuristic Method (खोज / अनुसंधान विधि - H.E. Armstrong):**
   - Derived from Greek word *"Eurisko"* meaning *"I find out / I discover"*.
   - The student is placed in the attitude of an original discoverer; teacher remains an unobtrusive guide.
3. **Problem-Solving Method:**
   - Identifying the problem $\\to$ Formulating hypotheses $\\to$ Data collection $\\to$ Testing hypotheses $\\to$ Drawing verifiable conclusions.
4. **Brainstorming (विचार मंथन - Alex Osborn):**
   - Divergent thinking technique where students generate maximum creative ideas without immediate judgment or criticism.
`,
      },
      {
        id: 'ped-4',
        number: '04',
        title: 'Lesson Plan: Formats, Herbartian Steps & 5E Constructivist Framework',
        slug: 'lesson-plan-models-and-formats',
        readTime: '8 min',
        summary: 'Herbartian 5-step lesson plan, Modern 5E constructivist model (Engage, Explore, Explain, Elaborate, Evaluate), Unit planning vs Daily planning.',
        content: `### 1. Significance & Principles of Lesson Planning
- **Lesson Plan:** A structured roadmap prepared by the teacher detailing instructional objectives, selected pedagogic methods, learning activities, and assessment strategies for a single class period (typically 40–45 mins).
- **Core Advantages:** Eliminates haphazard teaching, maintains classroom discipline, ensures smooth pacing, and connects new material to prior schemas.

---

### 2. Traditional Herbartian 5-Step Model (Johann Friedrich Herbart)
The classic formal instructional sequence tested extensively in Bihar STET:

| Step | Hindi Name | Pedagogical Purpose & Classroom Activity |
| :--- | :--- | :--- |
| **1. Preparation** | प्रस्तावना | Testing previous knowledge (पूर्व ज्ञान), breaking ice, motivating learners via introductory questions |
| **2. Presentation** | प्रस्तुतीकरण | Introducing new subject matter using audio-visual aids and clear developmental questioning |
| **3. Association** | तुलना / संबंध | Comparing new concepts with familiar phenomena, analyzing similarities and differences |
| **4. Generalization**| सामान्यीकरण | Formulating common rules, abstract laws, scientific definitions, and mathematical formulas |
| **5. Application** | प्रयोग / अभ्यास | Applying newly generalized formulas/rules to solve practical problems in unfamiliar situations |

*(Note: Followed by Recapitulation / पुनरावृत्ति and Homework / गृहकार्य).*

---

### 3. Modern 5E Constructivist Instructional Model (Bybee / BSCS)
In constructivist classrooms, knowledge is not poured into passive vessels; it is built through the **5E Cycle**:

$$\\mathbf{Engage} \\to \\mathbf{Explore} \\to \\mathbf{Explain} \\to \\mathbf{Elaborate} \\to \\mathbf{Evaluate}$$

1. **Engage (संलग्न करना):** Teacher poses an intriguing puzzle or real-life anomaly to activate prior knowledge and spark intrinsic curiosity.
2. **Explore (अन्वेषण करना):** Students work in pairs/groups with concrete objects or simulations to investigate the phenomenon hands-on.
3. **Explain (व्याख्या करना):** Students articulate their observations first; the teacher then clarifies concepts and introduces formal technical terms.
4. **Elaborate (विस्तार करना):** Students apply the concept to broader, interdisciplinary problem contexts to deepen understanding.
5. **Evaluate (मूल्यांकन करना):** Formative check of whether conceptual mastery was achieved through rubrics and performance tasks.
`,
      },
      {
        id: 'ped-5',
        number: '05',
        title: 'Microteaching Cycle & Core Teaching Skills',
        slug: 'microteaching-skills-and-instructional-analysis',
        readTime: '7 min',
        summary: 'Standard 36-minute NCERT microteaching cycle, Probing questions, Blackboard writing, Stimulus variation, and Gagne conditions of learning.',
        content: `### 1. Origin & Concept of Microteaching
- **Pioneer:** Invented by **Dwight W. Allen** and his colleagues at Stanford University in **1963**.
- **Definition:** A scaled-down, simulated teaching encounter designed for teacher training:
  - Scaled down in class size ($5 - 10$ peer trainees).
  - Scaled down in duration ($5 - 10$ minutes).
  - Scaled down in content scope (practicing exactly **one specific teaching skill** at a time).

---

### 2. Standard Indian Microteaching Cycle (NCERT Model - 36 Minutes)
The standard NCERT Indian adaptation specifies exactly **36 minutes** distributed across 6 chronological steps:

$$\\text{Teach (6m)} \\to \\text{Feedback (6m)} \\to \\text{Re-plan (12m)} \\to \\text{Re-teach (6m)} \\to \\text{Re-feedback (6m)} = \\mathbf{36\\text{ Minutes}}$$

| Microteaching Phase | Duration | Classroom Activity |
| :--- | :--- | :--- |
| **1. Teach (शिक्षण)** | **6 Minutes** | Trainee teacher delivers micro-lesson focusing on a single skill to 5–10 peers |
| **2. Feedback (प्रतिपुष्टि)** | **6 Minutes** | Supervisor & peer observers provide immediate, specific, objective feedback |
| **3. Re-Plan (पुनः योजना)** | **12 Minutes** | Trainee modifies the lesson plan in light of feedback received |
| **4. Re-Teach (पुनः शिक्षण)** | **6 Minutes** | Trainee teaches the revised micro-lesson to a different group of peer students |
| **5. Re-Feedback (पुनः प्रतिपुष्टि)**| **6 Minutes** | Final assessment to verify skill mastery and behavioral modification |

---

### 3. Core Teaching Skills (सूक्ष्म शिक्षण के प्रमुख कौशल)
1. **Skill of Probing Questions (खोजपूर्ण प्रश्न कौशल):**
   - *Prompting:* Giving hints when student is stuck.
   - *Seeking Further Information:* Asking "why" or "how" to deepen understanding.
   - *Refocussing:* Linking student answer to other related concepts.
   - *Redirection:* Directing the same question to multiple students.
   - *Increasing Critical Awareness:* Prompting rational justification.
2. **Skill of Stimulus Variation (उद्दीपन परिवर्तन कौशल):**
   - Deliberate alteration of teacher behaviors to sustain student attention: teacher movement, gestures, voice modulation, sensory focus shifting, and planned pauses.
3. **Skill of Reinforcement (पुनर्बलन कौशल):**
   - *Positive Verbal:* "Good", "Excellent", "Well done".
   - *Positive Non-Verbal:* Smiling, nodding, writing student's answer on the board.
   - *Negative Reinforcement / Sarcasm:* Must be strictly avoided to prevent emotional damage.
`,
      },
      {
        id: 'ped-6',
        number: '06',
        title: 'Classroom Ecosystem: Inclusive Education, Gender & Socialization',
        slug: 'classroom-ecosystem-inclusion-and-gender',
        readTime: '9 min',
        summary: 'Inclusive education principles (System adapts for the child), Gender as social construct vs Sex as biological, Socialization agents, and democratic climate.',
        content: `### 1. Inclusive Education (समावेशी शिक्षा)
- **Golden Principle:** **"The system changes to fit the child; the child does not change to fit the system"** (व्यवस्था बच्चे के लिए बदलती है, बच्चा व्यवस्था के लिए नहीं).
- **Core Philosophy:** Segregation is against the law of nature (पृथक्करण प्रकृति के नियमों के खिलाफ है).
- **Scope:** Educating all children together under one common roof regardless of physical, intellectual, social, linguistic, racial, or economic diversities.
- **Integrated vs Inclusive Education:**
  - *Integrated Education (एकीकृत शिक्षा):* Child is admitted into mainstream school, but expected to adjust to rigid existing infrastructure on their own.
  - *Inclusive Education (समावेशी शिक्षा):* School actively modifies curriculum, physical architecture (ramps, tactile paths), pedagogical strategies, and assessment rubrics to celebrate individual differences.

---

### 2. Gender as a Social Construct (लिंग एक सामाजिक संरचना है)
A guaranteed 1–2 mark question in every Bihar STET exam:

| Concept | Nature & Meaning | Key Educational Consideration |
| :--- | :--- | :--- |
| **Sex (लिंग - जैविक)** | **Biological Construct (जैविक संरचना)** | Anatomical, chromosomal, and physiological distinctions between male and female |
| **Gender (जेंडर - सामाजिक)**| **Social Construct (सामाजिक संरचना)** | Roles, behaviors, expectations, and attitudes prescribed to men/women by society |
| **Gender Stereotyping** | Rigid cultural beliefs (e.g. "Boys don't cry", "Girls are naturally weak in mathematics") | Teachers must actively disrupt stereotypes by showcasing women in coding/STEM |
| **Gender Bias** | Preferential treatment of one sex over another in classroom duties or praise | Counteracted through equal opportunities, gender-neutral language |
| **Gender Neutral Language**| Replacing male-generic words with inclusive terms | E.g., Using *Cameraperson* instead of *Cameraman*, *Chairperson* instead of *Chairman* |

---

### 3. Socialization Process (सामाजिकीकरण की प्रक्रिया)
Socialization is the lifelong process through which individuals internalize norms, values, and socially approved ways of behavior.
- **Primary Socialization (प्राथमिक सामाजिकीकरण):** Occurs during infancy within the **Family (परिवार)**. The family is the primary, first, and most enduring agent of socialization.
- **Secondary Socialization (द्वितीयक सामाजिकीकरण):** Occurs as the child steps into the wider world: **School (विद्यालय)**, **Peer Group (सहपाठी समूह)**, and **Mass Media (संचार माध्यम)**.
`,
      },
      {
        id: 'ped-7',
        number: '07',
        title: 'Textbook & School Library: Selection, Evaluation & Usage',
        slug: 'textbook-and-library-ecosystem',
        readTime: '7 min',
        summary: "Textbook as a learning aid (not the sole authority), Vogel's criteria for textbook evaluation, and modern digital library resources.",
        content: `### 1. Modern Perspective on School Textbooks
- **NCF 2005 & NEP 2020 Directive:** The textbook is **one of the many learning aids**, not the sole repository of truth or authority. Learning must transcend textbook boundaries and connect with life outside school.
- **Characteristics of an Ideal Textbook:**
  1. **Child-Centered Language:** Age-appropriate, clear, conversational, free from jargon overload.
  2. **Pluralistic Representation:** Free from gender, religious, caste, and regional biases.
  3. **Visual Aesthetics:** High-quality illustrations, diagrams, and flowcharts that provoke critical thinking rather than mere decoration.
  4. **Open-Ended Activities:** Exercises must feature inquiry-based, open-ended problem prompts rather than merely rote recall questions.

---

### 2. School Library as an Intellectual Learning Hub
- **Core Function:** Fosters independent reading habits, information literacy, and self-directed inquiry.
- **Essential Modern Library Attributes:**
  - *Open-Shelf Access:* Allows students to browse, touch, and explore books freely.
  - *Diverse Collections:* Reference encyclopedias, journals, fiction, competitive guides, and digital e-resources.
  - *Digital Integration:* Computer workstations for accessing digital libraries, research papers, and curated open-source educational software.
`,
      },
      {
        id: 'ped-8',
        number: '08',
        title: 'Qualities & Professional Competencies of a Teacher',
        slug: 'qualities-and-competencies-of-teacher',
        readTime: '7 min',
        summary: 'Teacher as Facilitator (Subidhadata), Shulman pedagogical content knowledge, Daniel Goleman emotional intelligence, and reflective practice.',
        content: `### 1. Role of the Modern Teacher (NCF 2005 & NEP 2020)
- In traditional pedagogy, the teacher was an autocratic transmitter of knowledge (*Sage on the stage*).
- In modern constructivist education, the teacher is a **Facilitator (सुविधादाता - Guide on the side)**:
  - Fosters democratic classroom dialogue.
  - Scaffolds learning during cognitive impasse.
  - Diagnoses individual learning hurdles without labeling or humiliating children.

---

### 2. Lee Shulman's Pedagogical Content Knowledge (PCK)
Effective teaching requires more than just subject knowledge; it requires the intersection of three domains:
- **Content Knowledge (CK):** Deep understanding of computer science concepts (e.g., sorting algorithms, SQL joins).
- **Pedagogical Knowledge (PK):** General understanding of instructional strategies, classroom management, and child psychology.
- **Pedagogical Content Knowledge (PCK):** Knowing **how to teach** specific computer science concepts using analogies, visualizations, and debugging drills that demystify misconceptions.

---

### 3. Emotional Intelligence in Teaching (Daniel Goleman)
- **Cognition and Emotion are bi-directionally intertwined:** An anxious, stressed child cannot engage higher-order executive functioning (working memory & prefrontal cortex).
- **Teacher Competencies:**
  1. *Self-Awareness:* Recognizing one's own emotional triggers and biases.
  2. *Self-Regulation:* Maintaining calm during disruptive classroom incidents.
  3. *Empathy:* Actively sensing students' underlying academic anxieties and socio-emotional challenges.
`,
      },
      {
        id: 'ped-9',
        number: '09',
        title: 'Evaluation & Assessment for Learning: CCE, Rubrics & Portfolios',
        slug: 'evaluation-assessment-and-cce',
        readTime: '9 min',
        summary: 'Assessment FOR vs OF vs AS learning, Continuous and Comprehensive Evaluation (CCE), Diagnostic & Remedial teaching, Portfolio, Rubrics, CRT vs NRT.',
        content: `### 1. The Prepositional Matrix of Assessment

| Assessment Form | Primary Purpose | Timing | Nature & Feedback |
| :--- | :--- | :--- | :--- |
| **Assessment FOR Learning**\\n*(सीखने के लिए आकलन)* | Diagnostic & Pedagogic improvement | **During** teaching-learning process | Formative, descriptive, non-judgmental, identifies gaps to modify teaching |
| **Assessment OF Learning**\\n*(सीखने का आकलन)* | Grading, certification, and ranking | **At the end** of a term or course | Summative, evaluative, terminal, reports accumulated student achievement |
| **Assessment AS Learning**\\n*(सीखने के रूप में आकलन)* | Fostering metacognitive self-regulation | Continuous & self-directed | Self-assessment, peer-review, reflecting on one's own problem-solving steps |

---

### 2. Continuous and Comprehensive Evaluation (CCE - सतत एवं व्यापक मूल्यांकन)
- **Continuous (सतत):** Regularity in assessment across the academic session (Formative assessments, unit quizzes, project milestones).
- **Comprehensive (व्यापक):** Covers all dimensions of child development:
  - *Scholastic Domain (शैक्षिक):* Subject knowledge, cognitive competencies, laboratory experiments.
  - *Co-Scholastic Domain (सह-शैक्षिक):* Life skills, attitudes, values, sports, arts, environmental awareness.

---

### 3. Diagnostic Testing & Remedial Teaching
$$\\mathbf{Diagnostic\\ Testing\\ (निदानात्मक\\ परीक्षण)} \\implies \\text{Pinpoints specific causes of learning weaknesses and misconceptions}$$
$$\\mathbf{Remedial\\ Teaching\\ (उपचारात्मक\\ शिक्षण)} \\implies \\text{Targeted corrective instruction and customized practice to eliminate identified gaps}$$

---

### 4. Qualitative Assessment Instruments
- **Portfolio (पोर्टफोलियो):** A purposeful, cumulative collection of student work (essays, code snippets, drawings, test scores) assembled over time to demonstrate longitudinal growth and self-reflection.
- **Anecdotal Record (उपाख्यानात्मक अभिलेख):** An objective, factual narrative written by the teacher documenting a specific significant behavioral episode (e.g. how a student resolved a conflict or collaborated during lab work).
- **Rubrics (रूब्रिक्स):** Explicit, standardized multidimensional scoring guides defining performance criteria at various proficiency levels.

---

### 5. CRT vs NRT (Criterion-Referenced vs Norm-Referenced Tests)
- **Criterion-Referenced Test (CRT):** Measures performance against a fixed, pre-determined criterion of mastery (e.g., scoring $50\\%$ to qualify Bihar STET, or driving license test).
- **Norm-Referenced Test (NRT):** Ranks performance relative to a peer group distribution (e.g., percentile rankings in competitive entrance exams).
`,
      },
      {
        id: 'ped-10',
        number: '10',
        title: 'Curriculum Design, NCF 2005 & National Education Policy (NEP 2020)',
        slug: 'curriculum-ncf-and-nep-2020',
        readTime: '9 min',
        summary: 'Curriculum types (Explicit, Hidden, Null, Spiral), NCF 2005 5 core principles, NEP 2020 5+3+3+4 school structure, PARAKH, and 21st Century Skills.',
        content: `### 1. Curriculum: Concept & Types
- **Etymology:** Derived from Latin root *"Currere"*, meaning a **racecourse** or a chariot runway run to achieve a desired educational destination.
- **Four Classical Types:**
  1. *Explicit / Overt Curriculum:* The written, officially sanctioned textbook syllabus and course structure.
  2. *Hidden / Covert Curriculum:* The unwritten, informal lessons, social values, and behavioral norms transmitted through the institutional culture (e.g., punctuality, gender roles).
  3. *Null Curriculum:* Crucial topics and perspectives that are deliberately omitted or excluded from instruction.
  4. *Spiral Curriculum (Jerome Bruner):* Fundamental concepts introduced early at an intuitive level and revisited repeatedly at increasing depths and sophistication.

---

### 2. NCF 2005 - 5 Guiding Principles (Prof. Yash Pal Committee)
1. **Connecting knowledge to life outside the school.**
2. **Ensuring that learning shifts away from rote memorization methods.**
3. **Enriching the curriculum so that it goes beyond textbooks.**
4. **Making examinations more flexible and integrated into classroom life.**
5. **Nurturing an overriding identity informed by caring concerns within the democratic polity of the country.**

---

### 3. National Education Policy 2020 (NEP 2020)
Drafted under the chairmanship of **Dr. K. Kasturirangan**. Key revolutionary structural reforms:
- **Ministry Name:** Renamed Ministry of Human Resource Development (MHRD) back to **Ministry of Education**.
- **New Pedagogical Structure: $5 + 3 + 3 + 4$ (Replacing the historic $10 + 2$ model):**

| Stage | Duration & Age | Classes | Pedagogical Focus & Methodology |
| :--- | :--- | :--- | :--- |
| **1. Foundational (बुनियादी)**| **5 Years** (Age $3 - 8$) | 3 yrs Anganwadi + Classes 1 & 2 | Play/activity-based, FLN (NIPUN Bharat: Foundational Literacy & Numeracy) |
| **2. Preparatory (प्रारंभिक)** | **3 Years** (Age $8 - 11$) | Classes 3, 4, 5 | Play, discovery, activity-based; instruction in mother tongue/regional language |
| **3. Middle (मध्य)** | **3 Years** (Age $11 - 14$) | Classes 6, 7, 8 | Subject-oriented experiential learning; vocational exposure & coding introduced |
| **4. Secondary (माध्यमिक)**| **4 Years** (Age $14 - 18$) | Classes 9, 10, 11, 12 | Multidisciplinary flexibility, critical thinking, elimination of hard stream walls |

- **PARAKH:** *Performance Assessment, Review, and Analysis of Knowledge for Holistic Development* - National assessment norm-setting center.
- **21st Century Skills:** Focuses on the **4Cs**: Critical Thinking, Creativity, Collaboration, and Communication.
`,
      },
      {
        id: 'ped-11',
        number: '11',
        title: 'Factors Affecting Learning: Motivation, Cognitive Theories & Disabilities',
        slug: 'factors-affecting-learning-and-disabilities',
        readTime: '10 min',
        summary: "Maslow's hierarchy, Piaget 4 stages, Kohlberg 3 levels, Vygotsky ZPD/Scaffolding, Gardner 8 intelligences, Learning disabilities (Dyslexia to RPWD 2016), and RTE 2009.",
        content: `### 1. Motivation: Intrinsic vs Extrinsic & Maslow's Need Hierarchy
- **Intrinsic Motivation (आंतरिक अभिप्रेरणा):** Self-determined, driven by autonomy, personal interest, curiosity, and the joy of learning itself (*"Locus of control is internal"*).
- **Extrinsic Motivation (बाहरी अभिप्रेरणा):** Driven by external incentives: grades, monetary prizes, praise, or fear of punishment.
- **Abraham Maslow's 5-Tier Need Hierarchy (पिरामिड मॉडल):**
  $$\\text{Physiological (शारीरिक)} \\to \\text{Safety (सुरक्षा)} \\to \\text{Love/Belonging (स्नेह)} \\to \\text{Esteem (आत्मसम्मान)} \\to \\mathbf{\\text{Self-Actualization (आत्म-सिद्धि)}}$$

---

### 2. Jean Piaget's Theory of Cognitive Development
Children are active mini-scientists (*"Little Scientists"*) constructing schemas through four stages:
- **Core Adaptive Concepts:**
  - *Schema (स्कीमा):* Mental blueprint or organized packet of knowledge.
  - *Assimilation (आत्मसातीकरण):* Fitting new information into an existing schema without changing it.
  - *Accommodation (समायोजन):* Modifying existing schema to account for conflicting new experiences.
  - *Equilibration (संतुलन):* State of cognitive balance between assimilation and accommodation.
- **Piaget's 4 Development Stages:**
  1. **Sensorimotor (0–2 yrs):** Learning through senses and reflexes. Hallmark: **Object Permanence (वस्तु स्थायित्व)** by 8–12 months.
  2. **Pre-Operational (2–7 yrs):** Symbolic thought emergence. Hallmarks: **Egocentrism (अहंकेंद्रित)**, Centration, Animism (जीववाद), lack of reversibility.
  3. **Concrete Operational (7–11 yrs):** Logical thought about tangible, concrete objects. Hallmarks: **Conservation (संरक्षण)**, Reversibility, Classification, Seriation.
  4. **Formal Operational (11+ yrs):** Abstract thinking, **Hypothetico-deductive reasoning**, proportional thinking.

---

### 3. Lev Vygotsky's Sociocultural Theory
Cognitive development is socially mediated; social learning precedes biological development.
- **Zone of Proximal Development (ZPD):** The difference between what a learner can do independently and what they can achieve with guidance from a more capable peer.
- **Scaffolding (पाड़ / ढांचा):** Temporary support provided by a **More Knowledgeable Other (MKO)** (Jerome Bruner coined the term).
- **Private Speech (निज भाषण):** Self-talk used by children to regulate their own thinking and behavior.

---

### 4. Lawrence Kohlberg's Moral Development Stages
Formulated through the moral dilemma of **Heinz** (stealing life-saving medicine for his dying wife):
- **Level 1: Pre-Conventional (4–10 yrs):**
  - *Stage 1:* Punishment & Obedience orientation.
  - *Stage 2:* Instrumental Purpose / Personal Reward (*"Tit-for-Tat"*).
- **Level 2: Conventional (10–13 yrs):**
  - *Stage 3:* Good Boy / Nice Girl orientation (seeking social approval).
  - *Stage 4:* Law and Order orientation (maintaining social order).
- **Level 3: Post-Conventional (13+ yrs):**
  - *Stage 5:* Social Contract & Individual Rights.
  - *Stage 6:* Universal Ethical Principles (conscience-driven moral reasoning).
*(Note: Criticized by Carol Gilligan for neglecting the female "Ethic of Care").*

---

### 5. Howard Gardner's Theory of Multiple Intelligences
Rejects unitary IQ testing; proposes **8 distinct independent intelligences**:
1. *Linguistic (भाषाई)*: Authors, poets, orators.
2. *Logical-Mathematical (तार्किक-गणितीय)*: Scientists, programmers, mathematicians.
3. *Spatial (स्थानिक)*: Architects, pilots, sculptors.
4. *Musical (संगीतिक)*: Composers, musicians, singers.
5. *Bodily-Kinesthetic (शारीरिक-गतिक)*: Dancers, athletes, surgeons.
6. *Interpersonal (अंतर्वैयक्तिक)*: Psychologists, teachers, politicians (understanding others).
7. *Intrapersonal (अंतःवैयक्तिक)*: Philosophers, yogis (understanding one's inner self).
8. *Naturalistic (प्रकृतिवादी)*: Botanists, environmentalists, farmers.

---

### 6. Specific Learning Disabilities & Legal Frameworks
- **Dyslexia (डिस्लेक्सिया):** Reading disorder (difficulty decoding phonemes, reversing letters like *b/d*, *saw/was*).
- **Dysgraphia (डिस्कैलकुलिया):** Writing disability (poor fine-motor pencil grip, irregular letter sizing, illegible output).
- **Dyscalculia (डिस्कैलकुलिया):** Mathematics disorder (inability to grasp number sense, signs $+/-$, or basic arithmetic).
- **Dyspraxia (डिस्प्रेक्सिया):** Motor coordination, balance, and fine-motor planning impairment.
- **Aphasia / Dysphasia (अफेजिया):** Language comprehension and speech expression disorder due to brain trauma.
- **ADHD:** Attention Deficit Hyperactivity Disorder (short attention span, extreme restlessness, impulsivity).
- **RPWD Act 2016:** Rights of Persons with Disabilities Act (enacted 15 June 2017) expanded recognized disabilities from 7 to **21 categories**.
- **RTE Act 2009:** Article 21A, 86th Amendment. Free and compulsory education for ages 6–14 (6–18 for disabled children). Pupil-Teacher Ratio: **30:1** (Primary), **35:1** (Upper Primary).
`,
      },
      {
        id: 'ped-12',
        number: '12',
        title: 'Teaching Aids, BALA & Hands-on Experiential Learning',
        slug: 'teaching-aids-bala-and-experiential-learning',
        readTime: '7 min',
        summary: "Edgar Dale's Cone of Experience, BALA (Building As a Learning Aid), Audio-Visual classification, and hands-on laboratory activities.",
        content: `### 1. Edgar Dale's Cone of Experience (एडगर डेल का अनुभव शंकु)
Illustrates learning retention and conceptual progression from direct concrete experiences to abstract symbolic representations:

| Level on Cone | Category of Experience | Concrete / Abstract | Classroom Activity | Average Retention |
| :--- | :--- | :--- | :--- | :--- |
| **Base (Bottom)** | **Direct, Purposeful Experiences** | **Most Concrete** | Hands-on laboratory experiments, writing and running real code | **~90%** |
| | Contrived Experiences | Concrete | Working with physical models, mock computer hardware | ~70% |
| | Dramatization / Role Play | Concrete | Enacting algorithm steps, role-playing client-server handshakes | ~70% |
| **Middle** | Demonstrations & Field Trips | Semi-Concrete | Watching teacher debug on projector, visiting a data center | ~50% |
| | Exhibits & Video / Television | Semi-Abstract | Educational documentaries, animated sorting algorithm visuals | ~30% |
| **Apex (Top)** | Visual Symbols | Abstract | Flowcharts, architecture block diagrams, Venn diagrams | ~20% |
| | **Verbal Symbols (Text / Words)** | **Most Abstract** | Reading textbook definitions, listening to a lecture | **~10%** |

---

### 2. BALA (Building As a Learning Aid - बिल्डिंग एज लर्निंग एड)
- **Concept:** Developing school infrastructure (floors, walls, pillars, staircases, window grills, doors) into active three-dimensional pedagogical learning aids.
- **Classroom Examples:**
  - Marking angle protractors on floor door swings ($30^\\circ, 45^\\circ, 90^\\circ$).
  - Painting number lines, binary sequences, and logic gate truth tables on hallway walls.
  - Designing staircase steps with mathematical sequences ($2, 4, 8, 16, 32$).

---

### 3. Classification of Teaching-Learning Materials (TLM)
1. **Auditory Aids (श्रव्य सामग्री):** Radio, audio podcasts, language laboratories.
2. **Visual Aids (दृश्य सामग्री):**
   - *Projected:* Slides, Epidiascope, Overhead Projector (OHP).
   - *Non-Projected:* Black/Whiteboard, Flashcards, Charts, Diorama, Flannel board.
3. **Audio-Visual Aids (दृश्य-श्रव्य सामग्री):** Interactive smartboards, instructional YouTube videos, multimedia courseware.
4. **Activity Aids (क्रियात्मक सामग्री):** Field trips, science fairs, live coding competitions.
`,
      }
    ],
  },

  // ===========================================================================
  // UNIT 17: OTHER SKILLS & GENERAL APTITUDE (Syllabus Unit II-B) - 20 MARKS
  // ===========================================================================
  {
    slug: 'general-skills',
    name: 'Other Skills & General Aptitude',
    shortName: 'General Skills',
    category: 'Other',
    weightage: '13.3%',
    perPaper: '~20.0 questions per paper',
    topics: [
      {
        id: 'gen-1',
        number: '01',
        title: 'Bihar General Knowledge, Geography & History',
        slug: 'bihar-gk-geography',
        readTime: '6 min',
        summary: 'Rivers (Ganga, Gandak, Kosi), Valmiki National Park, Ancient universities (Nalanda, Vikramshila), and Bihar geography.',
        content: `### 1. Physical Geography of Bihar
- **Ganga River:** Traverses Bihar from West to East, dividing the state into North Bihar Plain and South Bihar Plain.
- **Major Tributaries:**
  - North bank: Ghaghara, Gandak, Bagmati, Kamla, Kosi ("Sorrow of Bihar"), Mahananda.
  - South bank: Karmanasa, Son, Punpun, Falgu, Kiul.
- **Valmiki National Park:** Only national park in Bihar, situated in West Champaran district on the banks of Gandak river.

---

### 2. Historical Heritage
- **Nalanda University:** Founded by **Kumaragupta I** (Gupta Empire) in 5th century CE; destroyed by Bakhtiyar Khilji in 1193 CE.
- **Vikramshila University:** Founded by King **Dharmapala** (Pala Empire) in Bhagalpur district.
`,
      },
      {
        id: 'gen-2',
        number: '02',
        title: 'Environmental Science & Mathematical Aptitude',
        slug: 'evs-math-logical-aptitude',
        readTime: '7 min',
        summary: 'Greenhouse effect, Ozone depletion (Montreal Protocol), Profit-Loss, Percentage, and Logical reasoning patterns.',
        content: `### 1. Environmental Science (EVS)
- **Greenhouse Gases (GHGs):** Water vapor ($H_2O$), Carbon Dioxide ($CO_2$), Methane ($CH_4$), Nitrous Oxide ($N_2O$), Ozone ($O_3$), CFCs.
- **Ozone Layer Depletion:** Stratospheric ozone absorbs harmful UV-B radiation. Depleted by Chlorofluorocarbons (CFCs) releasing free chlorine radicals.
- **Global Protocols:**
  - **Montreal Protocol (1987):** Phasing out ozone-depleting substances (CFCs, Halons).
  - **Kyoto Protocol (1997):** Legally binding reduction of greenhouse gas emissions.

---

### 2. High-Yield Quantitative & Reasoning Formulas
- **Profit & Loss:**
$$\\text{Profit \\%} = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\times 100, \\quad \\text{Loss \\%} = \\frac{\\text{CP} - \\text{SP}}{\\text{CP}} \\times 100$$
- **Alphabet Position Trick:** $\\text{EJOTY} = (5, 10, 15, 20, 25)$. Reverse pairs sum to $27$ ($A=1, Z=26 \\implies 1+26=27$).
`,
      },
    ],
  },
];
