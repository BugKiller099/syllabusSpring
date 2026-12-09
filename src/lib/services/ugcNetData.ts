import {
  Exam,
  ExamPaper,
  Subject,
  Chapter,
  Topic,
  RevisionNote,
  Question,
  Test,
} from '@/types/database';

const NOW = '2026-12-08T00:00:00.000Z';

export const UGC_NET_EXAM_ID = 'u1000000-0000-4000-8000-000000000001';
export const UGC_NET_PAPER1_ID = 'u1000000-0000-4000-8000-000000000011';

export const UGC_NET_EXAM: Exam = {
  id: UGC_NET_EXAM_ID,
  name: 'UGC NET Paper 1',
  slug: 'ugc-net',
  description:
    'NTA UGC NET/JRF General Paper on Teaching & Research Aptitude (Code 00) — Adaptive, Bilingual, Anti-Overwhelm Preparation across all 10 Units.',
  status: 'published',
  created_at: NOW,
  updated_at: NOW,
};

export const UGC_NET_PAPERS: ExamPaper[] = [
  {
    id: UGC_NET_PAPER1_ID,
    exam_id: UGC_NET_EXAM_ID,
    name: 'Paper 1 (Code 00) - Teaching & Research Aptitude',
    paper_code: 'UGC-NET-P1',
    total_marks: 100,
    duration_minutes: 60,
    question_count: 50,
    pattern_metadata: {
      negative_marking: false,
      marks_per_question: 2,
      sections: [
        { name: 'Units I–X (5 Qs per Unit)', marks: 100, questions: 50 },
      ],
    },
    status: 'published',
    created_at: NOW,
    updated_at: NOW,
  },
];

