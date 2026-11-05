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
    perPaper: '~30.0 questions per paper',
    topics: [
      {
        id: 'ped-1',
        number: '01',
        title: 'Bloom\'s Taxonomy of Educational Objectives',
        slug: 'blooms-cognitive-domain',
        readTime: '8 min',
        summary: 'Cognitive domain levels (Knowledge to Evaluation), Anderson-Krathwohl 2001 revised hierarchy, Affective, and Psychomotor domains.',
        content: `### 1. Bloom's Cognitive Domain (Revised Anderson & Krathwohl, 2001)
$$\\text{Remember} \\to \\text{Understand} \\to \\text{Apply} \\to \\text{Analyze} \\to \\text{Evaluate} \\to \\mathbf{\\text{Create (Highest)}}$$

| Level | Key Cognitive Action Verbs | STET Exam Focus |
| :--- | :--- | :--- |
| **1. Remember** | Define, Recall, List, State, Identify | Factual recall of definitions without deep understanding |
| **2. Understand**| Explain, Summarize, Paraphrase, Classify | Comprehending meaning, translating between representations |
| **3. Apply** | Solve, Demonstrate, Calculate, Implement | Using concepts/algorithms in concrete new problem situations |
| **4. Analyze** | Differentiate, Compare, Contrast, Deconstruct| Breaking down complex problems into constituent parts |
| **5. Evaluate** | Appraise, Critique, Judge, Justify | Making judgments based on explicit criteria and standards |
| **6. Create** | Formulate, Design, Construct, Produce | Synthesizing diverse elements into a novel coherent structure |

---

### 2. Affective & Psychomotor Domains
- **Affective Domain (Krathwohl):** Receiving $\\to$ Responding $\\to$ Valuing $\\to$ Organizing $\\to$ Characterizing.
- **Psychomotor Domain (Dave / Simpson):** Imitation $\\to$ Manipulation $\\to$ Precision $\\to$ Articulation $\\to$ Naturalization.
`,
      },
      {
        id: 'ped-2',
        number: '02',
        title: 'Microteaching Cycle & Core Teaching Skills',
        slug: 'microteaching-cycle',
        readTime: '7 min',
        summary: 'NCERT standard 36-minute microteaching cycle, Probing questions, Blackboard writing, Stimulus variation, and Reinforcement skills.',
        content: `### 1. The Standard Indian NCERT Microteaching Cycle (36 Minutes)
$$\\text{Teach (6m)} \\to \\text{Feedback (6m)} \\to \\text{Re-plan (12m)} \\to \\text{Re-teach (6m)} \\to \\text{Re-feedback (6m)} = \\mathbf{36\\text{ minutes}}$$

| Step | Duration | Activity |
| :--- | :--- | :--- |
| **1. Teach** | **6 minutes** | Trainee practices one specific skill with small peer group ($5-10$ students) |
| **2. Feedback** | **6 minutes** | Supervisor/peers provide immediate, objective diagnostic feedback |
| **3. Re-plan** | **12 minutes** | Trainee incorporates feedback into lesson plan modification |
| **4. Re-teach** | **6 minutes** | Trainee re-teaches modified lesson to a different peer group |
| **5. Re-feedback**| **6 minutes** | Final assessment of skill mastery |

---

### 2. Core Microteaching Skills
- **Skill of Probing Questions:** Prompting, seeking further info, refocussing, redirection, increasing critical awareness.
- **Skill of Stimulus Variation:** Teacher movement, gestures, change in speech pattern, focussing, sensory shifting.
- **Skill of Reinforcement:** Positive verbal (praise) vs Positive non-verbal (nodding, smiling); negative reinforcement should be avoided.
`,
      },
      {
        id: 'ped-3',
        number: '03',
        title: 'Teaching Methods, Lesson Planning & CCE Evaluation',
        slug: 'teaching-methods-cce',
        readTime: '8 min',
        summary: 'Herbartian 5-step lesson plan, Heuristic vs Lecture method, Continuous and Comprehensive Evaluation (CCE), and Diagnostic testing.',
        content: `### 1. Herbartian 5-Step Lesson Plan Steps
1. **Preparation:** Eliciting previous knowledge, establishing mental readiness.
2. **Presentation:** Introducing new concepts using teaching-learning materials (TLM).
3. **Association / Comparison:** Connecting new concepts to already familiar experiences.
4. **Generalization:** Formulating underlying rules, definitions, and principles.
5. **Application:** Practical student exercises solving problems using the new rule.
*(Recapitulation and Homework follow).*

---

### 2. Continuous and Comprehensive Evaluation (CCE)
- **Formative Assessment (40%):** Conducted **during** the instructional process to provide diagnostic feedback and improve learning.
- **Summative Assessment (60%):** Conducted **at the end** of a term to certify, grade, or evaluate overall achievement.
- **Diagnostic Test $\\to$ Remedial Teaching:** Diagnostic tests identify specific weaknesses/gaps; Remedial teaching provides targeted corrective instruction.
`,
      },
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
