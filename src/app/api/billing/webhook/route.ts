import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  BILLING_PLANS,
  verifyRazorpayWebhookSignature,
} from '@/lib/billing/entitlementsCore.mjs';
import type { PlanTier } from '@/types/database';

export async function POST(request: NextRequest) {
  try {
    // Capture exact raw body bytes BEFORE JSON.parse per Razorpay HMAC-SHA256 docs
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature') || '';
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';

    if (!verifyRazorpayWebhookSignature(rawBody, signature, webhookSecret)) {
      return NextResponse.json({ status: 'error', message: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const eventType = event?.event;

    if (eventType === 'order.paid' || eventType === 'payment.captured') {
      const paymentEntity = event?.payload?.payment?.entity;
      const orderEntity = event?.payload?.order?.entity;
      const orderId = orderEntity?.id || paymentEntity?.order_id;
      const paymentId = paymentEntity?.id;
      const notes = orderEntity?.notes || paymentEntity?.notes || {};
      const userId = notes.userId;
      const planTier = (notes.planTier || 'pro_cycle') as PlanTier;
      const plan = BILLING_PLANS[planTier] || BILLING_PLANS.pro_cycle;

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (
        supabaseUrl &&
        serviceRole &&
        !supabaseUrl.includes('placeholder') &&
        !serviceRole.includes('placeholder') &&
        userId &&
        /^[0-9a-f-]{36}$/i.test(userId)
      ) {
        const admin = createAdminClient();
        const expiresAt = plan.durationDays
          ? new Date(Date.now() + plan.durationDays * 86400_000).toISOString()
          : null;

        await admin.from('subscriptions').upsert(
          {
            user_id: userId,
            plan_tier: plan.id,
            provider: 'razorpay',
            provider_order_id: orderId || null,
            provider_payment_id: paymentId || `rzp_${Date.now()}`,
            amount_inr: plan.amountInr,
            status: 'active',
            starts_at: new Date().toISOString(),
            expires_at: expiresAt,
            metadata: { eventType },
          },
          { onConflict: 'provider_payment_id' }
        );
      }
    }

    return NextResponse.json({ status: 'ok' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Webhook handling error';
    return NextResponse.json({ status: 'error', message }, { status: 500 });
  }
}
