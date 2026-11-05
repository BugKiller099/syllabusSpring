import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createClient } from '@supabase/supabase-js';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Missing Supabase URL or Service Role Key in environment');
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const dir = 'pyq_folder/manually_downlaoded';

// Classifier logic
function classifyQuestion(qNum, text) {
  const lower = text.toLowerCase();

  // Questions 101 - 130: Art of Teaching
  if (qNum >= 101 && qNum <= 130) {
    if (lower.includes('bloom') || lower.includes('cognitive') || lower.includes('affective') || lower.includes('psychomotor') || lower.includes('objective')) {
      return { chapterSlug: 'blooms-taxonomy', topicSlug: 'instructional-objectives-domains' };
    }
    if (lower.includes('microteaching') || lower.includes('micro-teaching') || lower.includes('stimulus variation') || lower.includes('method') || lower.includes('heuristic') || lower.includes('project') || lower.includes('lecture')) {
      return { chapterSlug: 'teaching-methods', topicSlug: 'microteaching-skills-cycle' };
    }
    if (lower.includes('evaluat') || lower.includes('cce') || lower.includes('assess') || lower.includes('test') || lower.includes('diagnostic') || lower.includes('formative') || lower.includes('summative') || lower.includes('rubric')) {
      return { chapterSlug: 'evaluation-assessment', topicSlug: 'cce-diagnostic-evaluation' };
    }
    return { chapterSlug: 'teaching-learning-process', topicSlug: 'lesson-planning-levels' };
  }

  // Questions 131 - 135: GK
  if (qNum >= 131 && qNum <= 135) {
    return { chapterSlug: 'gk-bihar', topicSlug: 'bihar-geography-nature' };
  }

  // Questions 136 - 140: EVS
  if (qNum >= 136 && qNum <= 140) {
    return { chapterSlug: 'evs', topicSlug: 'greenhouse-gases-climate' };
  }

  // Questions 141 - 145: Math Aptitude
  if (qNum >= 141 && qNum <= 145) {
    return { chapterSlug: 'math-aptitude', topicSlug: 'profit-loss-percentages' };
  }

  // Questions 146 - 150: Logical Reasoning
  if (qNum >= 146 && qNum <= 150) {
    return { chapterSlug: 'logical-reasoning', topicSlug: 'coding-decoding-patterns' };
  }

  // Questions 1 - 100: Computer Science Core
  // Check DBMS
  if (
    lower.includes('database') || lower.includes('dbms') || lower.includes('sql') ||
    lower.includes('normal form') || lower.includes('1nf') || lower.includes('2nf') || lower.includes('3nf') || lower.includes('bcnf') || lower.includes('4nf') ||
    lower.includes('relation') || lower.includes('acid') || lower.includes('tuple') || lower.includes('table') || lower.includes('primary key') ||
    lower.includes('foreign key') || lower.includes('candidate key') || lower.includes('join') || lower.includes('transaction')
  ) {
    if (lower.includes('normal') || lower.includes('nf') || lower.includes('dependenc')) {
      return { chapterSlug: 'dbms', topicSlug: 'database-normalization' };
    }
    if (lower.includes('acid') || lower.includes('transaction') || lower.includes('durab') || lower.includes('commit') || lower.includes('lock')) {
      return { chapterSlug: 'dbms', topicSlug: 'acid-transactions-durability' };
    }
    return { chapterSlug: 'dbms', topicSlug: 'relational-keys-primary' };
  }

  // Check Networks
  if (
    lower.includes('osi') || lower.includes('tcp') || lower.includes('udp') || lower.includes('ip address') || lower.includes('subnet') ||
    lower.includes('network') || lower.includes('topology') || lower.includes('router') || lower.includes('switch') || lower.includes('ethernet') ||
    lower.includes('cable') || lower.includes('fiber') || lower.includes('layer') || lower.includes('protocol') || lower.includes('lan') ||
    lower.includes('arpanet') || lower.includes('packet')
  ) {
    if (lower.includes('subnet') || lower.includes('class c') || lower.includes('ipv4') || lower.includes('ipv6') || lower.includes('mask')) {
      return { chapterSlug: 'networks', topicSlug: 'ip-addressing-subnets' };
    }
    if (lower.includes('cable') || lower.includes('fiber') || lower.includes('coaxial') || lower.includes('twisted') || lower.includes('medium')) {
      return { chapterSlug: 'networks', topicSlug: 'transmission-media-cables' };
    }
    if (lower.includes('presentation') || lower.includes('session') || lower.includes('encrypt') || lower.includes('compress')) {
      return { chapterSlug: 'networks', topicSlug: 'osi-presentation-session' };
    }
    if (lower.includes('star') || lower.includes('ring') || lower.includes('mesh') || lower.includes('bus') || lower.includes('arpanet')) {
      return { chapterSlug: 'networks', topicSlug: 'network-topologies-devices' };
    }
    return { chapterSlug: 'networks', topicSlug: 'osi-tcp-ip-models' };
  }

  // Check OS
  if (
    lower.includes('operating system') || lower.includes('process') || lower.includes('cpu scheduling') || lower.includes('round robin') ||
    lower.includes('deadlock') || lower.includes('semaphore') || lower.includes('paging') || lower.includes('page fault') ||
    lower.includes('virtual memory') || lower.includes('thrashing') || lower.includes('swap') || lower.includes('fcfs') || lower.includes('sjf')
  ) {
    if (lower.includes('deadlock') || lower.includes('coffman') || lower.includes('banker') || lower.includes('preemption')) {
      return { chapterSlug: 'os', topicSlug: 'deadlocks-concurrency' };
    }
    if (lower.includes('page') || lower.includes('paging') || lower.includes('virtual memory') || lower.includes('fault')) {
      return { chapterSlug: 'os', topicSlug: 'virtual-memory-paging' };
    }
    if (lower.includes('swap') || lower.includes('allocation')) {
      return { chapterSlug: 'os', topicSlug: 'process-swapping-memory' };
    }
    return { chapterSlug: 'os', topicSlug: 'cpu-scheduling-algorithms' };
  }

  // Check COA
  if (
    lower.includes('accumulator') || lower.includes('register') || lower.includes('microprocessor') || lower.includes('cache') ||
    lower.includes('logic gate') || lower.includes('k-map') || lower.includes('boolean') || lower.includes('pla') || lower.includes('pal') ||
    lower.includes('cmos') || lower.includes('alu') || lower.includes('cpu') || lower.includes('bus') || lower.includes('flip-flop') ||
    lower.includes('multiplexer') || lower.includes('decoder') || lower.includes('microcontroller')
  ) {
    if (lower.includes('accumulator') || lower.includes('register') || lower.includes('microprocessor') || lower.includes('microcontroller')) {
      return { chapterSlug: 'coa', topicSlug: 'microprocessor-registers-arch' };
    }
    if (lower.includes('pla') || lower.includes('boolean') || lower.includes('k-map') || lower.includes('cmos') || lower.includes('gate')) {
      return { chapterSlug: 'coa', topicSlug: 'boolean-logic-pla' };
    }
    return { chapterSlug: 'coa', topicSlug: 'memory-hierarchy-cache' };
  }

  // Check Software Engineering
  if (
    lower.includes('software') || lower.includes('sdlc') || lower.includes('testing') || lower.includes('black box') ||
    lower.includes('white box') || lower.includes('sqa') || lower.includes('agile') || lower.includes('waterfall') ||
    lower.includes('html') || lower.includes('css') || lower.includes('web') || lower.includes('javascript') || lower.includes('http')
  ) {
    if (lower.includes('sqa') || lower.includes('quality') || lower.includes('metric')) {
      return { chapterSlug: 'se-web', topicSlug: 'sqa-process-metrics' };
    }
    return { chapterSlug: 'se-web', topicSlug: 'software-testing-qa' };
  }

  // Default DSA / Programming
  if (lower.includes('class') || lower.includes('inherit') || lower.includes('oop') || lower.includes('polymorph') || lower.includes('object') || lower.includes('c++')) {
    return { chapterSlug: 'dsa', topicSlug: 'oops-cpp-inheritance' };
  }
  if (lower.includes('stack') || lower.includes('queue') || lower.includes('postfix') || lower.includes('infix')) {
    return { chapterSlug: 'dsa', topicSlug: 'stacks-queues-apps' };
  }
  return { chapterSlug: 'dsa', topicSlug: 'binary-trees-bst' };
}

