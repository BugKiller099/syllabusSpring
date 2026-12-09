/**
 * Deterministic Anti-Overwhelm Sequencing & Learning Quadrant Engine for UGC NET Paper 1.
 */

export const BACKGROUND_UNIT_ORDERS = {
  language: [
    'ugc-sub-3', 'ugc-sub-4', 'ugc-sub-1',
    'ugc-sub-10', 'ugc-sub-2', 'ugc-sub-9',
    'ugc-sub-6', 'ugc-sub-8', 'ugc-sub-7', 'ugc-sub-5',
  ],
  polity: [
    'ugc-sub-10', 'ugc-sub-9', 'ugc-sub-2',
    'ugc-sub-1', 'ugc-sub-4', 'ugc-sub-3',
    'ugc-sub-8', 'ugc-sub-6', 'ugc-sub-7', 'ugc-sub-5',
  ],
  tech: [
    'ugc-sub-8', 'ugc-sub-5', 'ugc-sub-7',
    'ugc-sub-6', 'ugc-sub-2', 'ugc-sub-3',
    'ugc-sub-1', 'ugc-sub-4', 'ugc-sub-9', 'ugc-sub-10',
  ],
  commerce: [
    'ugc-sub-7', 'ugc-sub-5', 'ugc-sub-4',
    'ugc-sub-2', 'ugc-sub-9', 'ugc-sub-10',
    'ugc-sub-1', 'ugc-sub-6', 'ugc-sub-8', 'ugc-sub-3',
  ],
  other: [
    'ugc-sub-1', 'ugc-sub-4', 'ugc-sub-3',
    'ugc-sub-10', 'ugc-sub-9', 'ugc-sub-2',
    'ugc-sub-6', 'ugc-sub-8', 'ugc-sub-7', 'ugc-sub-5',
  ],
};

export const PACE_DAILY_CAPS = {
  foundation: 12,
  steady: 25,
  sprint: 50,
};

/**
 * Classifies a student's Speed x Accuracy quadrant.
 * @param {number} accuracyPct 0..100
 * @param {number} avgTimeSec
 * @returns {'fast_accurate' | 'slow_accurate' | 'fast_wrong' | 'slow_wrong'}
 */
export function classifyLearningQuadrant(accuracyPct, avgTimeSec) {
  if (accuracyPct >= 75) {
    return avgTimeSec <= 60 ? 'fast_accurate' : 'slow_accurate';
  }
  return avgTimeSec <= 45 ? 'fast_wrong' : 'slow_wrong';
}

/**
 * Builds non-overwhelming Unit I-X sequence starting with Confidence Anchors.
 * @param {'language'|'polity'|'tech'|'commerce'|'other'} backgroundTrack
 * @param {Record<string, { correct: number, total: number, avgTimeSec: number }>} [diagnosticScores]
 */
export function buildCuratedUnitOrder(backgroundTrack, diagnosticScores = {}) {
  const baseOrder = [...(BACKGROUND_UNIT_ORDERS[backgroundTrack] || BACKGROUND_UNIT_ORDERS.other)];
  // Keep top 2 confidence anchors in Phase 1, then gently bump any severely weak non-anchor unit or defer already mastered units
  const anchors = baseOrder.slice(0, 2);
  const remaining = baseOrder.slice(2);

  remaining.sort((a, b) => {
    const sa = diagnosticScores[a];
    const sb = diagnosticScores[b];
    const accA = sa && sa.total > 0 ? sa.correct / sa.total : 0.5;
    const accB = sb && sb.total > 0 ? sb.correct / sb.total : 0.5;
    // Place moderate/medium-yield units (0.4-0.75) ahead of extreme 0% (overwhelm) or 100% (mastered maintenance)
    const weight = (acc) => (acc >= 0.85 ? 2 : acc >= 0.4 ? 0 : 1);
    return weight(accA) - weight(accB);
  });

  return [...anchors, ...remaining];
}

/**
 * Generates an anti-overwhelm daily queue mixing remedial Layer-1 notes and spaced-repetition PYQs.
 * @param {object} params
 * @param {'language'|'polity'|'tech'|'commerce'|'other'} [params.backgroundTrack]
 * @param {'foundation'|'steady'|'sprint'} [params.paceTier]
 * @param {any[]} [params.masteryRows]
 * @param {any[]} [params.candidateQuestions]
 * @param {any[]} [params.candidateNotes]
 * @param {string[]} [params.curatedUnitOrder]
 * @param {boolean} [params.isPro]
 * @param {Record<string, string>} [params.topicToSubjectMap]
 * @param {string} [params.nowIso]
 * @returns {{ curatedUnitOrder: string[], dailyCap: number, blockedTopicIds: string[], remedialCards: any[], queuedQuestions: any[], prescriptions: Array<{ type: string, title: string, detail: string }> }}
 */