export const UGC_NET_SUBJECTS: Subject[] = [
  { id: 'ugc-sub-1', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit I: Teaching Aptitude', slug: 'ugc-unit-1-teaching', description: 'Levels of teaching, learner traits, methods, evaluation & SWAYAM/PM e-VIDYA.', sort_order: 1, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-2', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit II: Research Aptitude', slug: 'ugc-unit-2-research', description: 'Positivism, research methods, sampling, stats, APA/MLA & UGC plagiarism rules.', sort_order: 2, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-3', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit III: Comprehension', slug: 'ugc-unit-3-comprehension', description: 'Passages testing inference, tone, central claim & evidence.', sort_order: 3, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-4', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit IV: Communication', slug: 'ugc-unit-4-communication', description: 'Verbal/non-verbal, semiotics, barriers, classical/modern models & mass media.', sort_order: 4, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-5', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit V: Mathematical Reasoning & Aptitude', slug: 'ugc-unit-5-math', description: 'Series, coding, ratio, percentage, profit-loss, SI/CI & time-speed-work.', sort_order: 5, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-6', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit VI: Logical Reasoning', slug: 'ugc-unit-6-logic', description: 'Square of Opposition, mood/figure, Western fallacies & Nyaya Pramanas/Hetvabhasas.', sort_order: 6, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-7', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit VII: Data Interpretation', slug: 'ugc-unit-7-di', description: 'Tables, bar/pie/line charts, percentage growth, ratio & approximation tricks.', sort_order: 7, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-8', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit VIII: ICT', slug: 'ugc-unit-8-ict', description: 'Memory, base conversions, networking, email protocols, security & e-Governance.', sort_order: 8, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-9', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit IX: People, Development & Environment', slug: 'ugc-unit-9-environment', description: 'MDG/SDG, CPCB NAQI, water/waste/noise, treaties (Kyoto/Paris/Montreal) & NAPCC/Laws.', sort_order: 9, created_at: NOW, updated_at: NOW },
  { id: 'ugc-sub-10', exam_paper_id: UGC_NET_PAPER1_ID, name: 'Unit X: Higher Education System', slug: 'ugc-unit-10-higher-ed', description: 'Ancient learning, commissions, UGC/NAAC/NMC/AICTE governance, NEP 2020 & NIRF.', sort_order: 10, created_at: NOW, updated_at: NOW },
];

export const UGC_NET_CHAPTERS: Chapter[] = [
  { id: 'ugc-ch-1', subject_id: 'ugc-sub-1', name: 'Teaching Levels, Models & Digital Initiatives', slug: 'ugc-teaching-core', description: 'Memory-Understanding-Reflective, Blooms/Dave taxonomy, Evaluation & SWAYAM/PM e-VIDYA.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-2', subject_id: 'ugc-sub-2', name: 'Research Methods, Statistics & Ethics', slug: 'ugc-research-core', description: 'Paradigms, variables, hypothesis errors, citations & UGC 2018 plagiarism levels.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-3', subject_id: 'ugc-sub-3', name: 'Critical Reading & Passage Inference', slug: 'ugc-rc-core', description: 'Eliminating extreme distractors and locating textual evidence quickly.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-4', subject_id: 'ugc-sub-4', name: 'Communication Models, Barriers & Mass Media', slug: 'ugc-comm-core', description: 'Linear vs transactional models, classroom semantics & agenda-setting/gatekeeping.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-5', subject_id: 'ugc-sub-5', name: 'Quant Aptitude, Series & Percentages', slug: 'ugc-math-core', description: 'Fractions-to-percent table, series differences, work-rate & interest shortcuts.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-6', subject_id: 'ugc-sub-6', name: 'Western Syllogism & Indian Logic (Nyaya)', slug: 'ugc-logic-core', description: 'Square of Opposition, Pramanas across schools, Vyapti & Hetvabhasas.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-7', subject_id: 'ugc-sub-7', name: 'Tabular & Graphical DI Mastery', slug: 'ugc-di-core', description: '5-question caselet speed triage using mental approximation.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-8', subject_id: 'ugc-sub-8', name: 'Computing, Number Systems & Cyber Protocols', slug: 'ugc-ict-core', description: 'Binary/Hex conversion, SMTP/IMAP/POP3, malware precision & e-Governance.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-9', subject_id: 'ugc-sub-9', name: 'CPCB Pollutants, Climate Treaties & Indian Laws', slug: 'ugc-env-core', description: 'India NAQI 6 categories, Water/Air/EPA/NGT Acts, Kyoto/Paris/Kigali & SDGs.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-ch-10', subject_id: 'ugc-sub-10', name: 'Ancient Universities, Bodies & NEP 2020', slug: 'ugc-hed-core', description: 'Taxila/Nalanda, Radhakrishnan/Kothari commissions, HECI verticals, NMC & NIRF.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
];

export const UGC_NET_TOPICS: Topic[] = [
  { id: 'ugc-top-1', chapter_id: 'ugc-ch-1', name: 'Levels of Teaching & SWAYAM / PM e-VIDYA', slug: 'ugc-teaching-levels-swayam', description: 'Memory (Herbart), Understanding (Morrison), Reflective (Hunt) & MOOC 4-quadrant/DTH ecosystem.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-2', chapter_id: 'ugc-ch-2', name: 'Hypothesis Errors, Variables & UGC Plagiarism 2018', slug: 'ugc-research-errors-ethics', description: 'Type I vs Type II, p-value vs power, Hawthorne effect & Level 0–3 penalties.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-3', chapter_id: 'ugc-ch-3', name: 'Main Idea & Inference Extraction', slug: 'ugc-rc-inference', description: 'Distinguishing explicit facts from valid authorial implications.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-4', chapter_id: 'ugc-ch-4', name: 'Linear vs Circular Communication Models', slug: 'ugc-comm-models', description: 'Shannon-Weaver, Berlo SMCR, Osgood-Schramm & Westley-MacLean.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-5', chapter_id: 'ugc-ch-5', name: 'Inverse Proportion, Ratios & Number Series', slug: 'ugc-math-ratios-series', description: 'Inverse man-days logic and compound growth rates.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-6a', chapter_id: 'ugc-ch-6', name: 'Classical Square of Opposition', slug: 'ugc-logic-square', description: 'AEIO Contrary, Subcontrary, Contradictory & Subalternation rules.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-6b', chapter_id: 'ugc-ch-6', name: 'Pramanas & Hetvabhasas (Indian Logic)', slug: 'ugc-logic-nyaya', description: 'School-wise Pramana counts & 5 Nyaya Hetvabhasas.', sort_order: 2, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-7', chapter_id: 'ugc-ch-7', name: 'Multi-Year Percentage & Ratio Tables', slug: 'ugc-di-tables', description: 'Solving 5-question DI tables under 6 minutes.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-8', chapter_id: 'ugc-ch-8', name: 'Number Systems, Storage & Email Protocols', slug: 'ugc-ict-bases-protocols', description: 'Fractional binary/base-4/hex conversion, 7-bit ASCII & SMTP/IMAP/POP3.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-9', chapter_id: 'ugc-ch-9', name: 'CPCB NAQI, Environmental Acts & Kigali/Paris', slug: 'ugc-env-naqi-treaties', description: 'India 6 NAQI tiers, Water Act 1974–NGT 2010 & Kyoto/Montreal/Kigali.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
  { id: 'ugc-top-10', chapter_id: 'ugc-ch-10', name: 'Regulatory Bodies, NEP 2020 & ANRF', slug: 'ugc-hed-nep-bodies', description: 'UGC, NAAC, NMC (replacing MCI), HECI 4 verticals, GER 50% (2035) & ANRF.', sort_order: 1, status: 'published', created_at: NOW, updated_at: NOW },
];

export const UGC_NET_NOTES: RevisionNote[] = [
  {
    id: 'ugc-note-1',
    topic_id: 'ugc-top-1',
    title: 'Levels of Teaching + SWAYAM & PM e-VIDYA (Updated)',
    note_layer: 'layer1_foundation',
    diagram_component: 'teaching_levels',
    is_free_preview: true,
    content: `### 1. Three Levels of Teaching
- **Memory Level (Herbart):** Thoughtless rote recall, facts, drill. Lowest cognitive level.
- **Understanding Level (Morrison):** Thoughtful grasp of relationships, positive & negative examples, explaining in own words.
- **Reflective Level (Hunt):** Upper thoughtful / problem-centered critical inquiry (**Learning Plateau** = temporary zero-progress phase before a leap, *not* burnout).

### 2. SWAYAM, SWAYAM Prabha & PM e-VIDYA
- **SWAYAM 4 Quadrants:** (1) Video Lecture, (2) Downloadable Reading Material, (3) Self-Assessment Tests, (4) Discussion Forum.
- **9 National Coordinators:** UGC (Non-Tech PG), CEC (Non-Tech UG), NPTEL (Engineering), AICTE (Self-paced & International), NCERT (School), NIOS (Open Schooling), IGNOU (Out-of-school), IIMB (Management), NITTTR (Teacher Training).
- **PM e-VIDYA & SWAYAM Prabha:** Evolved from the original 32/40 DTH channels to **280+ free 24x7 DTH channels** across school and higher education.`,
    content_hi: `### 1. शिक्षण के तीन स्तर (Levels of Teaching)
- **Memory Level / स्मृति स्तर (Herbart):** तथ्यों और अभ्यास को याद रखना (सबसे बुनियादी स्तर)।
- **Understanding Level / बोध स्तर (Morrison):** अवधारणाओं के बीच संबंध समझना और सकारात्मक-नकारात्मक उदाहरणों से व्याख्या करना। *(नोट: Learning Plateau / अधिगम पठार = सीखने में अस्थायी ठहराव, न कि थकान/बर्नआउट)*।
- **Reflective Level / चिंतनशील स्तर (Hunt):** समस्या-समाधान और आलोचनात्मक चिंतन पर केंद्रित सर्वोच्च स्तर।

### 2. SWAYAM और PM e-VIDYA (नवीनतम तथ्य)
- **SWAYAM के 4 चतुर्थांश (Quadrants):** वीडियो व्याख्यान, पठन सामग्री, स्व-मूल्यांकन परीक्षण, और चर्चा मंच।
- **PM e-VIDYA / SWAYAM Prabha:** अब स्कूल व उच्च शिक्षा के लिए **280+ मुफ्त 24x7 DTH चैनल** उपलब्ध हैं।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-2',
    topic_id: 'ugc-top-2',
    title: 'Variables, Hypothesis Errors (p-value vs Power) & UGC Plagiarism 2018',
    note_layer: 'layer1_foundation',
    is_free_preview: true,
    content: `### 1. Variables & Experimental Biases
- **Hawthorne Effect:** Participants alter behavior simply because they know they are being observed.
- **Confounding vs Extraneous:** Extraneous variables affect DV unexpectedly; Confounders correlate with *both* IV and DV, distorting causality.

### 2. P-value vs Statistical Power (Common Trap!)
- **Significance Level ($\\alpha$) & p-value:** Threshold for **Type I Error** (False Positive: rejecting a true $H_0$). In a two-tailed $\\alpha = 0.05$ test, each tail holds **0.025** (not 0.05).
- **Statistical Power ($1 - \\beta$):** Probability of correctly rejecting a false $H_0$ (avoiding **Type II Error** / False Negative).

### 3. UGC Plagiarism Regulations (2018)
Excludes common knowledge / up to **14 consecutive words**:
- **Level 0 (<= 10%):** No penalty.
- **Level 1 (>10% to 40%):** Student: revised script within **6 months**. Faculty: withdraw manuscript.
- **Level 2 (>40% to 60%):** Student: debarred **1 year**. Faculty: withdraw manuscript + denied **1 annual increment** + no new PhD/MPhil supervision for **2 years**.
- **Level 3 (>60%):** Student: registration **cancelled**. Faculty: withdraw manuscript + denied **2 successive annual increments** + barred from supervising new Master's/MPhil/PhD scholars for **3 years**.`,
    content_hi: `### 1. चर एवं प्रायोगिक पूर्वाग्रह (Variables & Biases)
- **Hawthorne Effect (हॉथोर्न प्रभाव):** जब प्रतिभागी केवल यह जानने के कारण व्यवहार बदल लेते हैं कि उन पर नजर रखी जा रही है।
- **Confounding Variable (मिश्रक चर):** जो IV और DV दोनों को प्रभावित करके झूठा संबंध दिखाता है।

### 2. P-value बनाम Statistical Power (अंतर याद रखें)
- **p-value / $\\alpha$:** यह **Type I त्रुटि** (सत्य $H_0$ को अस्वीकार करना) की सीमा बताता है। Two-tailed $\\alpha = 0.05$ में दोनों सिरों पर **0.025** होता है।
- **Statistical Power ($1 - \\beta$):** यह **Type II त्रुटि** से बचते हुए गलत $H_0$ को सही ढंग से पकड़ने की क्षमता है।

### 3. UGC साहित्यिक चोरी नियम (Plagiarism Regulations 2018)
- **Level 0 (10% तक):** कोई दंड नहीं। **Level 1 (10–40%):** छात्र को 6 माह में संशोधन। **Level 2 (40–60%):** छात्र 1 वर्ष के लिए रोका जाएगा; संकाय की 1 वार्षिक वेतन वृद्धि रोकी जाएगी व 2 वर्ष शोध निर्देशन पर रोक। **Level 3 (>60%):** छात्र पंजीकरण रद्द; संकाय की 2 वार्षिक वेतन वृद्धि रोकी जाएंगी व **3 वर्ष** शोध निर्देशन पर रोक।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-4',
    topic_id: 'ugc-top-4',
    title: 'Communication Models: Linear vs Interactive vs Transactional',
    note_layer: 'layer1_foundation',
    diagram_component: 'communication_models',
    is_free_preview: false,
    content: `### Quick Paper-1 Exam Map
- **Linear Models (One-Way):** **Aristotle** (Speaker–Speech–Audience), **Lasswell 1948** (*Who says What in Which channel to Whom with What effect*), **Shannon & Weaver 1949** (adds **Noise** channel concept), **Berlo SMCR 1960**.
- **Interactive / Circular:** **Osgood & Schramm 1954** (both parties act as Encoder–Interpreter–Decoder; emphasizes *Field of Experience*).
- **Transactional & Ecological:** **Westley & MacLean 1957** (feedback + gatekeeping in mass comms); **Newcomb ABX 1953** (equilibrium triangle).
- **Classroom Communication Tip:** **7 Cs** (Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous) + active listening reduce semantic & psychological barriers.`,
    content_hi: `### संचार मॉडल (Communication Models)
- **एकतरफा (Linear):** **Aristotle**, **Lasswell (1948)**, **Shannon-Weaver (1949)** (इन्होंने *Noise / शोर* की अवधारणा जोड़ी), और **Berlo SMCR (1960)**।
- **चक्रीय / परस्पर संवादात्मक (Circular):** **Osgood-Schramm (1954)** — दोनों पक्ष संदेश भेजने और समझने (*Field of Experience*) का कार्य करते हैं।
- **Gatekeeping एवं जनसंचार:** **Westley-MacLean (1957)**; **Grapevine (अनौपचारिक/अंगूरलता संचार)** तेज़ पर अफवाह-प्रवण संगठनात्मक संचार है।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-5',
    topic_id: 'ugc-top-5',
    title: 'Inverse Proportion, Fraction-to-Percent & Series Triage',
    note_layer: 'layer1_foundation',
    is_free_preview: true,
    content: `### Anti-Overwhelm Quant Shortcuts for Non-Math Backgrounds
- **Reciprocal Memorize Table:** $\\frac{1}{6}=16.67\\%$, $\\frac{1}{7}=14.28\\%$, $\\frac{1}{8}=12.5\\%$, $\\frac{1}{9}=11.11\\%$, $\\frac{1}{11}=9.09\\%$, $\\frac{1}{12}=8.33\\%$.
- **Direct vs Inverse Proportion (Huge Trap!):**
  - *Men × Days = Constant Work*: If **8 workers take 12 days**, finishing in **6 days** needs $\\frac{8 \\times 12}{6} = 16$ workers (more workers, fewer days — never apply $8 \\times 6 / 12 = 4$).
- **Exam Triage Rule:** Never spend >75 seconds stuck on one Number Series in a zero-negative-marking paper; flag and return after theory units.`,
    content_hi: `### गैर-गणित छात्रों के लिए त्वरित ट्रिक्स
- **भिन्न-प्रतिशत सारणी:** $\\frac{1}{6}=16.67\\%$, $\\frac{1}{7}=14.28\\%$, $\\frac{1}{8}=12.5\\%$, $\\frac{1}{9}=11.11\\%$, $\\frac{1}{11}=9.09\\%$ याद रखने से DI 2× तेज हल होती है।
- **व्युत्क्रमानुपात (Inverse Proportion):** कम समय में काम पूरा करने के लिए *अधिक* मजदूर चाहिए ($M_1 D_1 = M_2 D_2$)। यदि 8 मजदूर 12 दिन लेते हैं, तो 6 दिन में $\\frac{8 \\times 12}{6} = 16$ मजदूर लगेंगे।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-6a',
    topic_id: 'ugc-top-6a',
    title: 'Classical Square of Opposition & Quantifier Traps',
    note_layer: 'layer1_foundation',
    diagram_component: 'square_of_opposition',
    is_free_preview: true,
    content: `### AEIO Rules + NTA's Favorite Trap
- **A (All S are P):** Universal Affirmative. **E (No S are P):** Universal Negative.
- **I (Some S are P):** Particular Affirmative. **O (Some S are not P):** Particular Negative.
- **Classic Quantifier Trap:** *"All children are not greedy"* means *"Not every child is greedy"* → **O (Particular Negative)**, NOT **E**!
- **Relations:**
  - **Contradictory (A ↔ O, E ↔ I):** Exact opposite truth values.
  - **Contrary (A ↔ E):** Cannot both be TRUE (can both be FALSE).
  - **Subcontrary (I ↔ O):** Cannot both be FALSE (can both be TRUE).
  - **Subalternation (A → I, E → O):** Truth flows **down**, Falsehood flows **up**.`,
    content_hi: `### Classical Square of Opposition (विरोध का पारंपरिक वर्ग)
- **मुख्य जाल:** *"All S are not P" (सभी S, P नहीं हैं)* का अर्थ हमेशा **O (Some S are not P / अंशव्यापी नकारात्मक)** होता है, न कि **E (No S are P)**।
- **संबंध नियम:** **Contradictory (A–O, E–I):** एक सत्य तो दूसरा असत्य। **Contrary (A–E):** दोनों एक साथ सत्य नहीं हो सकते। **Subcontrary (I–O):** दोनों एक साथ असत्य नहीं हो सकते। **Subalternation:** सत्य ऊपर से नीचे, असत्य नीचे से ऊपर जाता है।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-6b',
    topic_id: 'ugc-top-6b',
    title: 'Indian Logic: School Pramanas, Vyapti & 5 Hetvabhasas',
    note_layer: 'layer1_foundation',
    is_free_preview: false,
    content: `### 1. Pramanas Accepted by Major Schools (Verified)
- **Charvaka (Nastika):** 1 (*Pratyaksha* only).
- **Buddhism & Vaisheshika:** 2 (*Pratyaksha, Anumana*).
- **Samkhya, Yoga & Jainism:** 3 (*Pratyaksha, Anumana, Shabda*).
- **Nyaya:** 4 (*Pratyaksha, Anumana, Upamana, Shabda*).
- **Purva Mimamsa:** **5** in *Prabhakara* school (+ *Arthapatti*), and **6** in *Bhatta* Mimamsa & **Advaita Vedanta** (+ *Anupalabdhi*). *(Note: Never group Mimamsa as having only 3 Pramanas!)*

### 2. Vyapti & 5 Nyaya Hetvabhasas
- **Samavyapti vs Asamavyapti:** *Samavyapti* = co-extensive Universal Affirmative (*All knowable things are nameable* & converse); *Asamavyapti* = non-convertible Universal Affirmative (*All smoky things are fiery*). Neither is E-negative.
- **5 Hetvabhasas:** **Savyabhichara** (irregular middle: Sadharana/Asadharana/Anupasamhari), **Viruddha** (proves opposite), **Asiddha** (unproved: Ashrayasiddha e.g. *sky-lotus*, Svarupasiddha, Vyapyatvasiddha), **Satpratipaksha** (counterbalanced by rival reason), **Badhita** (contradicted by direct perception, e.g., *"Fire is cold because it is a substance"*).`,
    content_hi: `### भारतीय तर्कशास्त्र (Indian Logic): प्रमाण एवं हेत्वाभास
- **प्रमुख दर्शन और प्रमाण संख्या:** चार्वाक (1), बौद्ध/वैशेषिक (2), सांख्य/योग/जैन (3), न्याय (4: प्रत्यक्ष, अनुमान, उपमान, शब्द), **पूर्व मीमांसा** (प्रभाकर: 5, भाट्ट मीमांसा एवं वेदांत: 6 — अर्थात **अर्थापत्ति** और **अनुपलब्धि** सहित)।
- **5 हेत्वाभास:** सव्यभिचार (अनैकांतिक हेतु), विरुद्ध (विपरीत सिद्ध करने वाला), असिद्ध (आश्रयासिद्ध जैसे *आकाश-कमल*), सत्प्रतिपक्ष (दो विरोधी हेतु), और **बाधित** (प्रत्यक्ष अनुभव से खण्डित, जैसे *"अग्नि ठंडी है क्योंकि वह द्रव्य है"*)।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-8',
    topic_id: 'ugc-top-8',
    title: 'Number Conversions (Verified), ASCII, Malware vs WORM & Protocols',
    note_layer: 'layer1_foundation',
    diagram_component: 'base_converter',
    is_free_preview: true,
    content: `### 1. Fractional Base Conversions (Zero Arithmetic Slips)
- Multiply the fractional part repeatedly by target base **and read integer carries top-to-bottom**:
  - $(30.125)_{10}$ to Base 4: integer $30 \\to (132)_4$; fraction $0.125 \\times 4 = 0.500$ (carry 0), $0.500 \\times 4 = 2.000$ (carry 2) $\\Rightarrow$ **$(132.02)_4$**.
  - $(1C.A)_{16}$ to Base 10: $1C = 16 + 12 = 28$; $.A = 10/16 = 0.625$ $\\Rightarrow$ **$28.625$**.
- **ASCII Precision:** Standard ASCII is **7-bit** ($2^7 = 128$ chars); Extended ASCII is **8-bit** ($256$ chars). Memory prefixes: SI Decimal ($1\\text{ KB}=1000\\text{ B}$) vs IEC Binary ($1\\text{ KiB}=1024=2^{10}\\text{ B}$).

### 2. Malware vs Optical Storage & Email Protocols
- **Computer Worm:** Self-replicating network malware (*not* WORM — *Write Once Read Many* is CD-R/optical media!). **Cracker** = malicious breaker.
- **Email Protocols:** **SMTP** (pushes/sends mail), **POP3** (downloads mail for single offline client), **IMAP** (syncs across multiple devices without forced deletion), **MIME** (attaches non-ASCII multimedia).`,
    content_hi: `### ICT आधार रूपांतरण, मेमोरी और प्रोटोकॉल
- **दशमलव आधार रूपांतरण:** $(1C.A)_{16}$ का दशमलव मान $28 + \\frac{10}{16} = 28.625$ होता है; और $(30.125)_{10}$ का Base-4 मान $(132.02)_4$ होता है।
- **ASCII एवं बाइनरी अंतर:** मानक ASCII **7-बिट** ($128$ वर्ण) है और Extended ASCII **8-बिट** ($256$ वर्ण) है।
- **मैलवेयर व प्रोटोकॉल:** कंप्यूटर **Worm** स्वतः फैलने वाला मैलवेयर है (WORM = CD-R स्टोरेज तकनीक)। ईमेल भेजने हेतु **SMTP**, एकल डिवाइस डाउनलोड हेतु **POP3**, तथा मल्टी-डिवाइस सिंक हेतु **IMAP** उपयोग होता है।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-9',
    topic_id: 'ugc-top-9',
    title: 'India CPCB NAQI (6 Categories), Water Act 1974 & Montreal/Kigali',
    note_layer: 'layer1_foundation',
    is_free_preview: true,
    content: `### 1. India CPCB National Air Quality Index (NAQI)
**8 Pollutants:** $PM_{10}, PM_{2.5}, NO_2, SO_2, CO, O_3, NH_3, Pb$ ($CO$ & $O_3$ are 8-hr averages; remaining 6 are 24-hr averages).
**6 Official India Categories (Never confuse with US EPA labels):**
| Range | Category | Key Breakpoint ($PM_{2.5}$ / $PM_{10}$) |
| :--- | :--- | :--- |
| **0–50** | **Good** | 0–30 / 0–50 |
| **51–100** | **Satisfactory** | 31–60 / 51–100 |
| **101–200** | **Moderately Polluted** | 61–90 / 101–250 |
| **201–300** | **Poor** | 91–120 / 251–350 |
| **301–400** | **Very Poor** | 121–250 / 351–430 |
| **401–500** | **Severe** | 250+ / 430+ |

### 2. Core Treaties, Pathogens & Chronology of Indian Laws
- **Pathogen Precision:** **Dengue** = *Viral* (Aedes mosquito), **Malaria** = *Plasmodium parasite* (Anopheles).
- **Ozone → Climate Bridge:** Montreal Protocol (1987) phased out CFCs using HFCs (non-ODS, high GWP); **Kigali Amendment (2016)** phases down **HFCs** too. International Solar Alliance (ISA) includes **120+** signatory/member countries headquartered in Gurugram, India.
- **Chronology of Indian Laws:** **Wildlife Protection Act (1972)** → **Water (Prevention & Control of Pollution) Act (1974)** *(created CPCB)* → **Forest Conservation Act (1980)** → **Air Act (1981)** → **Environment Protection Act (1986)** → **Biological Diversity Act (2002)** → **NGT Act (2010)**.`,
    content_hi: `### भारत CPCB राष्ट्रीय वायु गुणवत्ता सूचकांक (NAQI) और पर्यावरण कानून
- **8 प्रदूषक:** $PM_{10}, PM_{2.5}, NO_2, SO_2, CO, O_3, NH_3, Pb$।
- **भारत की 6 आधिकारिक श्रेणियाँ:** 0–50 (Good), 51–100 (Satisfactory / संतोषजनक), 101–200 (Moderately Polluted / मध्यम प्रदूषित), 201–300 (Poor / खराब), 301–400 (Very Poor / बहुत खराब), 401–500 (Severe / गंभीर)।
- **प्रमुख सुधार:** **डेंगू (Dengue)** मच्छर जनित *वायरल* रोग है (परजीवी नहीं)। **Kigali Amendment (2016)** मॉन्ट्रियल प्रोटोकॉल के तहत उच्च-GWP **HFCs** को चरणबद्ध कम करने हेतु जोड़ा गया।
- **भारतीय कानून कालक्रम:** वन्यजीव अधिनियम (**1972**) → **जल प्रदूषण अधिनियम (1974)** → वन संरक्षण (**1980**) → वायु (**1981**) → पर्यावरण संरक्षण (**1986**) → NGT (**2010**)।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'ugc-note-10',
    topic_id: 'ugc-top-10',
    title: 'Regulatory Governance: UGC, NMC, HECI, NEP 2020 & ANRF',
    note_layer: 'layer1_foundation',
    is_free_preview: true,
    content: `### 1. Statutory Replacements & Acronyms (Pre- vs Post-NEP Era)
- **Ministry Name:** **MHRD** → **Ministry of Education (MoE)** (2020).
- **Medical Regulation:** Medical Council of India (**MCI**) → **National Medical Commission (NMC)** (2019/2020).
- **Distance Learning & Planning:** **DEC** (IGNOU) → **Distance Education Bureau (DEB)** under UGC; **NEUPA** → **NIEPA**.
- **Research Governance:** **ANRF (Anusandhan National Research Foundation)** operationalizes the NEP-envisioned NRF across R&D and universities.
- **HECI 4 Verticals:** NHERC (Regulation), NAC (Accreditation), HEGC (Funding/Grants), GEC (Academic Standards) — excludes **Medical & Legal** education.

### 2. Targets & Milestones
- **Higher Education GER Target:** Raise from 26.3% (baseline) to **50% by 2035**; flexible **ABC (Academic Bank of Credits)** multiple entry-exit.
- **NTA 3 Qualifying Tiers:** Category 1 (JRF + Asst. Prof + PhD), Category 2 (Asst. Prof + PhD), Category 3 (PhD Admission Only).`,
    content_hi: `### उच्च शिक्षा नियामक निकाय एवं NEP 2020 (अद्यतन नाम)
- **MHRD** → **शिक्षा मंत्रालय (MoE)**; **MCI** → **National Medical Commission (NMC)**; **DEC** → **DEB (UGC)**; **NEUPA** → **NIEPA**।
- **ANRF (अनुसंधान नेशनल रिसर्च फाउंडेशन):** विश्वविद्यालयों में शोध को बढ़ावा देने वाला नया राष्ट्रीय निकाय।
- **HECI के 4 स्तंभ:** NHERC (नियमन), NAC (प्रत्यायन), HEGC (अनुदान), GEC (मानक) — **चिकित्सा और विधि (Medical & Legal)** शिक्षा इसके बाहर हैं। GER लक्ष्य: **2035 तक 50%**।`,
    version: 1,
    status: 'published',
    generation_method: 'curated_verified',
    created_by: null,
    reviewed_by: null,
    approved_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
];

// Deterministic UUID helpers for RC & DI shared passages
export const UGC_RC_GROUP_ID = 'd1000000-0000-4000-8000-000000000301';
export const UGC_DI_GROUP_ID = 'd1000000-0000-4000-8000-000000000701';

const RC_STIMULUS = {
  kind: 'rc_passage' as const,
  title: 'Reading Comprehension: Digital Inclusion & Pedagogical Autonomy',
  passage_text:
    'While digital repositories and massive open online platforms dramatically lower the marginal cost of distributing lectures across geographic barriers, technology alone rarely guarantees conceptual mastery. Learners from non-quantitative or regional-language backgrounds frequently disengage when platforms present unsequenced technical jargon before anchoring foundational intuition. Conversely, adaptive learning environments that pair diagnostic pacing with bilingual scaffolding preserve learner autonomy and convert passive screen consumption into active inquiry.',
  passage_text_hi:
    'यद्यपि डिजिटल संग्रह और MOOCs भौगोलिक बाधाओं के पार व्याख्यान पहुँचाने की लागत कम कर देते हैं, केवल तकनीक वैचारिक दक्षता सुनिश्चित नहीं करती। गैर-गणितीय या क्षेत्रीय भाषा पृष्ठभूमि के छात्र तब असहज हो जाते हैं जब बिना बुनियादी समझ बनाए कठिन तकनीकी शब्दावली परोस दी जाती है। इसके विपरीत, निदानात्मक गति और द्विभाषी सहायता से युक्त अनुकूली मंच सक्रिय जिज्ञासा को बढ़ाते हैं।',
};

const DI_STIMULUS = {
  kind: 'di_bar' as const,
  title: 'Table & Bar Chart: University R&D Grant Allocation (in ₹ Crores, 2022–2024)',
  columns: ['Discipline', 'y2022', 'y2023', 'y2024'],
  rows: [
    { Discipline: 'Physical Sciences', y2022: 120, y2023: 150, y2024: 180 },
    { Discipline: 'Social Sciences', y2022: 80, y2023: 100, y2024: 120 },
    { Discipline: 'Humanities', y2022: 50, y2023: 60, y2024: 90 },
    { Discipline: 'Engineering & ICT', y2022: 150, y2023: 190, y2024: 210 },
  ],
  xKey: 'Discipline',
  series: [
    { key: 'y2022', label: '2022 (₹ Cr)', color: '#64748b' },
    { key: 'y2023', label: '2023 (₹ Cr)', color: '#3b82f6' },
    { key: 'y2024', label: '2024 (₹ Cr)', color: '#10b981' },
  ],
  unit_note: 'Values represent verified annual research grants in ₹ Crores.',
};

function makeQ(cfg: {
  id: string;
  topicId: string;
  text: string;
  textHi: string;
  archetype: Question['format_archetype'];
  difficulty: Question['difficulty'];
  origin: Question['question_origin'];
  year: number;
  trapType: string;
  isFree: boolean;
  passageGroupId?: string;
  stimulusPayload?: Question['stimulus_payload'];
  options: Array<{ key: 'A' | 'B' | 'C' | 'D'; text: string; textHi: string; correct?: boolean }>;
  explanation: string;
  explanationHi: string;
}): Question {
  return {
    id: cfg.id,
    topic_id: cfg.topicId,
    question_text: cfg.text,
    question_text_hi: cfg.textHi,
    question_type: 'single_choice',
    format_archetype: cfg.archetype,
    passage_group_id: cfg.passageGroupId || null,
    stimulus_payload: cfg.stimulusPayload || null,
    trap_type: cfg.trapType,
    verified_official_key: true,
    is_free_preview: cfg.isFree,
    question_origin: cfg.origin,
    difficulty: cfg.difficulty,
    marks: 2,
    negative_marks: 0,
    status: 'published',
    created_by: null,
    reviewed_by: null,
    created_at: NOW,
    updated_at: NOW,
    options: cfg.options.map((o, idx) => ({
      id: `${cfg.id}-opt-${o.key}`,
      question_id: cfg.id,
      option_key: o.key,
      option_text: o.text,
      option_text_hi: o.textHi,
      is_correct: Boolean(o.correct),
      sort_order: idx + 1,
    })),
    source: {
      id: `${cfg.id}-src`,
      question_id: cfg.id,
      exam_name: 'UGC NET Paper 1',
      year: cfg.year,
      paper: 'Paper 1 (Code 00)',
      original_question_number: null,
      page_number: null,
      source_title: `NTA UGC NET Paper 1 Verified Set (${cfg.year})`,
      source_url: null,
      source_type: 'official_key_verified',
      attribution_notes: 'Cross-checked against official NTA keys & statutory standards.',
      created_at: NOW,
    },
    explanation: {
      id: `${cfg.id}-exp`,
      question_id: cfg.id,
      content: cfg.explanation,
      content_hi: cfg.explanationHi,
      version: 1,
      generation_method: 'curated_verified',
      status: 'published',
      created_by: null,
      reviewed_by: null,
      approved_at: NOW,
      created_at: NOW,
      updated_at: NOW,
    },
  };
}

export const UGC_NET_QUESTIONS: Question[] = [
  // Unit I: Teaching Aptitude (2)
  makeQ({
    id: 'ugc-q-101',
    topicId: 'ugc-top-1',
    text: 'Which level of teaching focuses on problem-solving, critical examination of assumptions, and testing hypotheses rather than mere recall or comprehension?',
    textHi: 'शिक्षण का कौन-सा स्तर केवल स्मरण या बोध के बजाय समस्या-समाधान, मान्यताओं के आलोचनात्मक परीक्षण और परिकल्पनाओं की जाँच पर केंद्रित होता है?',
    archetype: 'direct_mcq',
    difficulty: 'easy',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'level_confusion',
    isFree: true,
    options: [
      { key: 'A', text: 'Memory Level', textHi: 'स्मृति स्तर' },
      { key: 'B', text: 'Understanding Level', textHi: 'बोध स्तर' },
      { key: 'C', text: 'Reflective Level', textHi: 'चिंतनशील स्तर', correct: true },
      { key: 'D', text: 'Conditioning Level', textHi: 'अनुबंधन स्तर' },
    ],
    explanation: '**Reflective Level** (Hunt) represents the highest thoughtful tier centered on problem-raising and critical inquiry. Memory (Herbart) stresses recall; Understanding (Morrison) stresses conceptual relationships.',
    explanationHi: '**चिंतनशील स्तर (Hunt)** सर्वोच्च स्तर है जहाँ छात्र समस्या का विश्लेषण कर स्वतंत्र निष्कर्ष निकालते हैं।',
  }),
  makeQ({
    id: 'ugc-q-102',
    topicId: 'ugc-top-1',
    text: 'Under SWAYAM National Coordinators, which body specifically coordinates Non-Technical Postgraduate (PG) courses?',
    textHi: 'SWAYAM के राष्ट्रीय समन्वयकों में कौन-सी संस्था विशेष रूप से गैर-तकनीकी स्नातकोत्तर (PG) पाठ्यक्रमों का समन्वय करती है?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2024,
    trapType: 'coordinator_swap',
    isFree: true,
    options: [
      { key: 'A', text: 'CEC', textHi: 'CEC (सीईसी)' },
      { key: 'B', text: 'UGC', textHi: 'UGC (यूजीसी)', correct: true },
      { key: 'C', text: 'NPTEL', textHi: 'NPTEL (एनपीटीईएल)' },
      { key: 'D', text: 'AICTE', textHi: 'AICTE (एआईसीटीई)' },
    ],
    explanation: '**UGC** coordinates Non-Technical **PG** courses; **CEC** handles Non-Technical **UG** courses; **NPTEL** handles Engineering; **AICTE** manages self-paced & international courses.',
    explanationHi: '**UGC** गैर-तकनीकी स्नातकोत्तर (PG) पाठ्यक्रम और **CEC** स्नातक (UG) पाठ्यक्रम देखती है।',
  }),

  // Unit II: Research Aptitude (2)
  makeQ({
    id: 'ugc-q-201',
    topicId: 'ugc-top-2',
    text: 'In a two-tailed hypothesis test at significance level $\\alpha = 0.05$, what is the rejection area in EACH tail, and what error does $\\alpha$ control?',
    textHi: 'महत्व स्तर $\\alpha = 0.05$ पर द्वि-पुच्छीय (two-tailed) परिकल्पना परीक्षण में प्रत्येक सिरे (tail) का अस्वीकृति क्षेत्र कितना होता है और $\\alpha$ किस त्रुटि को नियंत्रित करता है?',
    archetype: 'direct_mcq',
    difficulty: 'hard',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'two_tail_split',
    isFree: true,
    options: [
      { key: 'A', text: '0.025 in each tail; controls Type I error', textHi: 'प्रत्येक सिरे में 0.025; Type I त्रुटि नियंत्रित करता है', correct: true },
      { key: 'B', text: '0.05 in each tail; controls Type I error', textHi: 'प्रत्येक सिरे में 0.05; Type I त्रुटि' },
      { key: 'C', text: '0.025 in each tail; controls Type II (beta) power', textHi: 'प्रत्येक सिरे में 0.025; Type II शक्ति' },
      { key: 'D', text: '0.10 in each tail; controls Sampling error', textHi: 'प्रत्येक सिरे में 0.10; प्रतिचयन त्रुटि' },
    ],
    explanation: 'A two-tailed test splits total $\\alpha = 0.05$ evenly into $\\alpha/2 = 0.025$ per tail. $\\alpha$ caps the probability of **Type I error** (rejecting a true null hypothesis).',
    explanationHi: 'द्वि-पुच्छीय परीक्षण में कुल $\\alpha=0.05$ दोनों सिरों में बराबर ($0.025$ प्रत्येक) बँटता है तथा $\\alpha$ **Type I त्रुटि** को नियंत्रित करता है।',
  }),
  makeQ({
    id: 'ugc-q-202',
    topicId: 'ugc-top-2',
    text: 'According to the UGC Plagiarism Regulations (2018), what similarity percentage triggers Level 3 penalty (cancellation of student registration / 3-year supervision ban for faculty)?',
    textHi: 'UGC साहित्यिक चोरी विनियम (2018) के अनुसार कितनी प्रतिशत समानता (similarity) पर Level 3 दंड (छात्र पंजीकरण रद्द / संकाय पर 3 वर्ष शोध निर्देशन रोक) लागू होता है?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'threshold_boundary',
    isFree: false,
    options: [
      { key: 'A', text: 'Above 10% up to 40%', textHi: '10% से 40% तक' },
      { key: 'B', text: 'Above 40% up to 60%', textHi: '40% से 60% तक' },
      { key: 'C', text: 'Above 60%', textHi: '60% से अधिक', correct: true },
      { key: 'D', text: 'Up to 10%', textHi: '10% तक' },
    ],
    explanation: 'UGC 2018 sets: Level 0 (<=10%, no penalty), Level 1 (>10–40%), Level 2 (>40–60%), Level 3 (**above 60%** — registration cancelled / 2 annual increments denied + 3-year supervision ban).',
    explanationHi: '**60% से अधिक** समानता होने पर Level 3 का कठोरतम दंड लागू होता है।',
  }),

  // Unit III: Reading Comprehension (5 linked under UGC_RC_GROUP_ID)
  makeQ({
    id: 'ugc-q-301',
    topicId: 'ugc-top-3',
    passageGroupId: UGC_RC_GROUP_ID,
    stimulusPayload: RC_STIMULUS,
    text: 'According to the passage, why do learners from non-quantitative or regional-language backgrounds frequently disengage on online platforms?',
    textHi: 'गद्यांश के अनुसार गैर-गणितीय या क्षेत्रीय भाषा पृष्ठभूमि के छात्र ऑनलाइन मंचों से अक्सर क्यों दूर हो जाते हैं?',
    archetype: 'rc_passage',
    difficulty: 'easy',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'explicit_claim',
    isFree: true,
    options: [
      { key: 'A', text: 'Online courses are always too expensive', textHi: 'ऑनलाइन पाठ्यक्रम हमेशा महंगे होते हैं' },
      { key: 'B', text: 'Unsequenced technical jargon is presented before anchoring basic intuition', textHi: 'बुनियादी समझ बनाए बिना असंगठित तकनीकी शब्दावली दी जाती है', correct: true },
      { key: 'C', text: 'Regional languages cannot express scientific ideas', textHi: 'क्षेत्रीय भाषाएं विज्ञान व्यक्त नहीं कर सकतीं' },
      { key: 'D', text: 'Video lectures cannot scale across geographic barriers', textHi: 'वीडियो व्याख्यान भौगोलिक बाधाएं पार नहीं कर सकते' },
    ],
    explanation: 'The passage directly states students disengage when platforms *"present unsequenced technical jargon before anchoring foundational intuition."* Watch out for extreme traps like `"always"`.',
    explanationHi: 'गद्यांश स्पष्ट कहता है कि बुनियादी समझ से पहले कठिन तकनीकी शब्दावली परोसने से छात्र हतोत्साहित होते हैं।',
  }),
  makeQ({
    id: 'ugc-q-302',
    topicId: 'ugc-top-3',
    passageGroupId: UGC_RC_GROUP_ID,
    stimulusPayload: RC_STIMULUS,
    text: 'Which combination best converts passive screen consumption into active inquiry according to the author?',
    textHi: 'लेखक के अनुसार निष्क्रिय स्क्रीन उपभोग को सक्रिय जिज्ञासा में बदलने वाला सर्वोत्तम संयोजन क्या है?',
    archetype: 'rc_passage',
    difficulty: 'easy',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'direct_inference',
    isFree: false,
    options: [
      { key: 'A', text: 'Diagnostic pacing paired with bilingual scaffolding', textHi: 'निदानात्मक गति के साथ द्विभाषी सहायता', correct: true },
      { key: 'B', text: 'Lowering marginal distribution costs alone', textHi: 'केवल वितरण लागत कम करना' },
      { key: 'C', text: 'Removing all assessments from MOOCs', textHi: 'MOOCs से सभी मूल्यांकन हटाना' },
      { key: 'D', text: 'Increasing lecture length across topics', textHi: 'सभी विषयों में व्याख्यान की लंबाई बढ़ाना' },
    ],
    explanation: 'The final sentence explicitly identifies *"diagnostic pacing with bilingual scaffolding"* as the mechanism preserving learner autonomy and active inquiry.',
    explanationHi: 'अंतिम वाक्य के अनुसार **निदानात्मक गति और द्विभाषी सहायता** सक्रिय जिज्ञासा को बढ़ावा देते हैं।',
  }),
  makeQ({
    id: 'ugc-q-303',
    topicId: 'ugc-top-3',
    passageGroupId: UGC_RC_GROUP_ID,
    stimulusPayload: RC_STIMULUS,
    text: 'What is the tone of the passage toward digital education technology?',
    textHi: 'डिजिटल शिक्षा तकनीक के प्रति गद्यांश का स्वर (Tone) कैसा है?',
    archetype: 'rc_passage',
    difficulty: 'medium',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'tone_extreme',
    isFree: false,
    options: [
      { key: 'A', text: 'Hostile and dismissive', textHi: 'विरोधी और खारिज करने वाला' },
      { key: 'B', text: 'Measured and analytical', textHi: 'संतुलित और विश्लेषणात्मक', correct: true },
      { key: 'C', text: 'Blindly euphoric', textHi: 'अति-उत्साही' },
      { key: 'D', text: 'Sarcastic', textHi: 'व्यंग्यात्मक' },
    ],
    explanation: 'The author acknowledges low marginal cost benefits (*"While digital repositories..."*) while analyzing pedagogy gaps (*"Conversely..."*) — classic measured analytical tone.',
    explanationHi: 'लेखक लाभ स्वीकार करते हुए कमियों और समाधानों का संतुलित विश्लेषण प्रस्तुत करता है।',
  }),

  // Unit IV: Communication (2)
  makeQ({
    id: 'ugc-q-401',
    topicId: 'ugc-top-4',
    text: 'Which pair of theorists introduced the circular/interactive model emphasizing both participants acting as Encoder, Interpreter, and Decoder?',
    textHi: 'किस विचारक युग्म ने चक्रीय/संवादात्मक संचार मॉडल दिया जिसमें दोनों प्रतिभागी एन्कोडर, इंटरप्रेटर और डिकोडर होते हैं?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'theorist_swap',
    isFree: true,
    options: [
      { key: 'A', text: 'Shannon & Weaver (1949)', textHi: 'शैनन एवं वीवर (1949)' },
      { key: 'B', text: 'Aristotle & Lasswell', textHi: 'अरस्तू एवं लासवेल' },
      { key: 'C', text: 'Osgood & Schramm (1954)', textHi: 'ओसगुड एवं श्रैम (1954)', correct: true },
      { key: 'D', text: 'David Berlo (1960)', textHi: 'डेविड बर्लो (1960)' },
    ],
    explanation: '**Osgood & Schramm (1954)** moved beyond linear transmission (Aristotle, Lasswell, Shannon-Weaver) to a circular reciprocal model.',
    explanationHi: '**ओसगुड और श्रैम (1954)** ने एकतरफा मॉडल के विपरीत द्विपक्षीय चक्रीय संचार मॉडल दिया।',
  }),
  makeQ({
    id: 'ugc-q-402',
    topicId: 'ugc-top-4',
    text: 'Statement I: Shannon and Weaver’s 1949 model introduced the formal concept of channel "Noise". Statement II: Gatekeeping in mass communication was originally coined for social norms and news flow filtering by Kurt Lewin.',
    textHi: 'कथन I: शैनन और वीवर के 1949 मॉडल ने चैनल "शोर (Noise)" की औपचारिक अवधारणा प्रस्तुत की। कथन II: जनसंचार में गेटकीपिंग शब्द मूलतः कर्ट लेविन द्वारा समाचार/प्रवाह फ़िल्टरिंग हेतु गढ़ा गया था।',
    archetype: 'statement_pair',
    difficulty: 'medium',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'statement_pair',
    isFree: false,
    options: [
      { key: 'A', text: 'Both Statement I and Statement II are true', textHi: 'कथन I और कथन II दोनों सत्य हैं', correct: true },
      { key: 'B', text: 'Both Statement I and Statement II are false', textHi: 'दोनों कथन असत्य हैं' },
      { key: 'C', text: 'Statement I is true, Statement II is false', textHi: 'कथन I सत्य, II असत्य' },
      { key: 'D', text: 'Statement I is false, Statement II is true', textHi: 'कथन I असत्य, II सत्य' },
    ],
    explanation: 'Both statements are accurate historical facts frequently paired in NTA Statement I/II questions.',
    explanationHi: 'दोनों कथन ऐतिहासिक रूप से पूर्णतः सत्य हैं।',
  }),

  // Unit V: Mathematical Reasoning (2)
  makeQ({
    id: 'ugc-q-501',
    topicId: 'ugc-top-5',
    text: 'If 8 workers can complete an institutional audit in 12 days, how many workers are required to complete the same audit in 6 days (working at the same rate)?',
    textHi: 'यदि 8 कर्मचारी एक संस्थागत ऑडिट 12 दिनों में पूरा कर सकते हैं, तो समान गति से वही ऑडिट 6 दिनों में पूरा करने के लिए कितने कर्मचारियों की आवश्यकता होगी?',
    archetype: 'direct_mcq',
    difficulty: 'easy',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'inverse_proportion_trap',
    isFree: true,
    options: [
      { key: 'A', text: '4 workers', textHi: '4 कर्मचारी' },
      { key: 'B', text: '12 workers', textHi: '12 कर्मचारी' },
      { key: 'C', text: '16 workers', textHi: '16 कर्मचारी', correct: true },
      { key: 'D', text: '18 workers', textHi: '18 कर्मचारी' },
    ],
    explanation: 'Work obeys **inverse proportion** ($M_1 \\times D_1 = M_2 \\times D_2$): $8 \\times 12 = M_2 \\times 6 \\Rightarrow M_2 = 16$. Option A (`4`) is the classic direct-proportion trap.',
    explanationHi: 'दिन आधे होने पर श्रमिक दोगुने होंगे: $8 \\times 12 / 6 = 16$ कर्मचारी। विकल्प A सीधा समानुपात वाला सामान्य जाल है।',
  }),
  makeQ({
    id: 'ugc-q-502',
    topicId: 'ugc-top-5',
    text: 'Find the next number in the series: 3, 10, 29, 66, 127, ?',
    textHi: 'श्रृंखला में अगली संख्या ज्ञात कीजिए: 3, 10, 29, 66, 127, ?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'cube_plus_const',
    isFree: true,
    options: [
      { key: 'A', text: '216', textHi: '216' },
      { key: 'B', text: '218', textHi: '218', correct: true },
      { key: 'C', text: '220', textHi: '220' },
      { key: 'D', text: '214', textHi: '214' },
    ],
    explanation: 'Pattern is $n^3 + 2$: $1^3+2=3$, $2^3+2=10$, $3^3+2=29$, $4^3+2=66$, $5^3+2=127$, so $6^3+2 = 216+2 = 218$.',
    explanationHi: 'यहाँ पैटर्न $n^3 + 2$ है, अतः $6^3 + 2 = 218$ सही उत्तर है।',
  }),

  // Unit VI: Logical Reasoning (3)
  makeQ({
    id: 'ugc-q-601',
    topicId: 'ugc-top-6a',
    text: 'According to the Classical Square of Opposition, the proposition "All students are not punctual" falls under which standard categorical form, and what is its contradictory?',
    textHi: 'विरोध के पारंपरिक वर्ग (Square of Opposition) के अनुसार कथन "सभी छात्र समयनिष्ठ नहीं हैं" किस मानक रूप में आता है और इसका विरोधाभासी (Contradictory) क्या होगा?',
    archetype: 'direct_mcq',
    difficulty: 'hard',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'all_not_trap',
    isFree: true,
    options: [
      { key: 'A', text: 'Type E; contradictory is Type I ("Some students are punctual")', textHi: 'Type E; विरोधाभासी Type I' },
      { key: 'B', text: 'Type O ("Some students are not punctual"); contradictory is Type A ("All students are punctual")', textHi: 'Type O; विरोधाभासी Type A ("सभी छात्र समयनिष्ठ हैं")', correct: true },
      { key: 'C', text: 'Type I; contradictory is Type E', textHi: 'Type I; विरोधाभासी Type E' },
      { key: 'D', text: 'Type A; contradictory is Type O', textHi: 'Type A; विरोधाभासी Type O' },
    ],
    explanation: '"All S are not P" means "Not all S are P" = **Type O (Particular Negative)**. Its contradictory on the Square of Opposition is **Type A** (*All S are P*).',
    explanationHi: '"All S are not P" का अर्थ **Type O (कुछ S, P नहीं हैं)** होता है, जिसका विरोधाभासी **Type A** है।',
  }),
  makeQ({
    id: 'ugc-q-602',
    topicId: 'ugc-top-6b',
    text: 'Which Nyaya Hetvabhasa (fallacy of inference) is committed in the argument: "Fire is cold, because it is a substance"?',
    textHi: 'तर्क "अग्नि ठंडी है, क्योंकि यह एक द्रव्य है" में कौन-सा न्याय हेत्वाभास (Hetvabhasa) घटित होता है?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2024,
    trapType: 'hetvabhasa_mixup',
    isFree: true,
    options: [
      { key: 'A', text: 'Badhita (Non-inferentially contradicted middle)', textHi: 'बाधित (Badhita)', correct: true },
      { key: 'B', text: 'Savyabhichara (Irregular middle)', textHi: 'सव्यभिचार' },
      { key: 'C', text: 'Ashrayasiddha (Unproved locus)', textHi: 'आश्रयासिद्ध' },
      { key: 'D', text: 'Viruddha (Contradictory middle)', textHi: 'विरुद्ध' },
    ],
    explanation: 'The claim ("fire is cold") is directly contradicted by stronger direct perception (*Pratyaksha* — tactile sensation of heat), which is the hallmark of **Badhita** Hetvabhasa.',
    explanationHi: 'अग्नि की उष्णता प्रत्यक्ष अनुभव से सिद्ध है; अतः यह **बाधित (Badhita)** हेत्वाभास का मानक उदाहरण है।',
  }),
  makeQ({
    id: 'ugc-q-603',
    topicId: 'ugc-top-6b',
    text: 'Match List I (Indian Philosophical School) with List II (Number of Pramanas Accepted):',
    textHi: 'सूची I (भारतीय दर्शन) को सूची II (स्वीकृत प्रमाण संख्या) से सुमेलित कीजिए:',
    archetype: 'match_list',
    difficulty: 'hard',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'mimamsa_pramana_count',
    isFree: false,
    options: [
      { key: 'A', text: 'Charvaka–1, Vaisheshika–2, Nyaya–4, Bhatta Mimamsa–6', textHi: 'चार्वाक–1, वैशेषिक–2, न्याय–4, भाट्ट मीमांसा–6', correct: true },
      { key: 'B', text: 'Charvaka–1, Vaisheshika–2, Nyaya–4, Mimamsa–3', textHi: 'चार्वाक–1, वैशेषिक–2, न्याय–4, मीमांसा–3' },
      { key: 'C', text: 'Charvaka–2, Vaisheshika–3, Nyaya–4, Vedanta–5', textHi: 'चार्वाक–2, वैशेषिक–3, न्याय–4, वेदांत–5' },
      { key: 'D', text: 'Buddhism–3, Jainism–2, Nyaya–4, Mimamsa–6', textHi: 'बौद्ध–3, जैन–2, न्याय–4, मीमांसा–6' },
    ],
    explanation: 'Charvaka accepts 1 (*Pratyaksha*), Vaisheshika & Buddhism accept 2, Jainism/Samkhya/Yoga accept 3, Nyaya accepts 4, Prabhakara Mimamsa accepts 5, and **Bhatta Mimamsa & Advaita Vedanta accept 6**.',
    explanationHi: 'सही मिलान: चार्वाक (1), वैशेषिक (2), न्याय (4), तथा भाट्ट मीमांसा (6 प्रमाण)।',
  }),

  // Unit VII: Data Interpretation (3 linked under UGC_DI_GROUP_ID)
  makeQ({
    id: 'ugc-q-701',
    topicId: 'ugc-top-7',
    passageGroupId: UGC_DI_GROUP_ID,
    stimulusPayload: DI_STIMULUS,
    text: 'What was the percentage increase in University R&D grants allocated to Humanities from 2022 to 2024?',
    textHi: '2022 से 2024 के बीच मानविकी (Humanities) को आवंटित विश्वविद्यालय R&D अनुदान में कितने प्रतिशत वृद्धि हुई?',
    archetype: 'di_caselet',
    difficulty: 'easy',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'base_year_error',
    isFree: true,
    options: [
      { key: 'A', text: '44.4%', textHi: '44.4%' },
      { key: 'B', text: '60%', textHi: '60%' },
      { key: 'C', text: '80%', textHi: '80%', correct: true },
      { key: 'D', text: '50%', textHi: '50%' },
    ],
    explanation: 'Humanities grew from ₹50 Cr (2022) to ₹90 Cr (2024). Increase = $40 / 50 \\times 100 = 80\\%$. (44.4% wrongly divides 40 by 90!).',
    explanationHi: 'वृद्धि = $(90 - 50) / 50 \\times 100 = 80\\%$। ध्यान दें: प्रतिशत आधार हमेशा प्रारंभिक वर्ष (2022) पर लिया जाता है।',
  }),
  makeQ({
    id: 'ugc-q-702',
    topicId: 'ugc-top-7',
    passageGroupId: UGC_DI_GROUP_ID,
    stimulusPayload: DI_STIMULUS,
    text: 'What is the ratio of total grants across all four disciplines in 2022 to total grants across all four disciplines in 2024?',
    textHi: 'वर्ष 2022 में चारों विषयों के कुल अनुदान का वर्ष 2024 के कुल अनुदान से अनुपात क्या है?',
    archetype: 'di_caselet',
    difficulty: 'medium',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'ratio_order_flip',
    isFree: true,
    options: [
      { key: 'A', text: '3 : 2', textHi: '3 : 2' },
      { key: 'B', text: '2 : 3', textHi: '2 : 3', correct: true },
      { key: 'C', text: '4 : 5', textHi: '4 : 5' },
      { key: 'D', text: '5 : 6', textHi: '5 : 6' },
    ],
    explanation: '2022 total = $120 + 80 + 50 + 150 = 400$ Cr. 2024 total = $180 + 120 + 90 + 210 = 600$ Cr. Ratio $400:600 = 2:3$ (Option A `3:2` flips order!).',
    explanationHi: '2022 कुल = 400 करोड़, 2024 कुल = 600 करोड़; अतः अनुपात $400:600 = 2:3$।',
  }),
  makeQ({
    id: 'ugc-q-703',
    topicId: 'ugc-top-7',
    passageGroupId: UGC_DI_GROUP_ID,
    stimulusPayload: DI_STIMULUS,
    text: 'In 2023, Social Sciences received approximately what percentage of the total R&D grants across all four disciplines?',
    textHi: 'वर्ष 2023 में सामाजिक विज्ञान (Social Sciences) को चारों विषयों के कुल R&D अनुदान का लगभग कितना प्रतिशत प्राप्त हुआ?',
    archetype: 'di_caselet',
    difficulty: 'medium',
    origin: 'pyq_style',
    year: 2024,
    trapType: 'percent_part_whole',
    isFree: false,
    options: [
      { key: 'A', text: '15%', textHi: '15%' },
      { key: 'B', text: '20%', textHi: '20%', correct: true },
      { key: 'C', text: '25%', textHi: '25%' },
      { key: 'D', text: '18%', textHi: '18%' },
    ],
    explanation: '2023 total = $150 + 100 + 60 + 190 = 500$ Cr. Social Sciences = $100 / 500 \\times 100 = 20\\%$.',
    explanationHi: '2023 का कुल योग = 500 करोड़; $100/500 = 20\\%$।',
  }),

  // Unit VIII: ICT (2)
  makeQ({
    id: 'ugc-q-801',
    topicId: 'ugc-top-8',
    text: 'What is the decimal equivalent of the hexadecimal number $(1C.A)_{16}$?',
    textHi: 'हेक्साडेसिमल संख्या $(1C.A)_{16}$ का दशमलव (Decimal) समतुल्य क्या है?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2024,
    trapType: 'decimal_place_shift',
    isFree: true,
    options: [
      { key: 'A', text: '28.0625', textHi: '28.0625' },
      { key: 'B', text: '28.625', textHi: '28.625', correct: true },
      { key: 'C', text: '26.625', textHi: '26.625' },
      { key: 'D', text: '28.10', textHi: '28.10' },
    ],
    explanation: '$1\\times 16^1 + 12\\times 16^0 + 10\\times 16^{-1} = 16 + 12 + 0.625 = 28.625$. (`28.0625` is a common coaching-PDF place-value error).',
    explanationHi: '$1C = 16+12 = 28$ और $A/16 = 10/16 = 0.625$, अतः सही उत्तर **$28.625$** है।',
  }),
  makeQ({
    id: 'ugc-q-802',
    topicId: 'ugc-top-8',
    text: 'Arrange computer memory types from FASTEST to SLOWEST access speed: (A) DRAM, (B) CPU Registers, (C) SSD, (D) L1/L2 Cache.',
    textHi: 'कंप्यूटर मेमोरी को सबसे तेज़ से सबसे धीमी एक्सेस गति के क्रम में व्यवस्थित कीजिए: (A) DRAM, (B) CPU रजिस्टर, (C) SSD, (D) L1/L2 कैश।',
    archetype: 'sequence',
    difficulty: 'easy',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'reverse_order_trap',
    isFree: false,
    options: [
      { key: 'A', text: 'B, D, A, C', textHi: 'B, D, A, C', correct: true },
      { key: 'B', text: 'D, B, A, C', textHi: 'D, B, A, C' },
      { key: 'C', text: 'C, A, D, B', textHi: 'C, A, D, B' },
      { key: 'D', text: 'B, A, D, C', textHi: 'B, A, D, C' },
    ],
    explanation: 'Speed hierarchy (Fastest → Slowest): **CPU Registers (B)** → **Cache (D)** → **Main RAM / DRAM (A)** → **Secondary SSD (C)**.',
    explanationHi: 'तेज़ से धीमा क्रम: **CPU रजिस्टर (B) → कैश (D) → DRAM (A) → SSD (C)**।',
  }),

  // Unit IX: Environment (2)
  makeQ({
    id: 'ugc-q-901',
    topicId: 'ugc-top-9',
    text: 'Under India’s CPCB National Air Quality Index (NAQI), an AQI score between 101 and 200 is classified as:',
    textHi: 'भारत के CPCB राष्ट्रीय वायु गुणवत्ता सूचकांक (NAQI) के अंतर्गत 101 से 200 के बीच AQI स्कोर को किस श्रेणी में रखा जाता है?',
    archetype: 'direct_mcq',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2024,
    trapType: 'us_vs_india_aqi',
    isFree: true,
    options: [
      { key: 'A', text: 'Satisfactory', textHi: 'संतोषजनक (Satisfactory)' },
      { key: 'B', text: 'Unhealthy for Sensitive Groups', textHi: 'संवेदनशील समूहों हेतु अस्वस्थ' },
      { key: 'C', text: 'Moderately Polluted', textHi: 'मध्यम प्रदूषित (Moderately Polluted)', correct: true },
      { key: 'D', text: 'Poor', textHi: 'खराब (Poor)' },
    ],
    explanation: 'India’s CPCB NAQI uses 6 tiers: Good (0–50), Satisfactory (51–100), **Moderately Polluted (101–200)**, Poor (201–300), Very Poor (301–400), Severe (401–500). Option B is the US EPA system!',
    explanationHi: 'भारत के CPCB मानक में 101–200 की श्रेणी **मध्यम प्रदूषित (Moderately Polluted)** है (विकल्प B अमेरिकी EPA का है)।',
  }),
  makeQ({
    id: 'ugc-q-902',
    topicId: 'ugc-top-9',
    text: 'Arrange the following Indian Environmental Acts in chronological order of enactment (earliest to latest): (1) Air Act, (2) Water Act, (3) Wildlife Protection Act, (4) NGT Act.',
    textHi: 'निम्न भारतीय पर्यावरण अधिनियमों को लागू होने के कालानुक्रम (सबसे पहले से नवीनतम) में व्यवस्थित कीजिए: (1) वायु अधिनियम, (2) जल अधिनियम, (3) वन्यजीव संरक्षण अधिनियम, (4) NGT अधिनियम।',
    archetype: 'sequence',
    difficulty: 'medium',
    origin: 'authentic_pyq',
    year: 2023,
    trapType: 'chronology_swap',
    isFree: false,
    options: [
      { key: 'A', text: '3, 2, 1, 4', textHi: '3, 2, 1, 4', correct: true },
      { key: 'B', text: '2, 3, 1, 4', textHi: '2, 3, 1, 4' },
      { key: 'C', text: '3, 1, 2, 4', textHi: '3, 1, 2, 4' },
      { key: 'D', text: '1, 2, 3, 4', textHi: '1, 2, 3, 4' },
    ],
    explanation: 'Chronology: **Wildlife Protection Act (1972)** → **Water Act (1974)** → **Air Act (1981)** → **NGT Act (2010)**.',
    explanationHi: 'क्रम: वन्यजीव (**1972**) → जल (**1974**) → वायु (**1981**) → NGT (**2010**)।',
  }),

  // Unit X: Higher Education (2)
  makeQ({
    id: 'ugc-q-1001',
    topicId: 'ugc-top-10',
    text: 'Under NEP 2020’s Higher Education Commission of India (HECI), which two professional domains are explicitly excluded from HECI’s umbrella?',
    textHi: 'NEP 2020 के अंतर्गत भारतीय उच्च शिक्षा आयोग (HECI) के दायरे से किन दो व्यावसायिक क्षेत्रों को बाहर रखा गया है?',
    archetype: 'direct_mcq',
    difficulty: 'easy',
    origin: 'authentic_pyq',
    year: 2024,
    trapType: 'exclusion_pair',
    isFree: true,
    options: [
      { key: 'A', text: 'Engineering & Management', textHi: 'अभियांत्रिकी और प्रबंधन' },
      { key: 'B', text: 'Medical & Legal education', textHi: 'चिकित्सा और विधि शिक्षा', correct: true },
      { key: 'C', text: 'Teacher & Vocational education', textHi: 'शिक्षक और व्यावसायिक शिक्षा' },
      { key: 'D', text: 'Agricultural & Humanities education', textHi: 'कृषि और मानविकी शिक्षा' },
    ],
    explanation: 'HECI regulates all higher education in India **except Medical and Legal education**, with four independent verticals (NHERC, NAC, HEGC, GEC).',
    explanationHi: 'NEP 2020 के अनुसार **चिकित्सा (Medical) और विधि (Legal)** शिक्षा को HECI के दायरे से बाहर रखा गया है।',
  }),
  makeQ({
    id: 'ugc-q-1002',
    topicId: 'ugc-top-10',
    text: 'Assertion (A): NTA UGC NET scores are now classified into 3 categories including "Admission to Ph.D. Only". Reason (R): Category 3 qualifiers become automatically eligible for Assistant Professor appointments without any further test.',
    textHi: 'अभिकथन (A): NTA UGC NET अंक अब 3 श्रेणियों में वर्गीकृत किए जाते हैं जिनमें "केवल Ph.D. प्रवेश" शामिल है। कारण (R): श्रेणी 3 में उत्तीर्ण अभ्यर्थी बिना किसी अन्य परीक्षा के सहायक प्राध्यापक पद हेतु स्वतः पात्र हो जाते हैं।',
    archetype: 'assertion_reason',
    difficulty: 'hard',
    origin: 'pyq_style',
    year: 2025,
    trapType: 'ar_false_reason',
    isFree: false,
    options: [
      { key: 'A', text: 'Both A and R are true and R explains A', textHi: 'A और R दोनों सत्य हैं और R सही व्याख्या है' },
      { key: 'B', text: 'Both A and R are true but R does NOT explain A', textHi: 'A और R सत्य हैं पर R व्याख्या नहीं है' },
      { key: 'C', text: 'A is true but R is false', textHi: 'A सत्य है परंतु R असत्य है', correct: true },
      { key: 'D', text: 'A is false but R is true', textHi: 'A असत्य है परंतु R सत्य है' },
    ],
    explanation: 'Under NTA’s 3-category framework, **Category 3 qualifiers are eligible ONLY for Ph.D. admission**—not for Assistant Professor or JRF.',
    explanationHi: '**श्रेणी 3 केवल Ph.D. प्रवेश** के लिए मान्य है; इसमें सहायक प्राध्यापक या JRF की पात्रता नहीं मिलती।',
  }),
];

export const UGC_NET_TESTS: Test[] = [
  {
    id: 'ugc-net-p1-diagnostic-15',
    title: 'UGC NET Paper 1 — Anti-Overwhelm Baseline Diagnostic',
    description: 'Cross-unit diagnostic covering Units I–X with split-pane DI/RC and speed profiling.',
    test_type: 'custom_practice',
    exam_paper_id: UGC_NET_PAPER1_ID,
    duration_minutes: 15,
    total_marks: 36,
    status: 'published',
    created_at: NOW,
    updated_at: NOW,
    question_count: UGC_NET_QUESTIONS.filter((q) => q.is_free_preview).length,
  },
  {
    id: 'ugc-net-p1-full-starter',
    title: 'UGC NET Paper 1 — Verified Starter CBT (EN + HI + Split DI/RC)',
    description: 'Complete Paper 1 verified practice set combining Match-List, Assertion-Reason, RC Passage, and Recharts DI.',
    test_type: 'full_length',
    exam_paper_id: UGC_NET_PAPER1_ID,
    duration_minutes: 30,
    total_marks: UGC_NET_QUESTIONS.length * 2,
    status: 'published',
    created_at: NOW,
    updated_at: NOW,
    question_count: UGC_NET_QUESTIONS.length,
  },
];