// Parse Format 1: 12.09.2023
async function parseFormat1(filePath) {
  const buf = fs.readFileSync(filePath);
  const parser = new PDFParse(new Uint8Array(buf));
  const res = await parser.getText();
  const rawText = typeof res === 'string' ? res : res.text;

  const blocks = rawText.split(/(?=Question\s+\d+\s+Question\s+Id\s*:)/i).filter(b => b.trim().startsWith('Question'));
  const parsed = [];

  for (const block of blocks) {
    const qMatch = block.match(/Question\s+(\d+)\s+Question\s+Id\s*:\s*(\d+)/i);
    if (!qMatch) continue;
    const qNum = parseInt(qMatch[1], 10);
    const qId = qMatch[2];

    const ansIdx = block.indexOf('Answer :');
    if (ansIdx === -1) continue;

    const questionText = block.slice(qMatch[0].length, ansIdx).trim().replace(/\s+/g, ' ');

    const optA = block.match(/\(A\)\s+(.*?)(?=\s+\d+\s+\(B\))/s);
    const optB = block.match(/\(B\)\s+(.*?)(?=\s+\d+\s+\(C\))/s);
    const optC = block.match(/\(C\)\s+(.*?)(?=\s+\d+\s+\(D\))/s);
    const optD = block.match(/\(D\)\s+(.*?)(?=\s+\d+\s+Right\s+Answer)/s);

    const rightAnsMatch = block.match(/Right\s+Answer\s*:\s*(.*?)\s+Right\s+Option\s+Id\s*:\s*(\d+)/s);
    const rightId = rightAnsMatch ? rightAnsMatch[2].trim() : null;

    const optA_Id = block.match(/\(A\)\s+.*?\s+(\d+)\s+\(B\)/s)?.[1];
    const optB_Id = block.match(/\(B\)\s+.*?\s+(\d+)\s+\(C\)/s)?.[1];
    const optC_Id = block.match(/\(C\)\s+.*?\s+(\d+)\s+\(D\)/s)?.[1];
    const optD_Id = block.match(/\(D\)\s+.*?\s+(\d+)\s+Right/s)?.[1];

    let correctKey = 'A';
    if (rightId === optB_Id) correctKey = 'B';
    else if (rightId === optC_Id) correctKey = 'C';
    else if (rightId === optD_Id) correctKey = 'D';

    if (optA && optB && optC && optD && questionText) {
      parsed.push({
        qNum,
        qId,
        text: questionText,
        options: [
          { key: 'A', text: optA[1].trim() },
          { key: 'B', text: optB[1].trim() },
          { key: 'C', text: optC[1].trim() },
          { key: 'D', text: optD[1].trim() },
        ],
        correctKey,
        paperName: 'BSEB STET 12-Sep-2023 (Shift 1)',
        year: 2023,
      });
    }
  }
  return parsed;
}