export function generateDailyPracticeQueue({
  backgroundTrack = 'other',
  paceTier = 'foundation',
  masteryRows = [],
  candidateQuestions = [],
  candidateNotes = [],
  curatedUnitOrder,
  isPro = false,
  topicToSubjectMap = {},
  nowIso = new Date().toISOString(),
}) {
  const order = curatedUnitOrder && curatedUnitOrder.length > 0
    ? curatedUnitOrder
    : buildCuratedUnitOrder(backgroundTrack);

  const rawCap = PACE_DAILY_CAPS[paceTier] || 12;
  const dailyCap = isPro ? rawCap : Math.min(rawCap, 5);

  const masteryByTopic = new Map(masteryRows.map((m) => [m.topic_id, m]));
  const noteByTopic = new Map(candidateNotes.map((n) => [n.topic_id, n]));

  // 1. Identify topics blocked by True Conceptual Gap (Slow + Wrong) needing Layer-1 note remediation first
  const remedialCards = [];
  const blockedTopicIds = new Set();

  for (const row of masteryRows) {
    if (row.quadrant === 'slow_wrong' || row.remediation_required) {
      const note = noteByTopic.get(row.topic_id);
      if (note) {
        remedialCards.push({
          topicId: row.topic_id,
          reason: 'Slow + Low Accuracy detected: complete this 90-second bilingual concept card before unlocking harder PYQs.',
          note,
        });
        blockedTopicIds.add(row.topic_id);
      }
    }
  }

  // 2. Prioritize eligible questions: due spaced reviews first, then curated unit priority, then unblocked daily skill drip
  const accessible = isPro
    ? candidateQuestions
    : candidateQuestions.filter((q) => q.is_free_preview !== false);

  const scored = accessible
    .filter((q) => !blockedTopicIds.has(q.topic_id) || paceTier === 'sprint')
    .map((q) => {
      const subjectId = topicToSubjectMap[q.topic_id] || '';
      const unitRank = order.indexOf(subjectId);
      const rankScore = unitRank >= 0 ? (10 - unitRank) * 10 : 0;

      const mastery = masteryByTopic.get(q.topic_id);
      const isDueReview = mastery?.next_review_at && mastery.next_review_at <= nowIso;
      const dueBonus = isDueReview ? 150 : 0;
      const fastWrongBonus = mastery?.quadrant === 'fast_wrong' ? 80 : 0;
      // Add subtle daily micro-drip bonus for DI / Math when pace != sprint so student builds stamina gently
      const dripBonus = (subjectId === 'ugc-sub-7' || subjectId === 'ugc-sub-5') ? 15 : 0;

      return {
        question: q,
        priority: rankScore + dueBonus + fastWrongBonus + dripBonus,
      };
    })
    .sort((a, b) => b.priority - a.priority);

  const selectedQuestions = scored.slice(0, dailyCap).map((s) => s.question);

  // Build 3 automated mentor-style prescriptions
  const prescriptions = [];
  if (remedialCards.length > 0) {
    prescriptions.push({
      type: 'remediation',
      title: `Concept Shield Active (${remedialCards.length} topic${remedialCards.length > 1 ? 's' : ''})`,
      detail: `Review "${remedialCards[0].note.title}" first to fix foundational gaps before timed drills.`,
    });
  }
  const fastWrongCount = masteryRows.filter((m) => m.quadrant === 'fast_wrong').length;
  if (fastWrongCount > 0) {
    prescriptions.push({
      type: 'trap_alert',
      title: 'Impulsive Trap Alert (Fast + Wrong)',
      detail: 'Slow down by 10s on Statement I/II and watch extreme words ("always", "only", "not").',
    });
  }
  const dueCount = masteryRows.filter((m) => m.next_review_at && m.next_review_at <= nowIso).length;
  if (dueCount > 0) {
    prescriptions.push({
      type: 'spaced_review',
      title: `${dueCount} Spaced-Repetition Due`,
      detail: 'Prioritized at the top of today’s queue to lock in retention before memory decay.',
    });
  }
  if (prescriptions.length === 0) {
    prescriptions.push({
      type: 'anchor_momentum',
      title: `Phase 1 Momentum (${backgroundTrack.toUpperCase()})`,
      detail: `Starting with your Confidence Anchor unit and a capped ${dailyCap}-question queue so you never burn out.`,
    });
  }

  return {
    curatedUnitOrder: order,
    dailyCap,
    blockedTopicIds: [...blockedTopicIds],
    remedialCards,
    queuedQuestions: selectedQuestions,
    prescriptions,
  };
}

/**
 * Generates adaptive mastery delta after answering a test/practice question.
 */
export function computeUpdatedTopicMastery(prevRow, isCorrect, timeSpentSec, now = new Date()) {
  const attempts = (prevRow?.attempts_count || 0) + 1;
  const correct = (prevRow?.correct_count || 0) + (isCorrect ? 1 : 0);
  const prevTotalTime = (prevRow?.avg_time_seconds || 0) * (prevRow?.attempts_count || 0);
  const avgTime = (prevTotalTime + timeSpentSec) / attempts;
  const accuracy = (correct / attempts) * 100;
  const quadrant = classifyLearningQuadrant(accuracy, avgTime);

  const daysUntilReview = quadrant === 'fast_accurate' ? 7 : quadrant === 'slow_accurate' ? 4 : 1;
  const nextReview = new Date(now.getTime() + daysUntilReview * 86400_000).toISOString();

  return {
    attempts_count: attempts,
    correct_count: correct,
    avg_time_seconds: Number(avgTime.toFixed(2)),
    mastery_score: Number(accuracy.toFixed(2)),
    quadrant,
    remediation_required: quadrant === 'slow_wrong',
    last_practiced_at: now.toISOString(),
    next_review_at: nextReview,
  };
}
