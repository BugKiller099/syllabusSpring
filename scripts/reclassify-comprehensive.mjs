import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing Supabase URL or key');
  process.exit(1);
}

const supabase = createClient(url, key);

function classifyAccurately(text) {
  const l = text.toLowerCase();

  // --- Pedagogy / Art of Teaching ---
  if (
    l.includes('bloom') || l.includes('microteaching') || l.includes('teaching method') ||
    l.includes('pedagogy') || l.includes('cce') || l.includes('lesson plan') ||
    l.includes('herbart') || l.includes('formative assessment') || l.includes('summative assessment') ||
    l.includes('curriculum') || l.includes('instructional objective') || l.includes('tlm') ||
    l.includes('blackboard') || l.includes('reinforcement') || l.includes('stimulus variation') ||
    l.includes('affective domain') || l.includes('psychomotor domain') || l.includes('cognitive domain') ||
    l.includes('heuristic method') || l.includes('project method') || l.includes('lecture method') ||
    l.includes('diagnostic test') || l.includes('remedial teaching') || l.includes('continuous and comprehensive') ||
    l.includes('action verb') || l.includes('krathwohl') || l.includes('dave') || l.includes('simpson') ||
    l.includes('micro-teaching') || l.includes('36 minutes') || l.includes('ncert model') ||
    l.includes('teacher centered') || l.includes('learner centered') || l.includes('rubric')
  ) {
    if (l.includes('bloom') || l.includes('cognitive') || l.includes('affective') || l.includes('psychomotor') || l.includes('objective') || l.includes('taxonomy')) {
      return 'blooms-cognitive-domain';
    }
    if (l.includes('micro') || l.includes('stimulus') || l.includes('blackboard') || l.includes('reinforcement') || l.includes('36 min')) {
      return 'microteaching-cycle';
    }
    if (l.includes('evaluat') || l.includes('cce') || l.includes('assess') || l.includes('diagnostic') || l.includes('rubric') || l.includes('formative') || l.includes('summative')) {
      return 'cce-diagnostic-evaluation';
    }
    return 'herbartian-lesson-planning';
  }

  // --- Other Skills: General Knowledge, EVS, Math, Logical Reasoning ---
  if (
    l.includes('bihar') || l.includes('patna') || l.includes('gandak') || l.includes('valmiki') ||
    l.includes('greenhouse') || l.includes('ozone layer') || l.includes('atmospheric') ||
    l.includes('cost price') || l.includes('selling price') || l.includes('profit %') ||
    l.includes('find the missing number') || l.includes('is coded as') || l.includes('coding-decoding') ||
    l.includes('blood relation') || l.includes('direction sense')
  ) {
    if (l.includes('bihar') || l.includes('patna') || l.includes('gandak') || l.includes('valmiki') || l.includes('national park') || l.includes('wildlife')) {
      return 'bihar-geography-nature';
    }
    if (l.includes('greenhouse') || l.includes('ozone') || l.includes('climate') || l.includes('atmosphere') || l.includes('environment')) {
      return 'greenhouse-gases-climate';
    }
    if (l.includes('profit') || l.includes('loss') || l.includes('cost price') || l.includes('selling price') || l.includes('ratio')) {
      return 'profit-loss-percentages';
    }
    return 'coding-decoding-patterns';
  }

  // --- Computer Science: Operating Systems ---
  if (
    l.includes('operating system') || l.includes('round robin') || l.includes('fcfs') || l.includes('deadlock') ||
    l.includes('banker') || l.includes('coffman') || l.includes('paging') || l.includes('page fault') ||
    l.includes('virtual memory') || l.includes('thrashing') || l.includes('belady') || l.includes('semaphore') ||
    l.includes('critical section') || l.includes('preempt') || l.includes('context switch') || l.includes('pcb') ||
    l.includes('fork') || l.includes('lru') || l.includes('turnaround time') || l.includes('waiting time') ||
    l.includes('system call') || l.includes('hypervisor') || l.includes('disk schedul') || l.includes('spooling') ||
    l.includes('microkernel') || l.includes('monolithic') || l.includes('posix') || l.includes('unix') ||
    l.includes('linux') || l.includes('inode') || l.includes('process state') || l.includes('multiprogramming') ||
    l.includes('time-sharing') || l.includes('time slice') || l.includes('shortest job first') || l.includes('sjf') ||
    l.includes('multilevel queue') || l.includes('demand paging') || l.includes('tlb') || l.includes('segmentation') ||
    l.includes('sstf') || l.includes('scan') || l.includes('c-scan') || l.includes('file allocation')
  ) {
    if (l.includes('round robin') || l.includes('fcfs') || l.includes('schedul') || l.includes('turnaround') || l.includes('waiting time') || l.includes('preempt') || l.includes('sjf') || l.includes('gantt')) {
      return 'cpu-scheduling-algorithms';
    }
    if (l.includes('deadlock') || l.includes('banker') || l.includes('coffman') || l.includes('circular wait') || l.includes('semaphore') || l.includes('critical section') || l.includes('mutual exclusion')) {
      return 'deadlocks-concurrency';
    }
    if (l.includes('paging') || l.includes('page fault') || l.includes('virtual memory') || l.includes('lru') || l.includes('belady') || l.includes('thrashing') || l.includes('demand paging') || l.includes('tlb')) {
      return 'virtual-memory-paging';
    }
    return 'process-swapping-memory';
  }

  // --- Computer Science: Computer Networks ---
  if (
    l.includes('osi') || l.includes('tcp') || l.includes('udp') || l.includes('ip address') || l.includes('subnet') ||
    l.includes('topology') || l.includes('router') || l.includes('switch') || l.includes('ethernet') || l.includes('lan') ||
    l.includes('wan') || l.includes('man') || l.includes('protocol') || l.includes('packet') || l.includes('arpanet') ||
    l.includes('dns') || l.includes('dhcp') || l.includes('http') || l.includes('ftp') || l.includes('smtp') ||
    l.includes('pop3') || l.includes('imap') || l.includes('cable') || l.includes('fiber') || l.includes('twisted pair') ||
    l.includes('coaxial') || l.includes('mac address') || l.includes('firewall') || l.includes('cryptography') ||
    l.includes('encryption') || l.includes('rsa') || l.includes('ipv4') || l.includes('ipv6') || l.includes('port number') ||
    l.includes('bandwidth') || l.includes('csma') || l.includes('attenuation') || l.includes('guided media') ||
    l.includes('total internal reflection') || l.includes('baud rate') || l.includes('parity bit')
  ) {
    if (l.includes('subnet') || l.includes('ipv4') || l.includes('ipv6') || l.includes('mask') || l.includes('cidr') || l.includes('routing') || l.includes('class c') || l.includes('class a') || l.includes('class b')) {
      return 'ip-addressing-subnets';
    }
    if (l.includes('star') || l.includes('mesh') || l.includes('ring') || l.includes('bus topology') || l.includes('switch') || l.includes('router') || l.includes('hub') || l.includes('bridge') || l.includes('arpanet')) {
      return 'network-topologies-devices';
    }
    if (l.includes('cable') || l.includes('fiber') || l.includes('twisted') || l.includes('coaxial') || l.includes('attenuation') || l.includes('guided media') || l.includes('total internal')) {
      return 'transmission-media-cables';
    }
    return 'osi-tcp-ip-models';
  }

  // --- Computer Science: DBMS ---
  if (
    l.includes('database') || l.includes('dbms') || l.includes('sql') || l.includes('relation') ||
    l.includes('normal form') || l.includes('1nf') || l.includes('2nf') || l.includes('3nf') || l.includes('bcnf') ||
    l.includes('4nf') || l.includes('5nf') || l.includes('functional dependency') || l.includes('primary key') ||
    l.includes('foreign key') || l.includes('candidate key') || l.includes('super key') || l.includes('tuple') ||
    l.includes('join') || l.includes('acid') || l.includes('transaction') || l.includes('ddl') || l.includes('dml') ||
    l.includes('dcl') || l.includes('er model') || l.includes('entity') || l.includes('cardinality') || l.includes('view') ||
    l.includes('referential integrity') || l.includes('serializability') || l.includes('concurrency control') ||
    l.includes('lock') || l.includes('2pl') || l.includes('commit') || l.includes('rollback') || l.includes('group by')
  ) {
    if (l.includes('normal') || l.includes('1nf') || l.includes('2nf') || l.includes('3nf') || l.includes('bcnf') || l.includes('4nf') || l.includes('dependency') || l.includes('fagin') || l.includes('multivalued')) {
      return 'database-normalization';
    }
    if (l.includes('sql') || l.includes('join') || l.includes('select') || l.includes('group by') || l.includes('having') || l.includes('ddl') || l.includes('dml')) {
      return 'sql-queries-joins';
    }
    if (l.includes('acid') || l.includes('transaction') || l.includes('serializ') || l.includes('commit') || l.includes('rollback') || l.includes('lock')) {
      return 'acid-transactions-durability';
    }
    return 'relational-keys-primary';
  }

  // --- Computer Science: COA & Digital Logic ---
  if (
    l.includes('accumulator') || l.includes('register') || l.includes('microprocessor') || l.includes('8085') ||
    l.includes('8086') || l.includes('cache') || l.includes('hit ratio') || l.includes('sram') || l.includes('dram') ||
    l.includes('logic gate') || l.includes('nand') || l.includes('nor') || l.includes('xor') || l.includes('k-map') ||
    l.includes('boolean') || l.includes('pla') || l.includes('pal') || l.includes('cmos') || l.includes('alu') ||
    l.includes('multiplexer') || l.includes('demultiplexer') || l.includes('decoder') || l.includes('encoder') ||
    l.includes('flip-flop') || l.includes('flip flop') || l.includes('counter') || l.includes('addressing mode') ||
    l.includes('bus') || l.includes('instruction cycle') || l.includes('interrupt') || l.includes('dma') ||
    l.includes('microcontroller') || l.includes('rom') || l.includes('ram') || l.includes('gray code') ||
    l.includes('combinational circuit') || l.includes('sequential circuit') || l.includes('half adder') ||
    l.includes('full adder') || l.includes('de morgan') || l.includes('pipelining') || l.includes('program counter')
  ) {
    if (l.includes('cache') || l.includes('memory hierarchy') || l.includes('sram') || l.includes('dram') || l.includes('hit ratio') || l.includes('rom') || l.includes('ram')) {
      return 'memory-hierarchy-cache';
    }
    if (l.includes('gate') || l.includes('boolean') || l.includes('k-map') || l.includes('nand') || l.includes('pla') || l.includes('flip-flop') || l.includes('multiplexer') || l.includes('cmos') || l.includes('adder') || l.includes('gray code')) {
      return 'boolean-logic-pla';
    }
    return 'microprocessor-registers-arch';
  }

  // --- Computer Science: Software Engineering & Web ---
  if (
    l.includes('software') || l.includes('sdlc') || l.includes('waterfall') || l.includes('spiral') || l.includes('agile') ||
    l.includes('scrum') || l.includes('testing') || l.includes('black box') || l.includes('white box') || l.includes('unit test') ||
    l.includes('integration test') || l.includes('sqa') || l.includes('coupling') || l.includes('cohesion') ||
    l.includes('html') || l.includes('css') || l.includes('javascript') || l.includes('xml') || l.includes('dom') ||
    l.includes('tag') || l.includes('anchor') || l.includes('href') || l.includes('table tag') || l.includes('web page')
  ) {
    if (l.includes('sqa') || l.includes('quality') || l.includes('metric') || l.includes('coupling') || l.includes('cohesion')) {
      return 'sqa-process-metrics';
    }
    return 'software-testing-qa';
  }

  // --- Computer Science: DSA & C++ ---
  if (l.includes('tree') || l.includes('bst') || l.includes('traversal') || l.includes('inorder') || l.includes('preorder') || l.includes('postorder') || l.includes('binary tree') || l.includes('avl') || l.includes('leaf node')) {
    return 'binary-trees-bst';
  }
  if (l.includes('stack') || l.includes('queue') || l.includes('postfix') || l.includes('infix') || l.includes('prefix') || l.includes('linked list') || l.includes('node') || l.includes('fifo') || l.includes('lifo') || l.includes('hanoi')) {
    return 'stacks-queues-apps';
  }

  return 'oops-cpp-inheritance';
}

async function run() {
  console.log('Running comprehensive accurate reclassification...');
  const { data: questions } = await supabase.from('questions').select('id, question_text');
  const { data: topics } = await supabase.from('topics').select('id, slug');
  const topicMap = new Map(topics.map(t => [t.slug, t.id]));

  let updated = 0;
  for (const q of questions) {
    const targetSlug = classifyAccurately(q.question_text);
    const targetId = topicMap.get(targetSlug);
    if (targetId) {
      await supabase.from('questions').update({ topic_id: targetId }).eq('id', q.id);
      updated++;
    }
  }

  console.log(`Reclassified ${updated} questions successfully.`);
}

run().catch(console.error);

