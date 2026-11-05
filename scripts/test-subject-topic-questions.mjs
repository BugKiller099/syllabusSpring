import fs from 'fs';
import { SHORT_NOTES_SUBJECTS } from '../src/lib/services/shortNotesData.js';
import { INITIAL_QUESTIONS } from '../src/lib/services/mockData.js';

function matchQuestionsForSubject(subjectSlug, allQuestions) {
  const lSlug = subjectSlug.toLowerCase();
  return allQuestions.filter(q => {
    const text = q.question_text.toLowerCase();
    const source = (q.source?.source_title || '').toLowerCase();
    const combined = text + ' ' + source;

    if (lSlug === 'digital-logic') {
      return combined.includes('binary') || combined.includes('logic gate') || combined.includes('k-map') ||
        combined.includes('complement') || combined.includes('flip-flop') || combined.includes('adder') ||
        combined.includes('multiplexer') || combined.includes('decoder') || combined.includes('boolean') ||
        combined.includes('pla') || combined.includes('bcd') || combined.includes('gray code');
    }
    if (lSlug === 'coa') {
      return combined.includes('register') || combined.includes('cache') || combined.includes('memory') ||
        combined.includes('addressing mode') || combined.includes('microprocessor') || combined.includes('8085') ||
        combined.includes('pipelining') || combined.includes('bus') || combined.includes('alu') ||
        combined.includes('sram') || combined.includes('dram');
    }
    if (lSlug === 'dsa') {
      return combined.includes('array') || combined.includes('stack') || combined.includes('queue') ||
        combined.includes('linked list') || combined.includes('tree') || combined.includes('bst') ||
        combined.includes('binary tree') || combined.includes('graph') || combined.includes('traversal');
    }
    if (lSlug === 'algorithms') {
      return combined.includes('sort') || combined.includes('search') || combined.includes('complexity') ||
        combined.includes('asymptotic') || combined.includes('big-o') || combined.includes('recurrence') ||
        combined.includes('np-complete') || combined.includes('divide and conquer') || combined.includes('dijkstra');
    }
    if (lSlug === 'os') {
      return combined.includes('operating system') || combined.includes('scheduling') || combined.includes('deadlock') ||
        combined.includes('paging') || combined.includes('virtual memory') || combined.includes('round robin') ||
        combined.includes('fcfs') || combined.includes('semaphore') || combined.includes('system call') ||
        combined.includes('thrashing') || combined.includes('banker');
    }
    if (lSlug === 'dbms') {
      return combined.includes('database') || combined.includes('dbms') || combined.includes('sql') ||
        combined.includes('normal form') || combined.includes('1nf') || combined.includes('2nf') ||
        combined.includes('3nf') || combined.includes('bcnf') || combined.includes('primary key') ||
        combined.includes('foreign key') || combined.includes('acid') || combined.includes('transaction');
    }
    if (lSlug === 'networks') {
      return combined.includes('network') || combined.includes('osi') || combined.includes('tcp') ||
        combined.includes('udp') || combined.includes('ip address') || combined.includes('subnet') ||
        combined.includes('router') || combined.includes('switch') || combined.includes('topology') ||
        combined.includes('cable') || combined.includes('protocol') || combined.includes('fiber');
    }
    if (lSlug === 'software-engineering') {
      return combined.includes('software') || combined.includes('testing') || combined.includes('sdlc') ||
        combined.includes('waterfall') || combined.includes('spiral') || combined.includes('agile') ||
        combined.includes('black box') || combined.includes('white box') || combined.includes('cocomo');
    }
    if (lSlug === 'oop-cpp') {
      return combined.includes('class') || combined.includes('object') || combined.includes('inheritance') ||
        combined.includes('polymorphism') || combined.includes('constructor') || combined.includes('virtual') ||
        combined.includes('c++') || combined.includes('destructor') || combined.includes('overloading');
    }
    if (lSlug === 'web-tech') {
      return combined.includes('html') || combined.includes('css') || combined.includes('javascript') ||
        combined.includes('web') || combined.includes('dom') || combined.includes('php') ||
        combined.includes('xml') || combined.includes('server') || combined.includes('browser');
    }
    if (lSlug === 'toc') {
      return combined.includes('automata') || combined.includes('dfa') || combined.includes('nfa') ||
        combined.includes('turing') || combined.includes('grammar') || combined.includes('cfg') ||
        combined.includes('language') || combined.includes('pumping lemma');
    }
    if (lSlug === 'iot') {
      return combined.includes('iot') || combined.includes('sensor') || combined.includes('zigbee') ||
        combined.includes('mqtt') || combined.includes('embedded') || combined.includes('rfid');
    }
    if (lSlug === 'artificial-intelligence') {
      return combined.includes('ai') || combined.includes('intelligence') || combined.includes('heuristic') ||
        combined.includes('expert system') || combined.includes('search') || combined.includes('logic') ||
        combined.includes('prolog') || combined.includes('chaining');
    }
    if (lSlug === 'e-commerce') {
      return combined.includes('commerce') || combined.includes('payment') || combined.includes('security') ||
        combined.includes('edi') || combined.includes('firewall') || combined.includes('encryption') ||
        combined.includes('rsa') || combined.includes('digital signature');
    }
    if (lSlug === 'multimedia') {
      return combined.includes('multimedia') || combined.includes('audio') || combined.includes('video') ||
        combined.includes('animation') || combined.includes('jpeg') || combined.includes('midi') ||
        combined.includes('compression') || combined.includes('image');
    }
    if (lSlug === 'pedagogy') {
      return combined.includes('bloom') || combined.includes('microteaching') || combined.includes('cce') ||
        combined.includes('teaching') || combined.includes('lesson plan') || combined.includes('curriculum') ||
        combined.includes('learner') || combined.includes('assessment') || combined.includes('pedagogy');
    }
    if (lSlug === 'general-skills') {
      return combined.includes('bihar') || combined.includes('patna') || combined.includes('environment') ||
        combined.includes('profit') || combined.includes('series') || combined.includes('coding') ||
        combined.includes('reasoning') || combined.includes('math');
    }
    return false;
  });
}

console.log('Testing question matching for all 17 units:');
for (const s of SHORT_NOTES_SUBJECTS) {
  const qs = matchQuestionsForSubject(s.slug, INITIAL_QUESTIONS);
  console.log(`- [${s.slug}] ${s.name}: ${qs.length} matched questions`);
}

