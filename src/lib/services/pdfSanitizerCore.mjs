/**
 * Deterministic Dual-Track Sanitizer & Validator for UGC NET Paper 1 PDFs.
 * Shared across CLI scripts, Next.js admin import endpoints, and unit tests.
 */

export const WATERMARK_PATTERNS = [
  /Kumar\s+Educat[il]on[\s\S]{0,25}/gi,
  /95[-–\s]*988[-–\s]*788[-–\s]*95/gi,
  /https?:\/\/(?:www\.)?kumaredu\.com\S*/gi,
  /Topic-wise\s+PYQs/gi,
  /(?:Server|Ask)\s*[|,\s]*Ask\s*[|,\s]*Reviews/gi,
  /List\s+of\s+Universities\s*\|\s*free/gi,
  />>\s*(?:UEC\s*PDF|Online\s*Converter)/gi,
  /\.place_\d+/gi,
  /PROFESSORS?\s+ADDA\s*\d{0,4}[\s\S]{0,240}?(?:7690022111|9216228788)/gi,
  /^\s*PROFESSORS?\s+ADDA.*$/gim,
  /PAID\s+STUDENTS\s+BENEFITS[\s\S]{0,450}?(?:9216228788|7690022111)/gi,
  /professorsadda\S*/gi,
];

export const SELF_CORRECTION_PATTERNS = [
  /\(\s*Self-correction\s*:[\s\S]*?\)/gi,
  /Wait,\s*let\s+me\s+recalculate[\s\S]*?(?=\n\n|$)/gi,
  /Therefore,\s*the\s+key\s+is\s+incorrect[\s\S]*?(?=\n|$)/gi,
];

export const KNOWN_CORRUPTION_FLAGS = [
  { pattern: /Write\s+once\s+read\s+many/i, reason: 'Confuses WORM optical storage with computer Worm malware' },
  { pattern: /नागफनी\s*प्रभाव/i, reason: 'Machine-translated Hawthorne Effect as cactus (नागफनी)' },
  { pattern: /पटाखे/i, reason: 'Machine-translated computer Crackers as firecrackers (पटाखे)' },
  { pattern: /Unhealthy\s+for\s+Sensitive\s+Groups/i, reason: 'Uses US EPA AQI label instead of India CPCB NAQI' },
  { pattern: /132\s*\+\s*0\.02\s*=\s*123\.02/i, reason: 'Known base-4 conversion arithmetic typo (132 -> 123)' },
  { pattern: /28\s*\+\s*0\.625\s*=\s*28\.0625/i, reason: 'Known decimal place factor-of-10 arithmetic error' },
  { pattern: /P-value\s*\(power\)/i, reason: 'Conflates p-value significance level with statistical power' },
];

const UNIT_CLASSIFIERS = [
  { unitSlug: 'ugc-unit-1-teaching', keywords: ['teaching', 'swayam', 'bloom', 'pedagogy', 'andragogy', 'heutagogy', 'formative', 'summative', 'reflective level', 'memory level'] },
  { unitSlug: 'ugc-unit-2-research', keywords: ['research', 'hypothesis', 'positivism', 'sampling', 'apa', 'mla', 'plagiarism', 'anova', 't-test', 'ex post facto', 'variable'] },
  { unitSlug: 'ugc-unit-3-comprehension', keywords: ['read the passage', 'according to the passage', 'author implies', 'tone of the passage'] },
  { unitSlug: 'ugc-unit-4-communication', keywords: ['communication', 'shannon', 'schramm', 'kinesics', 'proxemics', 'grapevine', 'mass media', 'gatekeeping', 'classroom communication'] },
  { unitSlug: 'ugc-unit-5-math', keywords: ['compound interest', 'simple interest', 'ratio', 'percentage', 'profit', 'discount', 'series', 'speed', 'train', 'average'] },
  { unitSlug: 'ugc-unit-6-logic', keywords: ['hetvabhasa', 'pramana', 'anumana', 'vyapti', 'square of opposition', 'syllogism', 'contrary', 'subaltern', 'fallacy', 'categorical'] },
  { unitSlug: 'ugc-unit-7-di', keywords: ['study the table', 'based on the table', 'data interpretation', 'pie chart', 'bar graph', 'expenditure', 'revenue'] },
  { unitSlug: 'ugc-unit-8-ict', keywords: ['binary', 'hexadecimal', 'smtp', 'imap', 'pop3', 'ram', 'rom', 'cache', 'malware', 'phishing', 'ipv4', 'ipv6', 'firewall'] },
  { unitSlug: 'ugc-unit-9-environment', keywords: ['kyoto', 'montreal', 'paris agreement', 'sdg', 'mdg', 'aqi', 'napcc', 'international solar alliance', 'pollutant', 'eutrophication', 'bod'] },
  { unitSlug: 'ugc-unit-10-higher-ed', keywords: ['ugc', 'naac', 'aicte', 'nep 2020', 'nalanda', 'takshashila', 'takshila', 'radhakrishnan', 'kothari', 'nirf', 'rusa', 'heci'] },
];

