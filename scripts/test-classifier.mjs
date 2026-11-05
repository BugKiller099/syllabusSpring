import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const dir = 'pyq_folder/manually_downlaoded';

function classifyQuestion(qNum, text) {
  const lower = text.toLowerCase();

  // Questions 101 - 130: Art of Teaching
  if (qNum >= 101 && qNum <= 130) {
    if (lower.includes('bloom') || lower.includes('cognitive') || lower.includes('affective') || lower.includes('psychomotor') || lower.includes('objective')) {
      return { chapter: 'blooms-taxonomy', topic: 'instructional-objectives-domains' };
    }
    if (lower.includes('microteaching') || lower.includes('micro-teaching') || lower.includes('stimulus variation') || lower.includes('method') || lower.includes('heuristic') || lower.includes('project') || lower.includes('lecture')) {
      return { chapter: 'teaching-methods', topic: 'microteaching-skills-cycle' };
    }
    if (lower.includes('evaluat') || lower.includes('cce') || lower.includes('assess') || lower.includes('test') || lower.includes('diagnostic') || lower.includes('formative') || lower.includes('summative') || lower.includes('rubric')) {
      return { chapter: 'evaluation-assessment', topic: 'cce-diagnostic-evaluation' };
    }
    return { chapter: 'teaching-learning-process', topic: 'lesson-planning-levels' };
  }

  // Questions 131 - 135: GK
  if (qNum >= 131 && qNum <= 135) {
    return { chapter: 'gk-bihar', topic: 'bihar-geography-nature' };
  }

  // Questions 136 - 140: EVS
  if (qNum >= 136 && qNum <= 140) {
    return { chapter: 'evs', topic: 'greenhouse-gases-climate' };
  }

  // Questions 141 - 145: Math Aptitude
  if (qNum >= 141 && qNum <= 145) {
    return { chapter: 'math-aptitude', topic: 'profit-loss-percentages' };
  }

  // Questions 146 - 150: Logical Reasoning
  if (qNum >= 146 && qNum <= 150) {
    return { chapter: 'logical-reasoning', topic: 'coding-decoding-patterns' };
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
      return { chapter: 'dbms', topic: 'database-normalization' };
    }
    if (lower.includes('acid') || lower.includes('transaction') || lower.includes('durab') || lower.includes('commit') || lower.includes('lock')) {
      return { chapter: 'dbms', topic: 'acid-transactions-durability' };
    }
    return { chapter: 'dbms', topic: 'relational-keys-primary' };
  }

  // Check Networks
  if (
    lower.includes('osi') || lower.includes('tcp') || lower.includes('udp') || lower.includes('ip address') || lower.includes('subnet') ||
    lower.includes('network') || lower.includes('topology') || lower.includes('router') || lower.includes('switch') || lower.includes('ethernet') ||
    lower.includes('cable') || lower.includes('fiber') || lower.includes('layer') || lower.includes('protocol') || lower.includes('lan') ||
    lower.includes('arpanet') || lower.includes('packet')
  ) {
    if (lower.includes('subnet') || lower.includes('class c') || lower.includes('ipv4') || lower.includes('ipv6') || lower.includes('mask')) {
      return { chapter: 'networks', topic: 'ip-addressing-subnets' };
    }
    if (lower.includes('cable') || lower.includes('fiber') || lower.includes('coaxial') || lower.includes('twisted') || lower.includes('medium')) {
      return { chapter: 'networks', topic: 'transmission-media-cables' };
    }
    if (lower.includes('presentation') || lower.includes('session') || lower.includes('encrypt') || lower.includes('compress')) {
      return { chapter: 'networks', topic: 'osi-presentation-session' };
    }
    if (lower.includes('star') || lower.includes('ring') || lower.includes('mesh') || lower.includes('bus') || lower.includes('arpanet')) {
      return { chapter: 'networks', topic: 'network-topologies-devices' };
    }
    return { chapter: 'networks', topic: 'osi-tcp-ip-models' };
  }

  // Check OS
  if (
    lower.includes('operating system') || lower.includes('process') || lower.includes('cpu scheduling') || lower.includes('round robin') ||
    lower.includes('deadlock') || lower.includes('semaphore') || lower.includes('paging') || lower.includes('page fault') ||
    lower.includes('virtual memory') || lower.includes('thrashing') || lower.includes('swap') || lower.includes('fcfs') || lower.includes('sjf')
  ) {
    if (lower.includes('deadlock') || lower.includes('coffman') || lower.includes('banker') || lower.includes('preemption')) {
      return { chapter: 'os', topic: 'deadlocks-concurrency' };
    }
    if (lower.includes('page') || lower.includes('paging') || lower.includes('virtual memory') || lower.includes('fault')) {
      return { chapter: 'os', topic: 'virtual-memory-paging' };
    }
    if (lower.includes('swap') || lower.includes('allocation')) {
      return { chapter: 'os', topic: 'process-swapping-memory' };
    }
    return { chapter: 'os', topic: 'cpu-scheduling-algorithms' };
  }

  // Check COA
  if (
    lower.includes('accumulator') || lower.includes('register') || lower.includes('microprocessor') || lower.includes('cache') ||
    lower.includes('logic gate') || lower.includes('k-map') || lower.includes('boolean') || lower.includes('pla') || lower.includes('pal') ||
    lower.includes('cmos') || lower.includes('alu') || lower.includes('cpu') || lower.includes('bus') || lower.includes('flip-flop') ||
    lower.includes('multiplexer') || lower.includes('decoder') || lower.includes('microcontroller')
  ) {
    if (lower.includes('accumulator') || lower.includes('register') || lower.includes('microprocessor') || lower.includes('microcontroller')) {
      return { chapter: 'coa', topic: 'microprocessor-registers-arch' };
    }
    if (lower.includes('pla') || lower.includes('boolean') || lower.includes('k-map') || lower.includes('cmos') || lower.includes('gate')) {
      return { chapter: 'coa', topic: 'boolean-logic-pla' };
    }
    return { chapter: 'coa', topic: 'memory-hierarchy-cache' };
  }

  // Check Software Engineering
  if (
    lower.includes('software') || lower.includes('sdlc') || lower.includes('testing') || lower.includes('black box') ||
    lower.includes('white box') || lower.includes('sqa') || lower.includes('agile') || lower.includes('waterfall') ||
    lower.includes('html') || lower.includes('css') || lower.includes('web') || lower.includes('javascript') || lower.includes('http')
  ) {
    if (lower.includes('sqa') || lower.includes('quality') || lower.includes('metric')) {
      return { chapter: 'se-web', topic: 'sqa-process-metrics' };
    }
    return { chapter: 'se-web', topic: 'software-testing-qa' };
  }

  // Default DSA / Programming
  if (lower.includes('class') || lower.includes('inherit') || lower.includes('oop') || lower.includes('polymorph') || lower.includes('object') || lower.includes('c++')) {
    return { chapter: 'dsa', topic: 'oops-cpp-inheritance' };
  }
  if (lower.includes('stack') || lower.includes('queue') || lower.includes('postfix') || lower.includes('infix')) {
    return { chapter: 'dsa', topic: 'stacks-queues-apps' };
  }
  return { chapter: 'dsa', topic: 'binary-trees-bst' };
}

async function main() {
  console.log('Testing classifier on 12.09.2023 paper...');
  const buf = fs.readFileSync(path.join(dir, 'Bihar-STET-Previous-Year-Question-Paper-2-Computer-Science-12.09.2023.pdf'));
  const parser = new PDFParse(new Uint8Array(buf));
  const res = await parser.getText();
  const rawText = typeof res === 'string' ? res : res.text;

  const blocks = rawText.split(/(?=Question\s+\d+\s+Question\s+Id\s*:)/i).filter(b => b.trim().startsWith('Question'));
  const counts = {};

  for (const block of blocks) {
    const qMatch = block.match(/Question\s+(\d+)\s+Question\s+Id\s*:\s*(\d+)/i);
    if (!qMatch) continue;
    const qNum = parseInt(qMatch[1], 10);
    const ansIdx = block.indexOf('Answer :');
    const questionText = ansIdx !== -1 ? block.slice(qMatch[0].length, ansIdx).trim() : block.slice(qMatch[0].length, 200).trim();

    const { chapter, topic } = classifyQuestion(qNum, questionText);
    counts[chapter] = (counts[chapter] || 0) + 1;
  }

  console.log('Classified breakdown for 12.09.2023 paper:');
  console.log(counts);
}

main().catch(console.error);

