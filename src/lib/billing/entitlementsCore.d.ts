import { Entitlements, PlanTier } from '@/types/database';

export interface BillingPlanConfig {
  id: PlanTier;
  name: string;
  amountInr: number;
  durationDays: number | null;
  dailyQuestionCap: number | null;
}

export declare const BILLING_PLANS: Record<PlanTier, BillingPlanConfig>;

export declare function resolveEntitlements(
  planTier?: PlanTier,
  expiresAt?: string | null,
  now?: Date
): Entitlements;

export declare function verifyRazorpayWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  webhookSecret: string
): boolean;

export declare function verifyRazorpayPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  keySecret: string
): boolean;