/**
 * Strips promotional watermarks, portal UI artifacts, and raw LLM self-corrections.
 * @param {string} rawText
 */
export function stripCoachingArtifacts(rawText) {
  if (!rawText) return '';
  let text = String(rawText);
  for (const rx of WATERMARK_PATTERNS) {
    text = text.replace(rx, ' ');
  }
  for (const rx of SELF_CORRECTION_PATTERNS) {
    text = text.replace(rx, ' ');
  }
  // Remove stray page counters like "-- 12 of 20 --" and isolated "000000"
  text = text.replace(/--\s*\d+\s+of\s+\d+\s*--/gi, ' ');
  text = text.replace(/^\s*0{5,}\s*$/gm, '');
  return text.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Flags known factual/Hindi/math corruptions before content enters review queue.
 * @param {string} text
 * @returns {string[]}
 */
export function detectContentFlags(text) {
  const flags = [];
  for (const item of KNOWN_CORRUPTION_FLAGS) {
    if (item.pattern.test(text)) flags.push(item.reason);
  }
  // Detect simple decimal binary claim mismatches like `(121)_3 = 25` or `(1101)2 = 12`
  const baseMatch = text.match(/\((\d+)\)[_\s]*(\d+)\s*=\s*(\d+)/);
  if (baseMatch) {
    const [, digits, baseStr, claimedStr] = baseMatch;
    const base = Number(baseStr);
    const claimed = Number(claimedStr);
    if (base >= 2 && base <= 10 && /^[0-9]+$/.test(digits)) {
      const validDigits = [...digits].every((d) => Number(d) < base);
      if (validDigits) {
        const actual = parseInt(digits, base);
        if (actual !== claimed) {
          flags.push(`Base conversion mismatch: (${digits})_${base} equals ${actual}, not ${claimed}`);
        }
      }
    }
  }
  return flags;
}

/**
 * Classifies a PYQ or note text to the best Paper 1 Unit slug based on stem semantics
 * instead of relying on mislabeled banner headers.
 * @param {string} text
 * @param {string} [fallbackUnitSlug]
 */
export function classifyPaper1Unit(text, fallbackUnitSlug = 'ugc-unit-1-teaching') {
  const lower = (text || '').toLowerCase();
  let bestSlug = fallbackUnitSlug;
  let bestScore = 0;

  for (const entry of UNIT_CLASSIFIERS) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += kw.includes(' ') ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSlug = entry.unitSlug;
    }
  }
  return bestSlug;
}