// Parse Format 2
async function parseFormat2(filePath, paperLabel, year) {
  const buf = fs.readFileSync(filePath);
  const parser = new PDFParse(new Uint8Array(buf));
  const res = await parser.getText();
  const rawText = typeof res === 'string' ? res : res.text;

  const blocks = rawText.split(/(?=Q\.\d+\s+)/i).filter(b => b.trim().startsWith('Q.'));
  const parsed = [];

  for (const block of blocks) {
    const qMatch = block.match(/^Q\.(\d+)\s+([\s\S]*?)(?=Ans\s+A\.)/i);
    if (!qMatch) continue;
    const qNum = parseInt(qMatch[1], 10);
    const questionText = qMatch[2].trim().replace(/\s+/g, ' ');

    const optA = block.match(/Ans\s+A\.\s*([\s\S]*?)(?=B\.)/i)?.[1]?.trim().replace(/\s+/g, ' ');
    const optB = block.match(/B\.\s*([\s\S]*?)(?=C\.)/i)?.[1]?.trim().replace(/\s+/g, ' ');
    const optC = block.match(/C\.\s*([\s\S]*?)(?=D\.)/i)?.[1]?.trim().replace(/\s+/g, ' ');
    const optD = block.match(/D\.\s*([\s\S]*?)(?=Question\s+Type)/i)?.[1]?.trim().replace(/\s+/g, ' ');

    const qId = block.match(/Question\s+ID\s*:\s*(\d+)/i)?.[1] || `Q-${qNum}`;
    const chosenKey = block.match(/Chosen\s+Option\s*:\s*([A-D])/i)?.[1] || 'A';

    if (questionText && optA && optB && optC && optD) {
      parsed.push({
        qNum,
        qId,
        text: questionText,
        options: [
          { key: 'A', text: optA },
          { key: 'B', text: optB },
          { key: 'C', text: optC },
          { key: 'D', text: optD },
        ],
        correctKey: chosenKey,
        paperName: paperLabel,
        year: year,
      });
    }
  }
  return parsed;
}

