import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { BILLING_PLANS, resolveEntitlements } from '@/lib/billing/entitlementsCore.mjs';
import type { PlanTier } from '@/types/database';

export async function POST(request: NextRequest) {
  try {
    const { planTier, demoActivate } = await request.json();
    const selectedPlan = BILLING_PLANS[planTier as PlanTier];
    if (!selectedPlan) {
      return NextResponse.json({ error: 'Unknown billing plan' }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));

    // 1. Live Razorpay Order creation if RAZORPAY_KEY_ID & SECRET are configured and not in demo sandbox
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!demoActivate && keyId && keySecret && selectedPlan.amountInr > 0) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: selectedPlan.amountInr * 100, // paise
          currency: 'INR',
          receipt: `ss_${Date.now()}`,
          notes: {
            planTier: selectedPlan.id,
            userId: user?.id || 'anonymous',
          },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        return NextResponse.json(
          { error: orderData?.error?.description || 'Razorpay order creation failed' },
          { status: 502 }
        );
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (user && supabaseUrl && serviceRole && !supabaseUrl.includes('placeholder') && !serviceRole.includes('placeholder')) {
        const admin = createAdminClient();
        await admin.from('subscriptions').insert({
          user_id: user.id,
          plan_tier: selectedPlan.id,
          provider: 'razorpay',
          provider_order_id: orderData.id,
          amount_inr: selectedPlan.amountInr,
          status: 'created',
        });
      }

      return NextResponse.json({
        mode: 'razorpay_live',
        keyId,
        orderId: orderData.id,
        amountPaise: orderData.amount,
        currency: 'INR',
        plan: selectedPlan,
      });
    }

    // 2. Sandbox / Demo Plan Switcher when live Razorpay keys are not configured
    const expiresAt = selectedPlan.durationDays
      ? new Date(Date.now() + selectedPlan.durationDays * 86400_000).toISOString()
      : null;

    const entitlements = resolveEntitlements(planTier as PlanTier, expiresAt);
    const res = NextResponse.json({
      mode: 'sandbox_demo',
      activated: true,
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
    const message = err instanceof Error ? err.message : 'Billing checkout failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