function bannerToUnitSlug(bannerLine) {
  const b = bannerLine.toLowerCase();
  if (/teaching/.test(b)) return 'ugc-unit-1-teaching';
  if (/research/.test(b)) return 'ugc-unit-2-research';
  if (/comprehension|passage/.test(b)) return 'ugc-unit-3-comprehension';
  if (/communication/.test(b)) return 'ugc-unit-4-communication';
  if (/math/.test(b)) return 'ugc-unit-5-math';
  if (/logical/.test(b)) return 'ugc-unit-6-logic';
  if (/data interpretation/.test(b)) return 'ugc-unit-7-di';
  if (/ict/.test(b)) return 'ugc-unit-8-ict';
  if (/people|environment/.test(b)) return 'ugc-unit-9-environment';
  if (/higher education/.test(b)) return 'ugc-unit-10-higher-ed';
  return null;
}

/**
 * Detects question format archetype from raw question text.
 * @param {string} stem
 */
export function detectQuestionArchetype(stem) {
  const s = (stem || '').toLowerCase();
  if (/match\s+list\s*[i1]\s+with\s+list\s*[ii2]/i.test(s)) return 'match_list';
  if (/assertion\s*\(a\)|reason\s*\(r\)/i.test(s)) return 'assertion_reason';
  if (/statement\s*[i1]\s*[:\-]|given\s+below\s+are\s+two\s+statements/i.test(s)) return 'statement_pair';
  if (/chronological\s+order|arrange\s+the\s+following\s+in\s+sequence|correct\s+sequence/i.test(s)) return 'sequence';
  if (/study\s+the\s+table|data\s+interpretation|following\s+table/i.test(s)) return 'di_caselet';
  if (/read\s+the\s+passage|based\s+on\s+the\s+passage/i.test(s)) return 'rc_passage';
  return 'direct_mcq';
}

/**
 * Parses sanitized text blocks into structured pending_review PYQ candidates
 * using a stateful line scanner that keeps numbered Explanation bullets intact
 * and handles both `Answer: (2)` and `Correct Answer: 2 (...)` formats.
 * @param {string} rawText
 * @param {{ examName?: string, defaultYear?: number }} [opts]
 */