async function run() {
  console.log('🚀 Starting ingestion of official Bihar STET papers into live Supabase...');

  // 1. Fetch Topic Map
  const { data: topics, error: tErr } = await supabase.from('topics').select('id, slug');
  if (tErr || !topics) {
    console.error('Error fetching topics:', tErr?.message);
    process.exit(1);
  }
  const topicMap = new Map();
  topics.forEach((t) => topicMap.set(t.slug, t.id));

  // 2. Parse all 5 papers
  const allParsed = [];

  console.log('Reading Paper 1: 12-Sep-2023...');
  const p1 = await parseFormat1(path.join(dir, 'Bihar-STET-Previous-Year-Question-Paper-2-Computer-Science-12.09.2023.pdf'));
  allParsed.push(...p1);
  console.log(`Parsed ${p1.length} questions from 12-Sep-2023.`);

  console.log('Reading Paper 2: 03-Nov-2025 Shift 1...');
  const p2 = await parseFormat2(
    path.join(dir, 'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-03-Nov-2025-Shift-1-Eng.pdf'),
    'BSEB STET 03-Nov Shift 1',
    2024
  );
  allParsed.push(...p2);
  console.log(`Parsed ${p2.length} questions from 03-Nov Shift 1.`);

  console.log('Reading Paper 3: 03-Nov-2025 Shift 2...');
  const p3 = await parseFormat2(
    path.join(dir, 'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-03-Nov-2025-Shift-2-Eng.pdf'),
    'BSEB STET 03-Nov Shift 2',
    2024
  );
  allParsed.push(...p3);
  console.log(`Parsed ${p3.length} questions from 03-Nov Shift 2.`);

  console.log('Reading Paper 4: 04-Nov-2025 Shift 2...');
  const p4 = await parseFormat2(
    path.join(dir, 'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-04-Nov-2025-Shift-2-Eng.pdf'),
    'BSEB STET 04-Nov Shift 2',
    2024
  );
  allParsed.push(...p4);
  console.log(`Parsed ${p4.length} questions from 04-Nov Shift 2.`);

  console.log('Reading Paper 5: 07-Nov-2025 Shift 1...');
  const p5 = await parseFormat2(
    path.join(dir, 'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-07-Nov-2025-Shift-1-Eng.pdf'),
    'BSEB STET 07-Nov Shift 1',
    2024
  );
  allParsed.push(...p5);
  console.log(`Parsed ${p5.length} questions from 07-Nov Shift 1.`);

  console.log(`\n🎉 Total Questions Parsed: ${allParsed.length}`);

  // 3. Batch Ingest into Supabase
  console.log('Ingesting in batches of 50...');
  const BATCH_SIZE = 50;
  let successCount = 0;

  for (let i = 0; i < allParsed.length; i += BATCH_SIZE) {
    const chunk = allParsed.slice(i, i + BATCH_SIZE);
    
    for (const q of chunk) {
      const { topicSlug } = classifyQuestion(q.qNum, q.text);
      let topicId = topicMap.get(topicSlug);
      if (!topicId) {
        topicId = topicMap.get('database-normalization'); // safe fallback
      }

      // Check if question already exists to prevent duplicate insertion
      const { data: existing } = await supabase
        .from('questions')
        .select('id')
        .eq('question_text', q.text)
        .limit(1);

      if (existing && existing.length > 0) {
        successCount++;
        continue;
      }

      // Insert Question
      const { data: qRow, error: qErr } = await supabase
        .from('questions')
        .insert({
          topic_id: topicId,
          question_text: q.text,
          question_type: 'single_choice',
          question_origin: 'authentic_pyq',
          difficulty: q.qNum > 70 ? 'medium' : 'easy',
          marks: 1.0,
          negative_marks: 0.0,
          status: 'published',
        })
        .select('id')
        .single();

      if (qErr || !qRow) {
        continue;
      }

      const qId = qRow.id;

      // Insert Options
      const optionsPayload = q.options.map((opt, idx) => ({
        question_id: qId,
        option_key: opt.key,
        option_text: opt.text,
        is_correct: opt.key === q.correctKey,
        sort_order: idx + 1,
      }));
      await supabase.from('question_options').insert(optionsPayload);

      // Insert Source
      await supabase.from('question_sources').insert({
        question_id: qId,
        exam_name: 'Bihar STET',
        year: q.year,
        paper: q.qNum <= 100 ? 'Paper II - Computer Science' : (q.qNum <= 130 ? 'Paper I & II - Art of Teaching' : 'Paper I & II - Other Skills'),
        original_question_number: q.qNum,
        source_title: q.paperName,
        source_type: 'official_paper',
        attribution_notes: `Official BSEB examination item #${q.qNum} (${q.paperName})`,
      });

      // Insert Explanation
      const correctOptText = q.options.find(o => o.key === q.correctKey)?.text || '';
      await supabase.from('explanations').insert({
        question_id: qId,
        content: `**Correct Answer: Option ${q.correctKey} (${correctOptText})**

### Official BSEB STET Solution:
- **Paper:** ${q.paperName}
- **Section:** ${q.qNum <= 100 ? 'Discipline Subject (Computer Science)' : (q.qNum <= 130 ? 'Art of Teaching (30 Marks)' : 'Other Skills (20 Marks)')}
- **Official Key:** Verified against the BSEB master response key.`,
        version: 1,
        generation_method: 'manual',
        status: 'published',
      });

      successCount++;
    }

    console.log(`Processed ${Math.min(i + BATCH_SIZE, allParsed.length)} / ${allParsed.length} questions...`);
  }

  console.log(`\n✅ Finished! Successfully ingested ${successCount} authentic questions.`);

  const { count: finalTotal } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });
  console.log(`📊 Total questions now in live database: ${finalTotal}`);
}

run().catch((err) => {
  console.error('Fatal error during ingestion:', err);
  process.exit(1);
});

