import crypto from 'node:crypto';

export const BILLING_PLANS = {
  free: {
    id: 'free',
    name: 'Free Starter Wedge',
    amountInr: 0,
    durationDays: null,
    dailyQuestionCap: 5,
  },
  pro_cycle: {
    id: 'pro_cycle',
    name: 'Paper 1 Pro Pass (6-Month NTA Cycle)',
    amountInr: 499,
    durationDays: 180,
    dailyQuestionCap: null,
  },
  jrf_cohort: {
    id: 'jrf_cohort',
    name: 'JRF Rank Booster Cohort',
    amountInr: 1499,
    durationDays: 180,
    dailyQuestionCap: null,
  },
  institute_batch: {
    id: 'institute_batch',
    name: 'Coaching / College 50-Seat Batch',
    amountInr: 9950,
    durationDays: 180,
    dailyQuestionCap: null,
  },
};

/**
 * Resolves runtime entitlements checking plan tier and expiry.
 * @param {'free'|'pro_cycle'|'jrf_cohort'|'institute_batch'} [planTier]
 * @param {string|null} [expiresAt]
 * @param {Date} [now]
 */
export function resolveEntitlements(planTier = 'free', expiresAt = null, now = new Date()) {
  const isExpired = Boolean(expiresAt && new Date(expiresAt).getTime() <= now.getTime());
  const effectiveTier = isExpired ? 'free' : (BILLING_PLANS[planTier] ? planTier : 'free');
  const isPro = effectiveTier !== 'free';

  return {
    planTier: effectiveTier,
    isPro,
    canAccessFullPyqBank: isPro,
    canAccessFullAdaptiveQueue: isPro,
    canAccessAllBilingualNotes: isPro,
    canAccessCohortDashboard: effectiveTier === 'jrf_cohort' || effectiveTier === 'institute_batch',
    dailyQuestionCap: isPro ? null : 5,
    expiresAt: isExpired ? null : expiresAt,
  };
}

/**
 * Verifies Razorpay Webhook x-razorpay-signature against the raw unparsed request string.
 * @param {string} rawBody
 * @param {string} signatureHeader
 * @param {string} webhookSecret
 */
export function verifyRazorpayWebhookSignature(rawBody, signatureHeader, webhookSecret) {
  if (!rawBody || !signatureHeader || !webhookSecret) return false;
  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(String(signatureHeader).trim(), 'utf8');
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

/**
 * Verifies Razorpay Standard Checkout client callback signature (order_id|payment_id).
 * @param {string} orderId
 * @param {string} paymentId
 * @param {string} signature
 * @param {string} keySecret
 */
export function verifyRazorpayPaymentSignature(orderId, paymentId, signature, keySecret) {
  if (!orderId || !paymentId || !signature || !keySecret) return false;
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(String(signature).trim(), 'utf8');
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