export function parseSanitizedPyqBlocks(rawText, opts = {}) {
  const cleaned = stripCoachingArtifacts(rawText);
  const examName = opts.examName || 'UGC NET Paper 1';
  const defaultYear = opts.defaultYear || 2024;
  const keyMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', A: 'A', B: 'B', C: 'C', D: 'D' };

  const lines = cleaned.split(/\r?\n/);
  const rawRecords = [];
  let current = null;
  let inExplanation = false;
  let currentSectionSlug = 'ugc-unit-1-teaching';

  const isUnitBanner = (l) => /PYQs\s*\(UGC\s+NET/i.test(l);
  const startQMatch = (l) => l.match(/^\s*(?:Q\.?\s*(\d{1,3})[\s.:)]+|(\d{1,3})\.\s+(?=[A-Z"“'(\[]))([\s\S]*)/);
  const ansLineMatch = (l) => l.match(/^\s*(?:Correct\s+Answer|Answer|Ans|Correct\s*Option)\s*[:.-]\s*\(?([1-4A-D])\)?(.*)$/i);
  const expHeaderMatch = (l) => /^\s*(?:Explanation|Solution)\s*[:.-]?/i.test(l);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (isUnitBanner(trimmed)) {
      const detected = bannerToUnitSlug(trimmed);
      if (detected) currentSectionSlug = detected;
      inExplanation = false;
      continue;
    }

    const ansM = ansLineMatch(trimmed);
    if (ansM && current) {
      current.correctKey = keyMap[ansM[1].toUpperCase()] || 'A';
      inExplanation = true;
      if (ansM[2]?.trim()) current.expLines.push(ansM[2].trim());
      continue;
    }

    if (current && expHeaderMatch(trimmed)) {
      inExplanation = true;
      continue;
    }

    const qM = startQMatch(trimmed);
    if (qM) {
      const qNum = Number(qM[1] || qM[2]);
      // While inside Explanation, "1. ...", "2. ..." are explanation bullets unless current already has >=4 options AND ans seen AND qNum > current.num
      const looksLikeNewQuestion =
        !current ||
        (!inExplanation && qNum > 4) ||
        (inExplanation && qNum > 1 && current.correctKey !== null && (qNum === current.originalNum + 1 || qNum >= 5)) ||
        (trimmed.startsWith('Q'));

      // Extra guard: don't treat option "1. ..." / "2. ..." / "3. ..." / "4. ..." as a new question!
      const isOptionNumber = qNum >= 1 && qNum <= 4 && !trimmed.startsWith('Q') && current && !current.correctKey;

      if (looksLikeNewQuestion && !isOptionNumber) {
        if (current) rawRecords.push(current);
        current = {
          originalNum: qNum,
          sectionSlug: currentSectionSlug,
          bodyLines: [qM[3].trim()],
          expLines: [],
          correctKey: null,
        };
        inExplanation = false;
        continue;
      }
    }

    if (current) {
      if (inExplanation) {
        current.expLines.push(trimmed);
      } else {
        current.bodyLines.push(trimmed);
      }
    }
  }
  if (current) rawRecords.push(current);

  const items = [];
  let activePassageGroup = null;
  let groupCounter = 0;

  for (const rec of rawRecords) {
    const questionPart = rec.bodyLines.join('\n');

    // Match "(1) ..." / "1. ..." option blocks
    const optRegex = /(?:^|\n)\s*(?:\(([1-4])\)|([1-4])\.)\s+([\s\S]*?)(?=(?:\n\s*(?:\([1-4]\)|[1-4]\.)\s+)|$)/g;
    const rawOptions = [];
    let firstOptIndex = questionPart.length;
    let m;
    while ((m = optRegex.exec(questionPart)) !== null) {
      if (rawOptions.length === 0) firstOptIndex = m.index;
      const numKey = m[1] || m[2];
      rawOptions.push({ key: keyMap[numKey] || 'A', text: m[3].trim() });
    }

    // Fallback: (A)-(D) options
    if (rawOptions.length < 4) {
      rawOptions.length = 0;
      firstOptIndex = questionPart.length;
      const alphaOptRegex = /(?:^|\n)\s*\(([A-D])\)\s+([\s\S]*?)(?=(?:\n\s*\([A-D]\)\s+)|$)/gi;
      while ((m = alphaOptRegex.exec(questionPart)) !== null) {
        if (rawOptions.length === 0) firstOptIndex = m.index;
        rawOptions.push({ key: m[1].toUpperCase(), text: m[2].trim() });
      }
    }

    if (rawOptions.length < 4) continue;
    const stem = questionPart.slice(0, firstOptIndex).trim();
    if (stem.length < 15) continue;

    const correctKey = rec.correctKey || 'A';
    const explanation = rec.expLines.join('\n').trim();
    const unitSlug = classifyPaper1Unit(stem, rec.sectionSlug || 'ugc-unit-1-teaching');
    const archetype = detectQuestionArchetype(stem);
    const flags = detectContentFlags(`${stem}\n${explanation}`);

    if (archetype === 'rc_passage' || archetype === 'di_caselet') {
      if (!activePassageGroup || activePassageGroup.unitSlug !== unitSlug) {
        groupCounter += 1;
        activePassageGroup = { id: `group-${unitSlug}-${groupCounter}`, unitSlug };
      }
    } else {
      activePassageGroup = null;
    }

    items.push({
      examName,
      year: defaultYear,
      originalQuestionNumber: rec.originalNum,
      unitSlug,
      archetype,
      passageGroupKey: activePassageGroup ? activePassageGroup.id : null,
      questionText: stem,
      options: rawOptions.slice(0, 4).map((o, idx) => ({
        option_key: o.key,
        option_text: o.text,
        is_correct: o.key === correctKey,
        sort_order: idx + 1,
      })),
      explanation,
      flags,
      needsManualMathCheck: flags.length > 0,
      status: 'pending_review',
    });
  }

  return items;
}
