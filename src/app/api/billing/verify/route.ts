import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  BILLING_PLANS,
  resolveEntitlements,
  verifyRazorpayPaymentSignature,
} from '@/lib/billing/entitlementsCore.mjs';
import type { PlanTier } from '@/types/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const orderId = String(body.orderId || '').trim();
    const paymentId = String(body.paymentId || '').trim();
    const signature = String(body.signature || '').trim();
    const planTier = String(body.planTier || 'pro_cycle') as PlanTier;

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { verified: false, error: 'Missing Razorpay orderId, paymentId, or signature' },
        { status: 400 }
      );
    }

    const selectedPlan = BILLING_PLANS[planTier];
    if (!selectedPlan) {
      return NextResponse.json({ verified: false, error: 'Unknown billing plan' }, { status: 400 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { verified: false, error: 'RAZORPAY_KEY_SECRET is not configured on the server' },
        { status: 503 }
      );
    }

    const isValid = verifyRazorpayPaymentSignature(orderId, paymentId, signature, keySecret);
    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: 'Invalid Razorpay payment signature' },
        { status: 400 }
      );
    }

    const expiresAt = selectedPlan.durationDays
      ? new Date(Date.now() + selectedPlan.durationDays * 86400_000).toISOString()
      : null;

    const entitlements = resolveEntitlements(planTier, expiresAt);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (
      supabaseUrl &&
      serviceRole &&
      !supabaseUrl.includes('placeholder') &&
      !serviceRole.includes('placeholder')
    ) {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      if (user) {
        const admin = createAdminClient();
        await admin
          .from('subscriptions')
          .update({
            status: 'paid',
            provider_payment_id: paymentId,
            expires_at: expiresAt,
            updated_at: new Date().toISOString(),
          })
          .eq('provider_order_id', orderId)
          .eq('user_id', user.id);
      }
    }

    const res = NextResponse.json({
      verified: true,
      plan: selectedPlan,
      entitlements,
    });
    res.cookies.set('paper1_demo_plan', selectedPlan.id, {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Payment verification failed';
    return NextResponse.json({ verified: false, error: message }, { status: 400 });
  }
}
