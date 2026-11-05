import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing Supabase URL or key');
  process.exit(1);
}

const supabase = createClient(url, key);

// Subject, Chapter, Topic Slug mapping
function classifyAccurately(text, sourcePaper, origNum) {
  const l = text.toLowerCase();

  // 1. Check if source attribution explicitly tells us the section
  // In BSEB STET:
  // Part II / Q101-130 = Art of Teaching
  // Part III / Q131-150 = Other Skills
  // Part I / Q1-100 = Computer Science

  const isPedagogy = (
    (origNum >= 101 && origNum <= 130) ||
    l.includes('bloom') || l.includes('microteaching') || l.includes('teaching method') ||
    l.includes('pedagogy') || l.includes('cce') || l.includes('lesson plan') ||
    l.includes('herbart') || l.includes('formative assessment') || l.includes('summative assessment') ||
    l.includes('curriculum') || l.includes('instructional objective') || l.includes('tlm') ||
    l.includes('blackboard') || l.includes('reinforcement') || l.includes('stimulus variation') ||
    l.includes('affective domain') || l.includes('psychomotor domain') || l.includes('cognitive domain')
  );

  if (isPedagogy) {
    if (l.includes('bloom') || l.includes('cognitive') || l.includes('affective') || l.includes('psychomotor') || l.includes('objective')) {
      return { chapterSlug: 'blooms-taxonomy', topicSlug: 'blooms-cognitive-domain' };
    }
    if (l.includes('micro') || l.includes('microteaching') || l.includes('stimulus') || l.includes('heuristic') || l.includes('project method') || l.includes('lecture')) {
      return { chapterSlug: 'teaching-methods', topicSlug: 'microteaching-cycle' };
    }
    if (l.includes('evaluat') || l.includes('cce') || l.includes('assess') || l.includes('test') || l.includes('diagnostic') || l.includes('rubric')) {
      return { chapterSlug: 'evaluation-assessment', topicSlug: 'cce-diagnostic-evaluation' };
    }
    return { chapterSlug: 'teaching-learning-process', topicSlug: 'herbartian-lesson-planning' };
  }

  const isOther = (
    (origNum >= 131 && origNum <= 150) ||
    l.includes('greenhouse') || l.includes('bihar') || l.includes('patna') ||
    l.includes('cost price') || l.includes('selling price') || l.includes('profit') ||
    l.includes('valmiki') || l.includes('ozone') || l.includes('gandak') ||
    l.includes('series:') || l.includes('coding-decoding') || l.includes('odd one out')
  );

  if (isOther) {
    if (l.includes('bihar') || l.includes('patna') || l.includes('gandak') || l.includes('valmiki') || l.includes('national park') || l.includes('wildlife')) {
      return { chapterSlug: 'gk-bihar', topicSlug: 'bihar-geography-nature' };
    }
    if (l.includes('greenhouse') || l.includes('ozone') || l.includes('climate') || l.includes('atmosphere') || l.includes('environment')) {
      return { chapterSlug: 'evs', topicSlug: 'greenhouse-gases-climate' };
    }
    if (l.includes('profit') || l.includes('loss') || l.includes('cost price') || l.includes('selling price') || l.includes('percentage') || l.includes('ratio')) {
      return { chapterSlug: 'math-aptitude', topicSlug: 'profit-loss-percentages' };
    }
    return { chapterSlug: 'logical-reasoning', topicSlug: 'coding-decoding-patterns' };
  }

  // Computer Science Disciplines:
  // Operating Systems
  if (
    l.includes('operating system') || l.includes('round robin') || l.includes('fcfs') || l.includes('deadlock') ||
    l.includes('banker') || l.includes('coffman') || l.includes('paging') || l.includes('page fault') ||
    l.includes('virtual memory') || l.includes('thrashing') || l.includes('belady') || l.includes('semaphore') ||
    l.includes('critical section') || l.includes('preempt') || l.includes('context switch') || l.includes('pcb') ||
    l.includes('fork') || l.includes('lru') || l.includes('turnaround time') || l.includes('waiting time') ||
    l.includes('system call') || l.includes('hypervisor') || l.includes('disk schedul') || l.includes('spooling') ||
    l.includes('microkernel') || l.includes('monolithic') || l.includes('posix') || l.includes('unix') ||
    l.includes('linux') || l.includes('fat') || l.includes('inode') || l.includes('process state') ||
    l.includes('multiprogramming') || l.includes('time-sharing')
  ) {
    if (l.includes('round robin') || l.includes('fcfs') || l.includes('schedul') || l.includes('turnaround') || l.includes('waiting time') || l.includes('preempt')) {
      return { chapterSlug: 'os', topicSlug: 'cpu-scheduling-algorithms' };
    }
    if (l.includes('deadlock') || l.includes('banker') || l.includes('coffman') || l.includes('circular wait') || l.includes('semaphore') || l.includes('critical section')) {
      return { chapterSlug: 'os', topicSlug: 'deadlocks-concurrency' };
    }
    if (l.includes('paging') || l.includes('page fault') || l.includes('virtual memory') || l.includes('lru') || l.includes('belady') || l.includes('thrashing')) {
      return { chapterSlug: 'os', topicSlug: 'virtual-memory-paging' };
    }
    return { chapterSlug: 'os', topicSlug: 'process-swapping-memory' };
  }

  // Computer Networks
  if (
    l.includes('osi') || l.includes('tcp') || l.includes('udp') || l.includes('ip address') || l.includes('subnet') ||
    l.includes('topology') || l.includes('router') || l.includes('switch') || l.includes('ethernet') || l.includes('lan') ||
    l.includes('wan') || l.includes('protocol') || l.includes('packet') || l.includes('arpanet') || l.includes('dns') ||
    l.includes('dhcp') || l.includes('http') || l.includes('ftp') || l.includes('smtp') || l.includes('cable') ||
    l.includes('fiber') || l.includes('twisted pair') || l.includes('coaxial') || l.includes('mac address') ||
    l.includes('firewall') || l.includes('cryptography') || l.includes('encryption') || l.includes('rsa') ||
    l.includes('ipv4') || l.includes('ipv6') || l.includes('port number')
  ) {
    if (l.includes('subnet') || l.includes('ipv4') || l.includes('ipv6') || l.includes('mask') || l.includes('cidr') || l.includes('routing')) {
      return { chapterSlug: 'networks', topicSlug: 'ip-addressing-subnets' };
    }
    if (l.includes('star') || l.includes('mesh') || l.includes('ring') || l.includes('bus') || l.includes('switch') || l.includes('router') || l.includes('hub') || l.includes('arpanet')) {
      return { chapterSlug: 'networks', topicSlug: 'network-topologies-devices' };
    }
    if (l.includes('cable') || l.includes('fiber') || l.includes('twisted') || l.includes('coaxial') || l.includes('attenuation')) {
      return { chapterSlug: 'networks', topicSlug: 'transmission-media-cables' };
    }
    return { chapterSlug: 'networks', topicSlug: 'osi-tcp-ip-models' };
  }

  // DBMS
  if (
    l.includes('database') || l.includes('dbms') || l.includes('sql') || l.includes('relation') ||
    l.includes('normal form') || l.includes('1nf') || l.includes('2nf') || l.includes('3nf') || l.includes('bcnf') ||
    l.includes('4nf') || l.includes('5nf') || l.includes('functional dependency') || l.includes('primary key') ||
    l.includes('foreign key') || l.includes('candidate key') || l.includes('super key') || l.includes('tuple') ||
    l.includes('join') || l.includes('acid') || l.includes('transaction') || l.includes('ddl') || l.includes('dml') ||
    l.includes('er model') || l.includes('cardinality') || l.includes('view')
  ) {
    if (l.includes('normal') || l.includes('1nf') || l.includes('2nf') || l.includes('3nf') || l.includes('bcnf') || l.includes('4nf') || l.includes('dependency') || l.includes('fagin')) {
      return { chapterSlug: 'dbms', topicSlug: 'database-normalization' };
    }
    if (l.includes('sql') || l.includes('join') || l.includes('select') || l.includes('group by') || l.includes('having')) {
      return { chapterSlug: 'dbms', topicSlug: 'sql-queries-joins' };
    }
    if (l.includes('acid') || l.includes('transaction') || l.includes('serializ') || l.includes('commit') || l.includes('lock')) {
      return { chapterSlug: 'dbms', topicSlug: 'acid-transactions-durability' };
    }
    return { chapterSlug: 'dbms', topicSlug: 'relational-keys-primary' };
  }

  // COA
  if (
    l.includes('accumulator') || l.includes('register') || l.includes('microprocessor') || l.includes('8085') ||
    l.includes('8086') || l.includes('cache') || l.includes('hit ratio') || l.includes('sram') || l.includes('dram') ||
    l.includes('logic gate') || l.includes('nand') || l.includes('nor') || l.includes('xor') || l.includes('k-map') ||
    l.includes('boolean') || l.includes('pla') || l.includes('cmos') || l.includes('alu') || l.includes('multiplexer') ||
    l.includes('flip-flop') || l.includes('addressing mode') || l.includes('bus') || l.includes('interrupt') || l.includes('dma')
  ) {
    if (l.includes('cache') || l.includes('memory hierarchy') || l.includes('sram') || l.includes('dram') || l.includes('hit ratio') || l.includes('rom')) {
      return { chapterSlug: 'coa', topicSlug: 'memory-hierarchy-cache' };
    }
    if (l.includes('gate') || l.includes('boolean') || l.includes('k-map') || l.includes('nand') || l.includes('pla') || l.includes('flip-flop') || l.includes('multiplexer') || l.includes('cmos')) {
      return { chapterSlug: 'coa', topicSlug: 'boolean-logic-pla' };
    }
    return { chapterSlug: 'coa', topicSlug: 'microprocessor-registers-arch' };
  }

  // Software Engineering & Web
  if (
    l.includes('software') || l.includes('sdlc') || l.includes('waterfall') || l.includes('spiral') || l.includes('agile') ||
    l.includes('testing') || l.includes('black box') || l.includes('white box') || l.includes('sqa') || l.includes('coupling') ||
    l.includes('cohesion') || l.includes('html') || l.includes('css') || l.includes('javascript') || l.includes('xml') || l.includes('dom')
  ) {
    if (l.includes('sqa') || l.includes('quality') || l.includes('metric') || l.includes('coupling') || l.includes('cohesion')) {
      return { chapterSlug: 'se-web', topicSlug: 'sqa-process-metrics' };
    }
    return { chapterSlug: 'se-web', topicSlug: 'software-testing-qa' };
  }

  // DSA / Programming
  if (l.includes('tree') || l.includes('bst') || l.includes('traversal') || l.includes('inorder') || l.includes('preorder') || l.includes('postorder')) {
    return { chapterSlug: 'dsa', topicSlug: 'binary-trees-bst' };
  }
  if (l.includes('stack') || l.includes('queue') || l.includes('postfix') || l.includes('infix') || l.includes('linked list')) {
    return { chapterSlug: 'dsa', topicSlug: 'stacks-queues-apps' };
  }

  return { chapterSlug: 'dsa', topicSlug: 'oops-cpp-inheritance' };
}

async function run() {
  console.log('Fetching questions to reclassify...');
  const { data: questions } = await supabase
    .from('questions')
    .select('id, question_text, source:question_sources(paper, original_question_number, source_title)');
  const { data: topics } = await supabase.from('topics').select('id, slug, chapter_id');
  const topicMap = new Map(topics.map(t => [t.slug, t.id]));

  console.log(`Total questions to process: ${questions.length}`);

  let updatedCount = 0;
  for (const q of questions) {
    const origNum = q.source?.[0]?.original_question_number || q.source?.original_question_number || 0;
    const paper = q.source?.[0]?.paper || q.source?.paper || '';
    const { topicSlug } = classifyAccurately(q.question_text, paper, origNum);

    const targetTopicId = topicMap.get(topicSlug);
    if (targetTopicId && targetTopicId !== q.topic_id) {
      await supabase.from('questions').update({ topic_id: targetTopicId }).eq('id', q.id);
      updatedCount++;
    }
  }

  console.log(`Finished! Reclassified and updated ${updatedCount} questions.`);
}

run().catch(console.error);

